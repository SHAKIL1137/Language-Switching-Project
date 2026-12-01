
const translations = {
    en: {
        brand: "My Portfolio",
        navHome: "Home",
        navServices: "Services",
        navProjects: "Projects",
        navAbout: "About",
        navContact: "Contact",
        eyebrow: "Designer & Developer",
        welcome: "I create modern digital experiences.",
        description: "I design and build clean, responsive websites that work beautifully on every screen.",
        viewWork: "View my work",
        contactMe: "Contact me",
        servicesEyebrow: "What I do",
        servicesTitle: "Our Services",
        servicesDescription: "I provide thoughtful design and reliable development for modern websites.",
        serviceOneTitle: "Web Design",
        serviceOneText: "Clear, engaging interfaces shaped around your audience.",
        serviceTwoTitle: "Development",
        serviceTwoText: "Fast, accessible websites built with clean code.",
        serviceThreeTitle: "Responsive",
        serviceThreeText: "Polished experiences that fit phones, tablets and desktops.",
        projectsEyebrow: "Selected work",
        projectsTitle: "My Projects",
        projectsDescription: "A selection of practical projects built with HTML, CSS and JavaScript.",
        projectTypeOne: "Portfolio Website",
        projectOneTitle: "Creative showcase",
        projectTypeTwo: "Business Website",
        projectTwoTitle: "Modern landing page",
        aboutEyebrow: "About me",
        aboutTitle: "About Me",
        aboutDescription: "I am a web developer learning HTML, CSS and JavaScript. I enjoy turning ideas into simple, useful and attractive digital products.",
        contactEyebrow: "Let's work together",
        contactTitle: "Have a project in mind?",
        contactDescription: "Send me a message",
        backTop: "Back to top",
        installApp: "Install app"
    },
    bn: {
        brand: "আমার পোর্টফোলিও",
        navHome: "হোম",
        navServices: "সেবাসমূহ",
        navProjects: "প্রজেক্টসমূহ",
        navAbout: "আমাদের সম্পর্কে",
        navContact: "যোগাযোগ",
        eyebrow: "ডিজাইনার ও ডেভেলপার",
        welcome: "আমি আধুনিক ডিজিটাল অভিজ্ঞতা তৈরি করি।",
        description: "প্রত্যেক স্ক্রিনে সুন্দরভাবে কাজ করে এমন পরিষ্কার ও রেসপনসিভ ওয়েবসাইট ডিজাইন ও তৈরি করি।",
        viewWork: "আমার কাজ দেখুন",
        contactMe: "যোগাযোগ করুন",
        servicesEyebrow: "আমি কী করি",
        servicesTitle: "আমাদের সেবাসমূহ",
        servicesDescription: "আধুনিক ওয়েবসাইটের জন্য আমি চিন্তাশীল ডিজাইন এবং নির্ভরযোগ্য ডেভেলপমেন্ট প্রদান করি।",
        serviceOneTitle: "ওয়েব ডিজাইন",
        serviceOneText: "আপনার দর্শকের প্রয়োজন অনুযায়ী পরিষ্কার ও আকর্ষণীয় ইন্টারফেস।",
        serviceTwoTitle: "ডেভেলপমেন্ট",
        serviceTwoText: "পরিষ্কার কোড দিয়ে দ্রুত ও সহজলভ্য ওয়েবসাইট তৈরি করি।",
        serviceThreeTitle: "রেসপনসিভ",
        serviceThreeText: "ফোন, ট্যাবলেট ও কম্পিউটারের জন্য সুন্দর অভিজ্ঞতা।",
        projectsEyebrow: "নির্বাচিত কাজ",
        projectsTitle: "আমার প্রজেক্টসমূহ",
        projectsDescription: "HTML, CSS এবং JavaScript দিয়ে তৈরি ব্যবহারিক প্রজেক্টের একটি সংগ্রহ।",
        projectTypeOne: "পোর্টফোলিও ওয়েবসাইট",
        projectOneTitle: "সৃজনশীল প্রদর্শনী",
        projectTypeTwo: "ব্যবসায়িক ওয়েবসাইট",
        projectTwoTitle: "আধুনিক ল্যান্ডিং পেজ",
        aboutEyebrow: "আমার সম্পর্কে",
        aboutTitle: "আমার সম্পর্কে",
        aboutDescription: "আমি HTML, CSS এবং JavaScript শেখা একজন ওয়েব ডেভেলপার। আমি সহজ, কার্যকর ও आकर्षণীয় ডিজিটাল পণ্য তৈরি করতে ভালোবাসি।",
        contactEyebrow: "চলুন একসাথে কাজ করি",
        contactTitle: "মনের কোনো প্রকল্প আছে?",
        contactDescription: "আমাকে বার্তা পাঠান",
        backTop: "উপরে ফিরুন",
        installApp: "অ্যাপ ইনস্টল করুন"
    }
};

function changeLanguage(language) {
    document.querySelectorAll("[data-i18n]").forEach(function(element) {
        const key = element.getAttribute("data-i18n");
        const translatedText = translations[language][key];
        if (translatedText !== undefined) {
            element.textContent = translatedText;
        }
    });

    document.documentElement.lang = language === "bn" ? "bn" : "en";
    localStorage.setItem("selectedLanguage", language);
    document.getElementById("englishBtn").classList.toggle("active", language === "en");
    document.getElementById("banglaBtn").classList.toggle("active", language === "bn");
}

document.getElementById("englishBtn").addEventListener("click", function() { changeLanguage("en"); });
document.getElementById("banglaBtn").addEventListener("click", function() { changeLanguage("bn"); });

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", function() {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

const sectionLinks = Array.from(mainNav.querySelectorAll("a"));
const observedSections = sectionLinks
    .map(function(link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            sectionLinks.forEach(function(link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        }
    });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
observedSections.forEach(function(section) { observer.observe(section); });

document.getElementById("year").textContent = new Date().getFullYear();
const savedLanguage = localStorage.getItem("selectedLanguage");
changeLanguage(savedLanguage === "bn" ? "bn" : "en");

const installButton = document.getElementById("installButton");
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", function(event) {
    event.preventDefault();
    deferredInstallPrompt = event;
    installButton.hidden = false;
});

installButton.addEventListener("click", async function() {
    if (!deferredInstallPrompt) {
        installButton.hidden = true;
        return;
    }

    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
});

window.addEventListener("appinstalled", function() {
    deferredInstallPrompt = null;
    installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./sw.js").catch(function() {});
    });
}
