(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function o(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(i){if(i.ep)return;i.ep=!0;const n=o(i);fetch(i.href,n)}})();const s="+919963721999";document.addEventListener("DOMContentLoaded",function(){f(),p(),b(),E(),g()});function f(){const e=document.querySelector(".navbar"),t=document.querySelector(".nav-toggle"),o=document.querySelector(".nav-menu");window.addEventListener("scroll",()=>{window.scrollY>100?e.classList.add("scrolled"):e.classList.remove("scrolled")}),t&&t.addEventListener("click",()=>{o.classList.toggle("active"),t.classList.toggle("active")})}function g(){document.querySelectorAll(".btn-primary, .nav-cta").forEach(o=>{(o.textContent.includes("Appointment")||o.textContent.includes("Book"))&&o.addEventListener("click",function(r){r.preventDefault(),a()})}),document.querySelectorAll('.emergency-phone, [href*="tel:"]').forEach(o=>{o.addEventListener("click",function(r){r.preventDefault(),a()})})}function a(){console.log("Calling Dr. Muddu Surendra Nehru:",s),typeof gtag<"u"&&(gtag("event","phone_call_attempt",{event_category:"engagement",event_label:"doctor_call_hero",value:1}),gtag("event","conversion",{send_to:"AW-CONVERSION_ID/CONVERSION_LABEL",value:1,currency:"INR"})),confirm(`📞 Call Dr. Muddu Surendra Nehru MD?

Phone: `+s+`

✅ 15+ Years Experience
✅ 5000+ Patients Treated
✅ APCOG Certified
✅ Best Diabetes Doctor Hyderabad

Click OK to call now.`)&&(window.location.href="tel:"+s,u("hero_button"),c("phone_call_conversion"))}function u(e="general"){typeof gtag<"u"&&gtag("event","phone_call",{event_category:"engagement",event_label:"doctor_call_"+e,value:1,custom_parameter:{phone_number:s,source:e,timestamp:new Date().toISOString()}}),console.log("Phone call tracked from source:",e,"Number:",s),c("phone_call_"+e)}function p(){const e=document.getElementById("appointmentForm");e&&e.addEventListener("submit",v)}function v(e){e.preventDefault();const t=new FormData(e.target),o=Object.fromEntries(t);if(!h(o))return;const r=e.target.querySelector('button[type="submit"]'),i=r.textContent;r.textContent="Sending...",r.disabled=!0,setTimeout(()=>{d("Appointment request sent successfully! We will contact you soon.","success"),e.target.reset(),r.textContent=i,r.disabled=!1},2e3)}function h(e){const t=[];return(!e.name||e.name.trim().length<2)&&t.push("Please enter a valid name"),(!e.phone||!_(e.phone))&&t.push("Please enter a valid phone number"),t.length>0?(d(t.join(", "),"error"),!1):!0}function _(e){return/^[\+]?[1-9][\d]{0,15}$/.test(e.replace(/\s/g,""))}function d(e,t="info"){const o=document.createElement("div");o.className=`notification notification-${t}`,o.innerHTML=`
        <div class="notification-content">
            <span class="notification-message">${e}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `,o.style.cssText=`
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${t==="success"?"#48BB78":t==="error"?"#ED8936":"#2C5282"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        max-width: 400px;
    `,document.body.appendChild(o),setTimeout(()=>{o.parentElement&&o.remove()},5e3)}function y(){confirm(`Choose your appointment option:

OK - Call Dr. Muddu Surendra Nehru directly
Cancel - Fill online appointment form`)?a():m("booking")}function m(e){const t=document.getElementById(e);if(t){const o=t.offsetTop-80;window.scrollTo({top:o,behavior:"smooth"})}}function b(){const e=document.querySelector(".nav-toggle"),t=document.querySelector(".nav-menu");e&&t&&e.addEventListener("click",()=>{t.classList.toggle("active"),e.classList.toggle("active")})}function E(){document.querySelectorAll('a[href^="tel:"]').forEach(n=>{n.addEventListener("click",()=>{console.log("Phone call tracked"),u("phone_link")})}),document.querySelectorAll("form").forEach(n=>{n.addEventListener("submit",()=>{c("form_submission")})}),document.querySelectorAll(".service-card").forEach(n=>{n.addEventListener("click",()=>{const l=n.querySelector("h3").textContent;c("service_click_"+l.toLowerCase().replace(/\s+/g,"_"))})});let r=0;window.addEventListener("scroll",()=>{const n=Math.round(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100);n>r&&(r=n,r>=25&&r<50&&c("scroll_25"),r>=50&&r<75&&c("scroll_50"),r>=75&&c("scroll_75"))});let i=Date.now();window.addEventListener("beforeunload",()=>{const n=Math.round((Date.now()-i)/1e3);n>30&&c("time_on_page_30s"),n>60&&c("time_on_page_60s")})}function w(){confirm(`🚨 EMERGENCY CONSULTATION

Call Dr. Muddu Surendra Nehru MD immediately?

Phone: `+s)&&(window.location.href="tel:"+s,u())}function c(e){typeof gtag<"u"&&(gtag("event","conversion",{send_to:"AW-CONVERSION_ID/CONVERSION_LABEL",value:1,currency:"INR",event_category:"engagement",event_label:e}),gtag("event","custom_event",{event_category:"healthcare_engagement",event_label:e,custom_parameter_1:"Dr Muddu Surendra Nehru",custom_parameter_2:"Hyderabad",custom_parameter_3:"Diabetes Specialist"})),console.log("Conversion tracked:",e);const t=JSON.parse(localStorage.getItem("conversions")||"{}");t[e]=(t[e]||0)+1,localStorage.setItem("conversions",JSON.stringify(t)),e.includes("phone_call")&&S("high_priority")}function S(e){typeof gtag<"u"&&gtag("event","lead_quality",{event_category:"business_metrics",event_label:e,value:10})}window.bookAppointment=y;window.scrollToSection=m;window.callEmergency=w;window.callDoctor=a;window.trackConversion=c;
