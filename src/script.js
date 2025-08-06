// Healthcare Website JavaScript
// Dr. Muddu Surendra Nehru MD - Diabetes & Obesity Specialist

const DOCTOR_PHONE = '+919963721999';

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupFormHandling();
    setupMobileMenu();
    setupAnalytics();
    setupPhoneIntegration(); // NEW: Enhanced phone integration
});

// Navigation Setup
function setupNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

// NEW: Enhanced Phone Integration Setup
function setupPhoneIntegration() {
    // Add click handlers to all appointment buttons
    const appointmentButtons = document.querySelectorAll('.btn-primary, .nav-cta');
    appointmentButtons.forEach(button => {
        if (button.textContent.includes('Appointment') || button.textContent.includes('Book')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                callDoctor();
            });
        }
    });

    // Add click handlers to emergency contact elements
    const emergencyElements = document.querySelectorAll('.emergency-phone, [href*="tel:"]');
    emergencyElements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            callDoctor();
        });
    });
}

// ENHANCED: Call Doctor Function with Advanced Tracking
function callDoctor() {
    // Track the call attempt
    console.log('Calling Dr. Muddu Surendra Nehru:', DOCTOR_PHONE);
    
    // Enhanced analytics tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_call_attempt', {
            'event_category': 'engagement',
            'event_label': 'doctor_call_hero',
            'value': 1
        });
        
        // Track conversion for Google Ads
        gtag('event', 'conversion', {
            'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
            'value': 1.0,
            'currency': 'INR'
        });
    }
    
    // Show confirmation dialog with enhanced messaging
    const confirmed = confirm('📞 Call Dr. Muddu Surendra Nehru MD?\n\nPhone: ' + DOCTOR_PHONE + '\n\n✅ 15+ Years Experience\n✅ 5000+ Patients Treated\n✅ APCOG Certified\n✅ Best Diabetes Doctor Hyderabad\n\nClick OK to call now.');
    
    if (confirmed) {
        // Make the actual phone call
        window.location.href = 'tel:' + DOCTOR_PHONE;
        
        // Track successful call initiation
        trackPhoneCall('hero_button');
        
        // Track as lead conversion
        trackConversion('phone_call_conversion');
    }
}

// ENHANCED: Track Phone Call Function with Source Tracking
function trackPhoneCall(source = 'general') {
    // Enhanced analytics tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'phone_call', {
            'event_category': 'engagement',
            'event_label': 'doctor_call_' + source,
            'value': 1,
            'custom_parameter': {
                'phone_number': DOCTOR_PHONE,
                'source': source,
                'timestamp': new Date().toISOString()
            }
        });
    }
    
    // Console log for debugging
    console.log('Phone call tracked from source:', source, 'Number:', DOCTOR_PHONE);
    
    // Track conversion for business metrics
    trackConversion('phone_call_' + source);
}

// Form Handling
function setupFormHandling() {
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentSubmission);
    }
}

// Handle Appointment Form Submission
function handleAppointmentSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const formObject = Object.fromEntries(formData);
    
    // Validate form
    if (!validateForm(formObject)) {
        return;
    }
    
    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showNotification('Appointment request sent successfully! We will contact you soon.', 'success');
        e.target.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

// Form Validation
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name');
    }
    
    if (!data.phone || !isValidPhone(data.phone)) {
        errors.push('Please enter a valid phone number');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join(', '), 'error');
        return false;
    }
    
    return true;
}

// Phone Validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48BB78' : type === 'error' ? '#ED8936' : '#2C5282'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// ENHANCED: Book Appointment Function with Phone Integration
function bookAppointment() {
    // Show confirmation dialog with phone option
    const choice = confirm('Choose your appointment option:\n\nOK - Call Dr. Muddu Surendra Nehru directly\nCancel - Fill online appointment form');
    
    if (choice) {
        // User chose to call directly
        callDoctor();
    } else {
        // User chose online form - scroll to booking section
        scrollToSection('booking');
    }
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Mobile Menu Setup
function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

// ENHANCED: Analytics Setup with Comprehensive Tracking
function setupAnalytics() {
    // Track phone number clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', () => {
            console.log('Phone call tracked');
            trackPhoneCall('phone_link');
        });
    });
    
    // Track form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', () => {
            trackConversion('form_submission');
        });
    });
    
    // Track service clicks
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const serviceName = card.querySelector('h3').textContent;
            trackConversion('service_click_' + serviceName.toLowerCase().replace(/\s+/g, '_'));
        });
    });
    
    // Track scroll depth
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (maxScroll >= 25 && maxScroll < 50) trackConversion('scroll_25');
            if (maxScroll >= 50 && maxScroll < 75) trackConversion('scroll_50');
            if (maxScroll >= 75) trackConversion('scroll_75');
        }
    });
    
    // Track time on page
    let startTime = Date.now();
    window.addEventListener('beforeunload', () => {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        if (timeOnPage > 30) trackConversion('time_on_page_30s');
        if (timeOnPage > 60) trackConversion('time_on_page_60s');
    });
}

// ENHANCED: Emergency Contact Functions
function callEmergency() {
    // Show emergency confirmation
    const confirmed = confirm('🚨 EMERGENCY CONSULTATION\n\nCall Dr. Muddu Surendra Nehru MD immediately?\n\nPhone: ' + DOCTOR_PHONE);
    
    if (confirmed) {
        window.location.href = 'tel:' + DOCTOR_PHONE;
        trackPhoneCall();
    }
}

// ENHANCED: Conversion Tracking Function
function trackConversion(action) {
    // Google Analytics tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
            'value': 1.0,
            'currency': 'INR',
            'event_category': 'engagement',
            'event_label': action
        });
        
        // Track custom events for better analytics
        gtag('event', 'custom_event', {
            'event_category': 'healthcare_engagement',
            'event_label': action,
            'custom_parameter_1': 'Dr Muddu Surendra Nehru',
            'custom_parameter_2': 'Hyderabad',
            'custom_parameter_3': 'Diabetes Specialist'
        });
    }
    
    // Console log for debugging
    console.log('Conversion tracked:', action);
    
    // Custom conversion tracking
    const conversions = JSON.parse(localStorage.getItem('conversions') || '{}');
    conversions[action] = (conversions[action] || 0) + 1;
    localStorage.setItem('conversions', JSON.stringify(conversions));
    
    // Track lead quality
    if (action.includes('phone_call')) {
        trackLeadQuality('high_priority');
    }
}

// NEW: Lead Quality Tracking
function trackLeadQuality(quality) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'lead_quality', {
            'event_category': 'business_metrics',
            'event_label': quality,
            'value': quality === 'high_priority' ? 10 : 5
        });
    }
}

// Export functions for global access
window.bookAppointment = bookAppointment;
window.scrollToSection = scrollToSection;
window.callEmergency = callEmergency;
window.callDoctor = callDoctor;
window.trackConversion = trackConversion; // NEW: Global access to conversion tracking 