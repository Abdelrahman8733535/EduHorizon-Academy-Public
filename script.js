// Global Variables
let currentLanguage = localStorage.getItem("preferredLanguage") || "en"; // Default language is English
let isRTL = currentLanguage === "ar";

// Translations Object
const translations = {
    en: {
        // Language switch
        languageText: "العربية",

        // Free Trial Notification
        freeTrialText: "Master Arabic & Quran with Expert Teachers — Join Today!",
        upgradeNow: "Book Now",

        // Navigation
        home: "HOME",
        about: "ABOUT",
        ourService: "OUR SERVICE",
        courses: "COURSES",
        testYourself: "TEST YOURSELF",
        register: "REGISTER",

        // Common elements
        startLearning: "Start Now",

        // Hero Section
        heroTitle: "EduHorizon Academy",
        heroSubtitle: "Learn Arabic Language and Quran with the Best Specialized Teachers",
        heroDescription: "A comprehensive educational platform for Arabs and non-Arabs to master Arabic language and Quran recitation",
        startJourney: "Start Your Learning Journey",
        exploreBooks: "Explore Courses",

        // Features
        whyChoose: "Why Choose EduHorizon Academy?",
        whyChooseDesc: "We provide a distinguished educational experience that combines authenticity and modernity in Arabic language teaching",
        comprehensiveCurriculum: "Comprehensive Curriculum",
        comprehensiveCurriculumDesc: "Specialized books for teaching Arabic language and Quran for Arabs and non-Arabs",
        qualifiedTeachers: "Qualified Teachers",
        qualifiedTeachersDesc: "A team of specialized teachers in Arabic language and Islamic sciences",
        onlineLearning: "Online Learning",
        onlineLearningDesc: "Advanced educational platform that allows learning from anywhere at any time",
        certifiedCertificates: "Certified Certificates",
        certifiedCertificatesDesc: "Get certified certificates upon completing different educational levels",

        // Stats
        registeredStudents: "registered students",
        specializedTeachers: "specialized teachers",
        countries: "countries",
        satisfactionRate: "satisfaction rate",

        // Books
        educationalBooksLibrary: "Educational Books Library",
        educationalBooksLibraryDesc: "A selected collection of the best books for teaching Arabic to Arabs and non-Arabs",
        book1Title: "Arabic Between Your Hands",
        book2Title: "Your Bridge to Arabic",
        book3Title: "Madinah Arabic Reader",
        preview: "Preview",

        // Registration
        registerForEduHorizon: "Register for EduHorizon Academy",
        registerForEduHorizonDesc: "Start your journey in learning Arabic language and Holy Quran with us",
        personalInformation: "Personal Information",
        firstName: "First Name",
        lastName: "Last Name",
        nationality: "Nationality",
        selectNationality: "Select Nationality",
        saudi: "Saudi",
        emirati: "Emirati",
        egyptian: "Egyptian",
        jordanian: "Jordanian",
        lebanese: "Lebanese",
        syrian: "Syrian",
        palestinian: "Palestinian",
        moroccan: "Moroccan",
        tunisian: "Tunisian",
        algerian: "Algerian",
        contactInformation: "Contact Information",
        email: "Email",
        phoneNumber: "Phone Number",
        country: "Country",
        selectCountry: "Select Country",
        saudiArabia: "Saudi Arabia",
        uae: "UAE",
        egypt: "Egypt",
        jordan: "Jordan",
        other: "Other",
        city: "City",
        educationalLevel: "Educational Level",
        arabicLanguageLevel: "Arabic Language Level",
        selectLevel: "Select Level",
        beginner: "Beginner",
        elementary: "Elementary",
        intermediate: "Intermediate",
        advanced: "Advanced",
        nativeSpeaker: "Native Speaker",
        quranRecitationLevel: "Quran Recitation Level",
        cannotRead: "Cannot read",
        basicReading: "Basic reading",
        goodReading: "Good reading",
        excellentReading: "Excellent reading",
        memorizerOfParts: "Memorizer of parts",
        preferences: "Preferences",
        studyType: "Study Type",
        selectStudyType: "Select Study Type",
        arabicLanguage: "Arabic Language",
        quranRecitation: "Quran Recitation",
        both: "Both",
        yourGoalsInLearningArabic: "Your Goals in Learning Arabic",
        writeYourGoalsPlaceholder: "Write your goals and aspirations from learning Arabic language...",
        iAgreeToThe: "I agree to the",
        termsAndConditions: "Terms and Conditions",
        and: "and",
        privacyPolicy: "Privacy Policy",
        submitRegistrationRequest: "Submit Registration Request",
        registrationSuccessful: "Registration Successful!",
        registrationSuccessfulDesc: "Thank you for registering with EduHorizon Academy. We will contact you soon.",
        bookingConfirmation: "Booking Confirmation",
        bookingConfirmationDesc: "Your registration has been confirmed and your information has been sent to our team. You will receive a confirmation email shortly.",

        // Test
        testYourEnglishLevel: "Test Your English Level",
        testYourEnglishLevelDesc: "Take our quick assessment to determine your English proficiency and find the perfect course for you.",
        englishProficiencyTest: "English Proficiency Test",
        q1: "1. Choose the correct sentence:",
        q1a: "She go to school every day.",
        q1b: "She goes to school every day.",
        q1c: "She going to school every day.",
        q2: "2. What is the past tense of 'eat'?",
        q2a: "eaten",
        q2b: "ate",
        q2c: "eating",
        q3: "3. Complete the sentence: 'I ___ happy to see you.'",
        q3a: "am",
        q3b: "is",
        q3c: "are",
        q4: "4. Which word is a synonym for 'big'?",
        q4a: "small",
        q4b: "large",
        q4c: "tiny",
        q5: "5. Identify the noun in the sentence: 'The quick brown fox jumps over the lazy dog.'",
        q5a: "quick",
        q5b: "jumps",
        q5c: "fox",
        submitTest: "Submit Test",
        yourResult: "Your Result",
        scoreText: "You scored",
        levelText: "Your estimated English level is:",
        retakeTest: "Retake Test",
        readyToImproveEnglish: "Ready to Improve Your English?",
        readyToImproveEnglishDesc: "Based on your test results, we can recommend the best courses for you.",
        registerNow: "Register Now",

        // CTA
        ctaTitle: "Start Your Arabic Learning Journey Today",
        ctaDesc: "Join thousands of students who are learning Arabic and Quran with us",
        registerFree: "Register Now for Free",

        // Footer
        footerDesc: "EduHorizon Academy - A leading educational platform specialized in teaching Arabic language and the Holy Quran for Arabs and non-Arabs around the world.",
        quickLinks: "Quick Links",
        educationalPrograms: "Educational Programs",
        arabicForBeginners: "Arabic for Beginners",
        quranTeaching: "Quran Teaching",
        grammarAndMorphology: "Grammar and Morphology",
        arabicLiterature: "Arabic Literature",
        contactUs: "Contact Us",
        emailContact: "Email: eduhorizonn@gmail.com",
        phoneContact: "Phone: +971 58 645 7797",
        unitedArabEmirates: "United Arab Emirates",
        allRights: "EduHorizon Academy. All rights reserved.",

        // Books
        booksTitle: "Educational Books Library",
        booksDesc: "A selected collection of the best books for teaching Arabic to Arabs and non-Arabs",
        arabicBetweenHands: "Arabic Between Your Hands",
        bridgeToArabic: "Your Bridge to Arabic",
        madinahArabicReader: "Madinah Arabic Reader",
        preview: "Preview",
        download: "Download",
        volumes: "volumes",
        volume: "volume",
        books: "books",

        // Registration
        registrationTitle: "Academy Registration",
        registrationDesc: "Start your journey in learning Arabic language and Holy Quran with us",
        personalInfo: "Personal Information",
        firstName: "First Name",
        lastName: "Last Name",
        contactInfo: "Contact Information",
        email: "Email",
        phone: "Phone Number",
        country: "Country",
        city: "City",
        selectCountry: "Select Country",
        educationalLevel: "Educational Level",
        arabicLevel: "Arabic Language Level",
        quranLevel: "Quran Recitation Level",
        selectLevel: "Select Level",
        preferences: "Preferences",
        preferredTime: "Preferred Study Time",
        selectTime: "Select suitable time",
        goals: "Your Goals in Learning Arabic",
        agreeTerms: "I agree to the",
        termsConditions: "Terms and Conditions",
        and: "and",
        privacyPolicy: "Privacy Policy",
        submitRegistration: "Submit Registration Request",

        // CTA
        ctaTitle: "Start Your Arabic Learning Journey Today",
        ctaDesc: "Join thousands of students who are learning Arabic and Quran with us",
        registerFree: "Register Now for Free",

        // Footer
        quickLinks: "Quick Links",
        educationalPrograms: "Educational Programs",
        contactUs: "Contact Us",
        footerDesc: "EduHorizon Academy - A leading educational platform specialized in teaching Arabic language and the Holy Quran for Arabs and non-Arabs around the world.",
        allRights: "EduHorizon Academy. All rights reserved.",
        phoneContact: "Phone: +971 58 645 7797",
        emailContact: "Email: eduhorizonn@gmail.com"
    },
    ar: {
        // Language switch
        languageText: "English",

        // Free Trial Notification
        freeTrialText: "إتقان العربية والقرآن مع معلمين خبراء — سجّل اليوم!",
        upgradeNow: "احجز الآن",

        // Navigation
        home: "الرئيسية",
        about: "عن الأكاديمية",
        ourService: "خدماتنا",
        courses: "الدورات",
        testYourself: "اختبر نفسك",
        register: "التسجيل",

        // Common elements
        startLearning: "ابدأ التعلم الآن",

        // Hero Section
        heroTitle: "أكاديمية EduHorizon",
        heroSubtitle: "تعلم اللغة العربية والقرآن الكريم مع أفضل المعلمين المتخصصين",
        heroDescription: "منصة تعليمية شاملة للعرب وغير العرب لإتقان اللغة العربية وتلاوة القرآن الكريم",
        startJourney: "ابدأ رحلتك التعليمية",
        exploreBooks: "استكشف الكتب",

        // Features
        whyChoose: "لماذا تختار أكاديمية EduHorizon؟",
        whyChooseDesc: "نقدم تجربة تعليمية متميزة تجمع بين الأصالة والحداثة في تعليم اللغة العربية",
        comprehensiveCurriculum: "منهج شامل",
        comprehensiveCurriculumDesc: "كتب متخصصة في تعليم اللغة العربية والقرآن الكريم للعرب وغير العرب",
        qualifiedTeachers: "معلمون مؤهلون",
        qualifiedTeachersDesc: "فريق من المعلمين المتخصصين في تعليم اللغة العربية والعلوم الشرعية",
        onlineLearning: "تعلم عن بُعد",
        onlineLearningDesc: "منصة تعليمية متطورة تتيح التعلم من أي مكان وفي أي وقت",
        certifiedCertificates: "شهادات معتمدة",
        certifiedCertificatesDesc: "احصل على شهادات معتمدة عند إتمام المستويات التعليمية المختلفة",

        // Stats
        registeredStudents: "طالب مسجل",
        specializedTeachers: "معلم متخصص",
        countries: "دولة",
        satisfactionRate: "نسبة الرضا",

        // Books
        booksTitle: "مكتبة الكتب التعليمية",
        booksDesc: "مجموعة مختارة من أفضل الكتب لتعليم اللغة العربية للعرب وغير العرب",
        arabicBetweenHands: "العربية بين يديك",
        bridgeToArabic: "جسرك إلى العربية",
        madinahArabicReader: "سلسلة المدينة لتعليم اللغة العربية",
        preview: "معاينة",
        download: "تحميل",
        volumes: "مجلدات",
        volume: "مجلد واحد",
        books: "كتب",

        // Registration
        registrationTitle: "التسجيل في الأكاديمية",
        registrationDesc: "ابدأ رحلتك في تعلم اللغة العربية والقرآن الكريم معنا",
        personalInfo: "المعلومات الشخصية",
        firstName: "الاسم الأول",
        lastName: "اسم العائلة",
        nationality: "الجنسية",
        selectNationality: "اختر الجنسية",
        saudi: "سعودي",
        emirati: "إماراتي",
        egyptian: "مصري",
        jordanian: "أردني",
        lebanese: "لبناني",
        syrian: "سوري",
        palestinian: "فلسطيني",
        moroccan: "مغربي",
        tunisian: "تونسي",
        algerian: "جزائري",
        contactInfo: "معلومات التواصل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        country: "الدولة",
        city: "المدينة",
        selectCountry: "اختر الدولة",
        educationalLevel: "المستوى التعليمي",
        arabicLevel: "مستوى اللغة العربية",
        quranLevel: "مستوى تلاوة القرآن",
        selectLevel: "اختر المستوى",
        preferences: "التفضيلات",
        studyType: "نوع الدراسة",
        selectStudyType: "اختر نوع الدراسة",
        arabicLanguage: "اللغة العربية",
        quranRecitation: "تلاوة القرآن",
        both: "كلاهما",
        goals: "أهدافك من تعلم العربية",
        agreeTerms: "أوافق على",
        termsConditions: "الشروط والأحكام",
        and: "و",
        privacyPolicy: "سياسة الخصوصية",
        submitRegistration: "إرسال طلب التسجيل",
        registrationSuccessful: "تم التسجيل بنجاح!",
        registrationSuccessfulDesc: "شكراً لك على التسجيل في أكاديمية EduHorizon. سنتواصل معك قريباً.",
        bookingConfirmation: "تأكيد الحجز",
        bookingConfirmationDesc: "تم تأكيد تسجيلك وإرسال معلوماتك إلى فريقنا. ستتلقى رسالة تأكيد عبر البريد الإلكتروني قريباً.",

        // CTA
        ctaTitle: "ابدأ رحلتك في تعلم اللغة العربية اليوم",
        ctaDesc: "انضم إلى آلاف الطلاب الذين يتعلمون اللغة العربية والقرآن الكريم معنا",
        registerFree: "سجل الآن مجاناً",

        // Footer
        quickLinks: "روابط سريعة",
        educationalPrograms: "البرامج التعليمية",
        contactUs: "تواصل معنا",
        footerDesc: "أكاديمية EduHorizon - منصة تعليمية رائدة متخصصة في تعليم اللغة العربية والقرآن الكريم للعرب وغير العرب حول العالم.",
        allRights: "أكاديمية EduHorizon. جميع الحقوق محفوظة.",
        phoneContact: "رقم الهاتف: +971 58 645 7797",
        emailContact: "البريد الإلكتروني: eduhorizonn@gmail.com"
    }
};

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
    initializeWebsite();
    setupEventListeners();
    updateLanguageDisplay();
});

// Initialize Website
function initializeWebsite() {
    // Update document attributes
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    // Update language button text
    updateLanguageButton();

    // Update all translatable content
    updateAllTranslations();

    // Setup smooth scrolling for navigation links
    setupSmoothScrolling();

    // Setup form validation
    setupFormValidation();

    // Initialize book previews
    initializeBookPreviews();
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener("click", toggleMobileMenu);
    }

    // Language switch button
    const languageSwitchButton = document.getElementById("languageSwitch");
    if (languageSwitchButton) {
        languageSwitchButton.addEventListener("click", toggleLanguage);
    }

    // Registration form
    const registrationForm = document.getElementById("registrationForm");
    if (registrationForm) {
        registrationForm.addEventListener("submit", handleRegistrationSubmission);
    }

    // Free trial notification close button
    const closeNotificationButton = document.getElementById("closeNotification");
    if (closeNotificationButton) {
        closeNotificationButton.addEventListener("click", closeFreeTrialNotification);
    }

    // Navigation links - for active state and general clicks
    const navLinks = document.querySelectorAll(".nav-list a");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove("active"));
            // Add active class to clicked link
            this.classList.add("active");

            // Close mobile menu if open
            const nav = document.getElementById("nav");
            if (nav && nav.classList.contains("active")) {
                nav.classList.remove("active");
                const mobileMenuToggleIcon = document.querySelector(".mobile-menu-toggle i");
                if (mobileMenuToggleIcon) {
                    mobileMenuToggleIcon.className = "fas fa-bars";
                }
            }
        });
    });

    // Update active nav link on page load based on current URL
    updateActiveNavLink();
}

// Language Toggle Function
function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "ar" : "en";
    isRTL = currentLanguage === "ar";

    // Update document attributes
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";

    // Update language button
    updateLanguageButton();

    // Update all translations
    updateAllTranslations();

    // Save language preference
    localStorage.setItem("preferredLanguage", currentLanguage);
}

// Update Language Button
function updateLanguageButton() {
    const languageText = document.getElementById("languageText");
    if (languageText) {
        languageText.textContent = translations[currentLanguage].languageText;
    }
}

// Update All Translations
function updateAllTranslations() {
    const elementsWithTranslations = document.querySelectorAll("[data-key]");

    elementsWithTranslations.forEach(element => {
        const key = element.getAttribute("data-key");
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName === "INPUT" && element.type === "submit") {
                element.value = translations[currentLanguage][key];
            } else if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                element.placeholder = translations[currentLanguage][key];
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });

    // Update select options
    const selectElements = document.querySelectorAll("select option[data-en], select option[data-ar]");
    selectElements.forEach(option => {
        const key = currentLanguage === "en" ? "data-en" : "data-ar";
        const translation = option.getAttribute(key);
        if (translation) {
            option.textContent = translation;
        }
    });
}

// Update Language Display (on initial load)
function updateLanguageDisplay() {
    // This function is called on DOMContentLoaded to set the initial language based on localStorage
    // The actual language setting and translation update happens in initializeWebsite()
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const nav = document.getElementById("nav");
    const mobileMenuToggleIcon = document.querySelector(".mobile-menu-toggle i");

    if (nav) {
        nav.classList.toggle("active");

        // Update icon
        if (mobileMenuToggleIcon) {
            if (nav.classList.contains("active")) {
                mobileMenuToggleIcon.className = "fas fa-times";
            } else {
                mobileMenuToggleIcon.className = "fas fa-bars";
            }
        }
    }
}

// Close Free Trial Notification
function closeFreeTrialNotification() {
    const notification = document.getElementById("freeTrialNotification");
    if (notification) {
        notification.style.display = "none";
    }
}

// Smooth Scrolling Setup (for anchor links within the same page)
function setupSmoothScrolling() {
    const links = document.querySelectorAll("a[href^=\"#\"]");

    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const headerHeight = document.querySelector(".header").offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

// Form Validation Setup
function setupFormValidation() {
    const form = document.getElementById("registrationForm");
    if (!form) return;

    const inputs = form.querySelectorAll("input[required], select[required], textarea[required]");

    inputs.forEach(input => {
        input.addEventListener("blur", validateField);
        input.addEventListener("input", clearFieldError);
    });
}

// Validate Field
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();

    // Remove existing error styling
    field.classList.remove("error");

    // Check if field is required and empty
    if (field.hasAttribute("required") && !value) {
        showFieldError(field, currentLanguage === "en" ? "This field is required" : "هذا الحقل مطلوب");
        return false;
    }

    // Email validation
    if (field.type === "email" && value) {
        const emailRegex = /^[^\[\]\\.,;:\s@"]+(\.[^\[\]\\.,;:\s@"]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
        if (!emailRegex.test(value)) {
            showFieldError(field, currentLanguage === "en" ? "Please enter a valid email address" : "يرجى إدخال عنوان بريد إلكتروني صحيح");
            return false;
        }
    }

    // Phone validation
    if (field.type === "tel" && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, currentLanguage === "en" ? "Please enter a valid phone number" : "يرجى إدخال رقم هاتف صحيح");
            return false;
        }
    }

    return true;
}

// Show Field Error
function showFieldError(field, message) {
    field.classList.add("error");

    // Remove existing error message
    const existingError = field.parentNode.querySelector(".error-message");
    if (existingError) {
        existingError.remove();
    }

    // Create and show error message
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.textContent = message;
    field.parentNode.appendChild(errorDiv);
}

// Clear Field Error
function clearFieldError(e) {
    const field = e.target;
    field.classList.remove("error");
    const existingError = field.parentNode.querySelector(".error-message");
    if (existingError) {
        existingError.remove();
    }
}

// Handle Registration Form Submission
async function handleRegistrationSubmission(event) {
    event.preventDefault();

    const form = event.target;
    const isValid = Array.from(form.elements).every(element => {
        if (element.hasAttribute("required")) {
            return validateField({ target: element });
        }
        return true;
    });

    if (!isValid) {
        showAlert(currentLanguage === "en" ? "Please correct the errors in the form." : "يرجى تصحيح الأخطاء في النموذج.");
        return;
    }

    const formData = new FormData(form);
    const registrationData = {};
    for (let [key, value] of formData.entries()) {
        registrationData[key] = value;
    }

    // Check terms and conditions
    if (!registrationData.agreeTerms) {
        showAlert(currentLanguage === "en" ? "Please agree to the Terms and Conditions and Privacy Policy." : "يرجى الموافقة على الشروط والأحكام وسياسة الخصوصية.");
        return;
    }

    // Show loading state
    const submitButton = form.querySelector("button[type=\"submit\"]");
    const originalText = submitButton.textContent;
    submitButton.textContent = currentLanguage === "en" ? "Submitting..." : "جاري الإرسال...";
    submitButton.disabled = true;

    // Send data to email (This requires a backend service)
    // For demonstration, we'll log to console and show success message
    console.log("Registration Data:", registrationData);

    // Send email with registration data
    try {
        await sendRegistrationEmail(registrationData);
        
        // Show success message with confirmation details
        showRegistrationSuccess(registrationData);
        form.reset();
    } catch (error) {
        console.error("Error during registration:", error);
        showAlert(currentLanguage === "en" ? "An error occurred. Please try again later." : "حدث خطأ. يرجى المحاولة مرة أخرى لاحقاً.");
    } finally {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Send Registration Email
async function sendRegistrationEmail(data) {
    // Simulate email sending - in real application, this would call a backend API
    return new Promise((resolve) => {
        setTimeout(() => {
            // Log the data that would be sent to the admin
            console.log("Email sent to admin with registration data:", {
                timestamp: new Date().toISOString(),
                studentInfo: {
                    name: `${data.firstName} ${data.lastName}`,
                    nationality: data.nationality,
                    email: data.email,
                    phone: data.phone,
                    country: data.country,
                    city: data.city,
                    arabicLevel: data.arabicLevel,
                    quranLevel: data.quranLevel,
                    studyType: data.studyType,
                    goals: data.goals
                }
            });
            resolve();
        }, 1000);
    });
}

// Show Registration Success with Confirmation
function showRegistrationSuccess(data) {
    const successMessage = document.getElementById("successMessage");
    const confirmationDetails = document.getElementById("confirmationDetails");
    
    if (successMessage && confirmationDetails) {
        // Populate confirmation details
        const confirmationId = 'EDU' + Date.now().toString().slice(-6);
        const currentDate = new Date().toLocaleDateString(currentLanguage === 'ar' ? 'ar-SA' : 'en-US');
        
        confirmationDetails.innerHTML = `
            <div class="confirmation-item">
                <strong>${currentLanguage === 'en' ? 'Confirmation ID:' : 'رقم التأكيد:'}</strong> ${confirmationId}
            </div>
            <div class="confirmation-item">
                <strong>${currentLanguage === 'en' ? 'Registration Date:' : 'تاريخ التسجيل:'}</strong> ${currentDate}
            </div>
            <div class="confirmation-item">
                <strong>${currentLanguage === 'en' ? 'Student Name:' : 'اسم الطالب:'}</strong> ${data.firstName} ${data.lastName}
            </div>
            <div class="confirmation-item">
                <strong>${currentLanguage === 'en' ? 'Study Type:' : 'نوع الدراسة:'}</strong> ${getStudyTypeText(data.studyType)}
            </div>
            <div class="confirmation-item">
                <strong>${currentLanguage === 'en' ? 'Contact Email:' : 'البريد الإلكتروني:'}</strong> ${data.email}
            </div>
        `;
        
        // Show success message
        successMessage.classList.remove("hidden");
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Hide after 10 seconds
        setTimeout(() => {
            successMessage.classList.add("hidden");
        }, 10000);
    }
}

// Get Study Type Text
function getStudyTypeText(studyType) {
    const studyTypeTexts = {
        en: {
            arabic: "Arabic Language",
            quran: "Quran Recitation",
            both: "Both"
        },
        ar: {
            arabic: "اللغة العربية",
            quran: "تلاوة القرآن",
            both: "كلاهما"
        }
    };
    
    return studyTypeTexts[currentLanguage][studyType] || studyType;
}

// Book Preview Functionality
function initializeBookPreviews() {
    const previewButtons = document.querySelectorAll(".book-card .btn-primary");

    previewButtons.forEach(button => {
        button.addEventListener("click", function (e) {
            e.preventDefault();
            const bookTitle = this.closest(".book-card").querySelector(".book-title").textContent;
            const bookPdfPath = this.getAttribute("data-pdf"); // Assuming a data-pdf attribute on the button

            if (bookPdfPath) {
                // Open PDF in a new tab for preview
                window.open(bookPdfPath, "_blank");
            } else {
                showAlert(currentLanguage === "en" ? `Preview for "${bookTitle}" is not available yet.` : `معاينة كتاب "${bookTitle}" غير متاحة حالياً.`);
            }
        });
    });
}

// Update active navigation link based on current page
function updateActiveNavLink() {
    const currentPath = window.location.pathname.split("/").pop(); // Get current file name (e.g., index.html)
    const navLinks = document.querySelectorAll(".nav-list a");

    navLinks.forEach(link => {
        const linkPath = link.getAttribute("href").split("/").pop();
        if (currentPath === linkPath || (currentPath === "" && linkPath === "index.html")) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

// Helper function for alerts
function showAlert(message) {
    alert(message);
}

// Expose functions to global scope if needed for HTML event attributes
window.toggleLanguage = toggleLanguage;
window.closeFreeTrialNotification = closeFreeTrialNotification;
window.handleRegistrationSubmission = handleRegistrationSubmission;
window.initializeBookPreviews = initializeBookPreviews;
window.showAlert = showAlert;
window.getCurrentLanguage = () => currentLanguage; // For test.js to use




// Registration Form Handling
function handleRegistrationForm() {
    const registrationForm = document.getElementById("registrationForm");
    if (registrationForm) {
        registrationForm.addEventListener("submit", async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            
            // Convert FormData to object
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Validate required fields
            const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'country', 'city', 'arabicLevel', 'quranLevel', 'preferredTime'];
            let isValid = true;
            
            for (let field of requiredFields) {
                if (!data[field] || data[field].trim() === '') {
                    isValid = false;
                    break;
                }
            }
            
            if (!data.agreeTerms) {
                isValid = false;
            }
            
            if (!isValid) {
                alert(currentLanguage === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill in all required fields');
                return;
            }
            
            // Show loading state
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = currentLanguage === 'ar' ? 'جاري الإرسال...' : 'Submitting...';
            submitButton.disabled = true;
            
            try {
                // Send data to backend
                const response = await fetch('/api/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    // Show success message
                    showSuccessMessage();
                    // Reset form
                    this.reset();
                } else {
                    throw new Error(result.message || 'Registration failed');
                }
                
            } catch (error) {
                console.error('Registration error:', error);
                alert(currentLanguage === 'ar' ? 'حدث خطأ أثناء التسجيل. يرجى المحاولة مرة أخرى.' : 'An error occurred during registration. Please try again.');
            } finally {
                // Reset button state
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }
}

// Show Success Message
function showSuccessMessage() {
    const successMessage = document.getElementById("successMessage");
    if (successMessage) {
        successMessage.classList.remove("hidden");
        successMessage.style.display = "block";
        
        // Hide after 5 seconds
        setTimeout(() => {
            successMessage.classList.add("hidden");
            successMessage.style.display = "none";
        }, 5000);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Book Preview Functionality
function handleBookPreviews() {
    const previewButtons = document.querySelectorAll('.btn-preview');
    
    previewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const bookTitle = this.getAttribute('data-book');
            showBookPreview(bookTitle);
        });
    });
}

// Show Book Preview Modal
function showBookPreview(bookTitle) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'book-preview-modal';
    modalOverlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${bookTitle}</h3>
                <button class="modal-close" onclick="closeBookPreview()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="preview-content">
                    <div class="preview-notice">
                        <i class="fas fa-info-circle"></i>
                        <p>${currentLanguage === 'ar' ? 'هذه معاينة محدودة للكتاب. للحصول على النسخة الكاملة، يرجى التسجيل في الأكاديمية.' : 'This is a limited preview of the book. To access the full version, please register with the academy.'}</p>
                    </div>
                    <div class="preview-pages">
                        <div class="page">
                            <h4>${currentLanguage === 'ar' ? 'صفحة العنوان' : 'Title Page'}</h4>
                            <div class="page-content">
                                <h2>${bookTitle}</h2>
                                <p>${currentLanguage === 'ar' ? 'كتاب تعليم اللغة العربية' : 'Arabic Language Learning Book'}</p>
                                <p>${currentLanguage === 'ar' ? 'أكاديمية EduHorizon' : 'EduHorizon Academy'}</p>
                            </div>
                        </div>
                        <div class="page">
                            <h4>${currentLanguage === 'ar' ? 'فهرس المحتويات' : 'Table of Contents'}</h4>
                            <div class="page-content">
                                <ul>
                                    <li>${currentLanguage === 'ar' ? 'الوحدة الأولى: مقدمة' : 'Unit 1: Introduction'}</li>
                                    <li>${currentLanguage === 'ar' ? 'الوحدة الثانية: الحروف' : 'Unit 2: Letters'}</li>
                                    <li>${currentLanguage === 'ar' ? 'الوحدة الثالثة: الكلمات' : 'Unit 3: Words'}</li>
                                    <li>${currentLanguage === 'ar' ? 'الوحدة الرابعة: الجمل' : 'Unit 4: Sentences'}</li>
                                </ul>
                            </div>
                        </div>
                        <div class="preview-locked">
                            <i class="fas fa-lock"></i>
                            <p>${currentLanguage === 'ar' ? 'المحتوى المتبقي متاح للطلاب المسجلين فقط' : 'Remaining content is available to registered students only'}</p>
                            <a href="register.html" class="btn-primary">${currentLanguage === 'ar' ? 'سجل الآن' : 'Register Now'}</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modalOverlay);
    document.body.style.overflow = 'hidden';
}

// Close Book Preview Modal
function closeBookPreview() {
    const modal = document.querySelector('.book-preview-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener("DOMContentLoaded", function() {
    initializeWebsite();
    handleRegistrationForm();
    handleBookPreviews();
});

// Make functions globally available
window.toggleLanguage = toggleLanguage;
window.toggleMobileMenu = toggleMobileMenu;
window.closeFreeTrialNotification = closeFreeTrialNotification;
window.closeBookPreview = closeBookPreview;
