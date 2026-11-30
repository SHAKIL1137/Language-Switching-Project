
const translations = {

    en: {

        navHome: "Home",
        navServices: "Services",
        navProjects: "Projects",
        navAbout: "About",
        navContact: "Contact",

        welcome: "Welcome to My Website",
        description: "I create modern and responsive websites.",

        servicesTitle: "Our Services",
        servicesDescription: "We provide professional website design services.",

        projectsTitle: "My Projects",
        projectsDescription: "Here are some of my recent projects.",

        aboutTitle: "About Me",
        aboutDescription: "I am learning HTML, CSS and JavaScript.",

        contactTitle: "Contact Me",
        contactDescription: "Feel free to contact me."

    },


    bn: {

        navHome: "হোম",
        navServices: "সেবাসমূহ",
        navProjects: "প্রজেক্টসমূহ",
        navAbout: "আমাদের সম্পর্কে",
        navContact: "যোগাযোগ",

        welcome: "আমার ওয়েবসাইটে স্বাগতম",
        description: "আমি আধুনিক ও রেসপনসিভ ওয়েবসাইট তৈরি করি।",

        servicesTitle: "আমাদের সেবাসমূহ",
        servicesDescription: "আমরা পেশাদার ওয়েবসাইট ডিজাইন সেবা প্রদান করি।",

        projectsTitle: "আমার প্রজেক্টসমূহ",
        projectsDescription: "এখানে আমার সাম্প্রতিক কিছু প্রজেক্ট রয়েছে।",

        aboutTitle: "আমার সম্পর্কে",
        aboutDescription: "আমি HTML, CSS এবং JavaScript শিখছি।",

        contactTitle: "আমার সাথে যোগাযোগ করুন",
        contactDescription: "নির্দ্বিধায় আমার সাথে যোগাযোগ করুন।"

    }

};

function changeLanguage(language) {

    // Find all elements containing data-i18n
    const elements = document.querySelectorAll("[data-i18n]");

    // Loop through all elements
    elements.forEach(function(element) {

        // Get the translation key
        const key = element.getAttribute("data-i18n");

        // Get translated text
        const translatedText = translations[language][key];

        // Change the text
        if (translatedText !== undefined) {
            element.textContent = translatedText;
        }

    });

    // Change the HTML language
    document.documentElement.lang = language;

    // Save selected language
    localStorage.setItem("selectedLanguage", language);

}

const englishBtn = document.getElementById("englishBtn");

const banglaBtn = document.getElementById("banglaBtn");


englishBtn.addEventListener("click", function() {

    changeLanguage("en");

});


banglaBtn.addEventListener("click", function() {

    changeLanguage("bn");

});

const savedLanguage = localStorage.getItem("selectedLanguage");

if (savedLanguage === "bn") {

    changeLanguage("bn");

} else {

    changeLanguage("en");

}
