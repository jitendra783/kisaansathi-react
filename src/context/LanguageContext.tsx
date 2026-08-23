import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadUserPreferences, saveUserPreferences } from "../services/userPreferencesService";

export type LanguageCode = "en" | "hi" | "mr" | "ta" | "te" | "bn";

const SUPPORTED_LANGUAGES: LanguageCode[] = ["en", "hi", "mr", "ta", "te", "bn"];

const dictionaries = {
  nav: {
    home: { en: "Home", hi: "होम", mr: "मुख्यपृष्ठ", ta: "முகப்பு", te: "హోమ్", bn: "হোম" },
    mandi: { en: "Mandi", hi: "मंडी", mr: "मंडी", ta: "மண்டி", te: "మండి", bn: "মন্ডি" },
    weather: { en: "Weather", hi: "मौसम", mr: "हवामान", ta: "வானிலை", te: "వాతావరణం", bn: "আবহাওয়া" },
    soil: { en: "Soil", hi: "मिट्टी", mr: "माती", ta: "மண்", te: "మట్టి", bn: "মাটি" },
    schemes: { en: "Schemes", hi: "योजनाएं", mr: "योजना", ta: "திட்டங்கள்", te: "పథకాలు", bn: "স্কীম" },
    community: { en: "Community", hi: "समुदाय", mr: "समुदाय", ta: "சமூகம்", te: "కమ్యూనిటీ", bn: "কমিউনিটি" },
    about: { en: "About", hi: "परिचय", mr: "माहिती", ta: "பற்றி", te: "గురించి", bn: "সম্পর্কে" },
    contact: { en: "Contact", hi: "संपर्क", mr: "संपर्क", ta: "தொடர்பு", te: "సంప్రదించండి", bn: "যোগাযোগ" },
    profile: { en: "Profile", hi: "प्रोफ़ाइल", mr: "प्रोफाइल", ta: "சுயவிவரம்", te: "ప్రొఫైల్", bn: "প্রোফাইল" },
  },
  auth: {
    loginTitle: { en: "Login to KisaanSathi", hi: "किसानसाठी में लॉगिन", mr: "किसानसाठीत लॉगिन करा", ta: "கிஸான் சாத்திக்கு உள்நுழைக", te: "కిసాన్ సాఠిలో లాగిన్ చేయండి", bn: "কিসান সাথিতে লগইন করুন" },
    email: { en: "Email", hi: "ईमेल", mr: "ईमेल", ta: "மின்னஞ்சல்", te: "ఇమెయిల్", bn: "ইমেইল" },
    password: { en: "Password", hi: "पासवर्ड", mr: "पासवर्ड", ta: "கடவுச்சொல்", te: "పాస్వర్డ్", bn: "পাসওয়ার্ড" },
    login: { en: "Login", hi: "लॉगिन", mr: "लॉगिन", ta: "உள்நுழை", te: "లాగిన్", bn: "লগইন" },
    loggingIn: { en: "Logging in...", hi: "लॉगिन हो रहा है...", mr: "लॉगिन होत आहे...", ta: "உள்நுழைகிறீர்கள்...", te: "లాగిన్ అవుతోంది...", bn: "লগইন হচ্ছে..." },
    noAccount: { en: "Don’t have an account?", hi: "खाता नहीं है?", mr: "खाते नाही आहे?", ta: "கணக்கு இல்லையா?", te: "ఖాతా లేదా?", bn: "অ্যাকাউন্ট নেই?" },
    signup: { en: "Sign up", hi: "साइन अप", mr: "साइन अप", ta: "பதிவு செய்யுங்கள்", te: "సైన్ అప్", bn: "সাইন আপ" },
    searchPlaceholder: { en: "Search crops, mandi, schemes...", hi: "फसल, मंडी, योजना खोजें...", mr: "पीक, मंडी, योजना शोधा...", ta: "பயிர்கள், மண்டி, திட்டங்களை தேடுங்கள்...", te: "పంటలు, మండి, పథకాలను శోధించండి...", bn: "ফসল, মন্ডি, স্কীম খুঁজুন..." },
    signupTitle: { en: "Create a KisaanSathi Account", hi: "किसानसाठी अकाउंट बनाएं", mr: "किसानसाठी अकाउंट तयार करा", ta: "கிஸான் சாத்தி கணக்கை உருவாக்குங்கள்", te: "కిసాన్ సాథి అకౌంట్‌ను సృష్టించండి", bn: "কিসান সাথি অ্যাকাউন্ট তৈরি করুন" },
    phoneNumber: { en: "Phone Number", hi: "फोन नंबर", mr: "फोन नंबर", ta: "தொலைபேசி எண்", te: "ఫోన్ నంబర్", bn: "ফোন নম্বর" },
    district: { en: "District", hi: "जिला", mr: "जिल्हा", ta: "மாவட்டம்", te: "జిల్లా", bn: "জেলা" },
    confirmPassword: { en: "Confirm Password", hi: "पासवर्ड की पुष्टि करें", mr: "पासवर्डची पुष्टी करा", ta: "கடவுச்சொல்லை உறுதிப்படுத்தவும்", te: "పాస్వర్డ్‌ను నిర్ధారించండి", bn: "পাসওয়ার্ড নিশ্চিত করুন" },
    signingUp: { en: "Signing Up...", hi: "साइन अप हो रहा है...", mr: "साइन अप होत आहे...", ta: "பதிவு செய்யப்படுகிறது...", te: "సైన్ అప్ అవుతోంది...", bn: "সাইন আপ হচ্ছে..." },
    alreadyHaveAccount: { en: "Already have an account?", hi: "क्या आपके पास पहले से अकाउंट है?", mr: "आधी खाते आहे का?", ta: "ஏற்கனவே கணக்கு உள்ளதா?", te: "ఇప్పటికే అకౌంట్ ఉందా?", bn: "ইতিমধ্যে অ্যাকাউন্ট আছে?" },
    passwordMismatch: { en: "Passwords do not match.", hi: "पासवर्ड मेल नहीं खाते।", mr: "पासवर्ड जुळत नाहीत.", ta: "கடவுச்சொற்கள் பொருந்தவில்லை.", te: "పాస్వర్డ్‌లు సరిపోలడం లేదు.", bn: "পাসওয়ার্ড মিলছে না।" },
    registrationFailed: { en: "Registration failed", hi: "पंजीकरण失败", mr: "नोंदणी अयशस्वी", ta: "பதிவு தோல்வியடைந்தது", te: "నమోదు విఫలమైంది", bn: "রেজিস্ট্রেশন ব্যর্থ" },
    loginFailed: { en: "Login failed", hi: "लॉगिन विफल", mr: "लॉगिन अयशस्वी", ta: "உள்நுழைவு தோல்வியடைந்தது", te: "లాగిన్ విఫలమైంది", bn: "লগইন ব্যর্থ" },
    userNotAvailable: { en: "User not available", hi: "उपयोगकर्ता उपलब्ध नहीं है", mr: "वापरकर्ता उपलब्ध नाही", ta: "பயனர் கிடைக்கவில்லை", te: "వినియోగదారు అందుబాటులో లేరు", bn: "ব্যবহারকারী পাওয়া যায়নি" },
  },
  profile: {
    language: { en: "Language", hi: "भाषा", mr: "भाषा", ta: "மொழி", te: "భాష", bn: "ভাষা" },
    bio: { en: "Bio", hi: "बायो", mr: "बायो", ta: "சுயசரிதை", te: "బయో", bn: "জীবনী" },
    noBio: { en: "No bio added", hi: "कोई बायो नहीं", mr: "बायो नाही", ta: "சுயசரிதை இல்லை", te: "బయో లేదు", bn: "কোনো জীবনী নেই" },
    editBio: { en: "Edit Bio", hi: "बायो संपादित करें", mr: "बायो संपादित करा", ta: "சுயசரிதையை திருத்து", te: "బయోను సవరించండి", bn: "বায়ো সম্পাদনা করুন" },
    save: { en: "Save", hi: "सहेजें", mr: "जतन करा", ta: "சேமி", te: "సేవ్ చేయండి", bn: "সংরক্ষণ" },
    settings: { en: "Settings", hi: "सेटिंग्स", mr: "सेटिंग्स", ta: "அமைப்புகள்", te: "సెట్టింగ్స్", bn: "সেটিংস" },
    version: { en: "Version", hi: "संस्करण", mr: "आवृत्ती", ta: "பதிப்பு", te: "వెర్షన్", bn: "ভার্সন" },
    login: { en: "Login", hi: "लॉगिन", mr: "लॉगिन", ta: "உள்நுழை", te: "లాగిన్", bn: "লগইন" },
    logout: { en: "Logout", hi: "लॉगआउट", mr: "लॉगआउट", ta: "வெளியேறு", te: "లాగ్అవుట్", bn: "লগআউট" },
    welcome: { en: "Welcome", hi: "नमस्कार", mr: "नमस्कार", ta: "வணக்கம்", te: "స్వాగతం", bn: "স্বাগতম" },
    editProfile: { en: "Edit Profile", hi: "प्रोफ़ाइल संपादित करें", mr: "प्रोफाइल संपादित करा", ta: "சுயவிவரத்தை திருத்து", te: "ప్రొఫైల్‌ను సవరించండి", bn: "প্রোফাইল সম্পাদনা করুন" },
    loggedIn: { en: "Logged in", hi: "लॉग इन है", mr: "लॉग इन आहे", ta: "உள்நுழைந்துள்ளீர்கள்", te: "లాగిన్ అయింది", bn: "লগ ইন আছে" },
    guest: { en: "Guest", hi: "अतिथि", mr: "मेहुणा", ta: "விருந்தினர்", te: "అతిథి", bn: "অতিথি" },
    account: { en: "Account", hi: "खाता", mr: "खाते", ta: "கணக்கு", te: "ఖాతా", bn: "অ্যাকাউন্ট" },
    preferences: { en: "Preferences", hi: "प्राथमिकताएँ", mr: "प्राधान्ये", ta: "விருப்பங்கள்", te: "ప్రాధాన్యతలు", bn: "পছন্দ" },
    appearance: { en: "Appearance", hi: "दिखावट", mr: "स्वरूप", ta: "தோற்றம்", te: "రూపం", bn: "চেহারা" },
    darkMode: { en: "Dark mode", hi: "डार्क मोड", mr: "डार्क मोड", ta: "டார்க் பயன்முறை", te: "డార్క్ మోడ్", bn: "ডার্ক মোড" },
    lightMode: { en: "Light mode", hi: "लाइट मोड", mr: "लाइट मोड", ta: "லைட் பயன்முறை", te: "లైట్ మోడ్", bn: "লাইট মোড" },
    notifications: { en: "Notifications", hi: "सूचनाएं", mr: "सूचना", ta: "அறிவிப்புகள்", te: "నోటిఫికేషన్లు", bn: "নোটিফিকেশন" },
    unread: { en: "Unread", hi: "अपठित", mr: "न वाचलेले", ta: "படிக்காதவை", te: "చదవనివి", bn: "অপঠিত" },
    noNewNotifications: { en: "No new notifications", hi: "कोई नई सूचना नहीं", mr: "नवीन सूचना नाही", ta: "புதிய அறிவிப்பு இல்லை", te: "కొత్త నోటిఫికేషన్లు లేవు", bn: "কোনো নতুন নোটিফিকেশন নেই" },
    markAllAsRead: { en: "Mark all as read", hi: "सभी पढ़ा हुआ चिह्नित करें", mr: "सर्व वाचलेले म्हणून चिन्हांकित करा", ta: "அனைத்தையும் வாசித்ததாக குறிக்கவும்", te: "మొత్తాన్ని చదివినట్లుగా గుర్తించండి", bn: "সবগুলো পড়া হয়েছে চিহ্নিত করুন" },
    back: { en: "Back", hi: "वापस", mr: "मागे", ta: "பின்", te: "వెనుకకు", bn: "ফিরে যান" },
    loadingUser: { en: "Loading user details...", hi: "उपयोगकर्ता विवरण लोड हो रहा है...", mr: "वापरकर्ता तपशील लोड होत आहे...", ta: "பயனர் விவரங்கள் ஏற்றப்படுகிறது...", te: "వినియోగదారు వివరాలు లోడ్ అవుతున్నాయి...", bn: "ব্যবহারকারীর ডিটেইল লোড হচ্ছে..." },
    sessionExpired: { en: "Session expired. Login again.", hi: "सत्र समाप्त हो गया। फिर लॉगिन करें।", mr: "सत्र समाप्त झाले. पुन्हा लॉगिन करा.", ta: "அமர்வு காலாவதியானது. மீண்டும் உள்நுழைக.", te: "సెషన్ ముగిసింది. మళ్లీ లాగిన్ చేయండి.", bn: "সেশন শেষ হয়েছে। আবার লগইন করুন।" },
  },
  common: {
    guestUser: { en: "Guest User", hi: "अतिथि उपयोगकर्ता", mr: "अतिथी वापरकर्ता", ta: "விருந்தினர் பயனர்", te: "అతిథి వినియోగదారు", bn: "অতিথি ব্যবহারকারী" },
    guestEmail: { en: "guest@kisaan-sathi.in", hi: "guest@kisaan-sathi.in", mr: "guest@kisaan-sathi.in", ta: "guest@kisaan-sathi.in", te: "guest@kisaan-sathi.in", bn: "guest@kisaan-sathi.in" },
    smartFarmingCompanion: { en: "Smart Farming Companion", hi: "स्मार्ट फार्मिंग कंपैनियन", mr: "स्मार्ट फार्मिंग कंपेनियन", ta: "ஸ்மார்ட் ஃபார்மிங் காம்பேனியன்", te: "స్మార్ట్ ఫార్మింగ్ కంపానియన్", bn: "স্মার্ট ফার্মিং কম্প্যানিয়ন" },
    mandiBhav: { en: "Mandi Bhav", hi: "मंडी भाव", mr: "मंडी भाव", ta: "மண்டி பாவ்", te: "మండి భావ్", bn: "মন্ডি ভাব" },
    governmentSchemes: { en: "Government Schemes", hi: "सरकारी योजनाएँ", mr: "सरकारी योजना", ta: "அரசு திட்டங்கள்", te: "ప్రభుత్వ పథకాలు", bn: "সরকারি প্রকল্প" },
    soilHealth: { en: "Soil Health", hi: "मिट्टी स्वास्थ्य", mr: "माती आरोग्य", ta: "மண் ஆரோக்கியம்", te: "మట్టి ఆరోగ్యం", bn: "মাটির স্বাস্থ্য" },
    advisors: { en: "Advisors", hi: "सलाहकार", mr: "सल्लागार", ta: "குறிப்புகள்", te: "అనుయాయులు", bn: "অ্যাডভাইজার" },
    aiAssistant: { en: "AI Assistant", hi: "एआई सहायक", mr: "एआय सहायक", ta: "AI உதவியாளர்", te: "AI సహాయకుడు", bn: "AI সহকারী" },
    weatherAlert: { en: "Weather alert", hi: "मौसम अलर्ट", mr: "हवामान इशारा", ta: "வானிலை எச்சரிக்கை", te: "వాతావరణ హెచ్చరిక", bn: "আবহাওয়া সতর্কতা" },
    weatherAlertMessage: { en: "Heavy rain expected in your district tomorrow.", hi: "कल आपके जिले में भारी बारिश की संभावना है।", mr: "उद्या तुमच्या जिल्ह्यात मुसळधार पाऊस पडण्याची शक्यता आहे.", ta: "நாளை உங்கள் மாவட்டத்தில் கனமழை எதிர்பார்க்கப்படுகிறது.", te: "రేపు మీ జిల్లా‌లో భారీ వర్షం వస్తుందని ఆశిస్తున్నారు.", bn: "আগামীকাল আপনার জেলায় ভারী বৃষ্টি হতে পারে।" },
    schemeUpdate: { en: "Scheme update", hi: "योजना अपडेट", mr: "योजना अपडेट", ta: "திட்ட புதுப்பிப்பு", te: "పథకం అప్డేట్", bn: "স্কীম আপডেট" },
    schemeUpdateMessage: { en: "New subsidy scheme is now live for farmers.", hi: "किसानों के लिए नई सब्सिडी योजना अब उपलब्ध है।", mr: "शेतकऱ्यांसाठी नवीन अनुदान योजना उपलब्ध आहे.", ta: "விவசாயிகளுக்கு புதிய மானியம் திட்டம் இப்போது கிடைக்கிறது.", te: "రైతుల కోసం కొత్త సబ్సిడీ పథకం ఇప్పుడు అందుబాటులో ఉంది.", bn: "চাষীদের জন্য নতুন ভর্তুকি স্কীম এখন চালু হয়েছে।" },
    mandiUpdate: { en: "Mandi update", hi: "मंडी अपडेट", mr: "मंडी अपडेट", ta: "மண்டி புதுப்பிப்பு", te: "మండి అప్‌డేట్", bn: "মন্ডি আপডেট" },
    mandiUpdateMessage: { en: "Rice prices increased by 3% in your local mandi.", hi: "आपकी स्थानीय मंडी में चावल की कीमत 3% बढ़ी है।", mr: "तुमच्या स्थानिक मंडीत धान्याची किंमत 3% वाढली आहे.", ta: "உங்கள் உள்ளூர் மண்டியில் அரிசி விலை 3% அதிகரித்துள்ளது.", te: "మీ స్థానిక మండి‌లో బియ్యం ధర 3% పెరిగింది.", bn: "আপনার স্থানীয় মন্ডিতে চালের দাম 3% বেড়েছে।" },
    version: { en: "Version 1.0.0", hi: "संस्करण 1.0.0", mr: "आवृत्ती 1.0.0", ta: "பதிப்பு 1.0.0", te: "వెర్షన్ 1.0.0", bn: "ভার্সন 1.0.0" },
  },
  footer: {
    termsPolicies: { en: "Terms and Policies", hi: "शर्तें और नीतियाँ", mr: "अटी आणि धोरणे", ta: "விதிமுறைகள் மற்றும் கொள்கைகள்", te: "నిబంధనలు మరియు విధానాలు", bn: "শর্তাবলী ও নীতি" },
    about: { en: "About", hi: "परिचय", mr: "माहिती", ta: "பற்றி", te: "గురించి", bn: "সম্পর্কে" },
    resources: { en: "Resources", hi: "साधन", mr: "संसाधने", ta: "வளங்கள்", te: "వనరులు", bn: "সংস্থান" },
    needHelp: { en: "Need Help", hi: "मदद चाहिए", mr: "मदत हवी आहे", ta: "உதவி தேவை", te: "సహాయం కావాలి", bn: "সাহায্য দরকার" },
    contactUs: { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा", ta: "எங்களை தொடர்பு கொள்ளுங்கள்", te: "మమ్మల్ని సంప్రదించండి", bn: "যোগাযোগ করুন" },
    faq: { en: "Frequently Asked Questions", hi: "अक्सर पूछे जाने वाले प्रश्न", mr: "वारंवार विचारले जाणारे प्रश्न", ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்", te: "తరచుగా అడిగే ప్రశ్నలు", bn: "সচরাচর জিজ্ঞাসিত প্রশ্ন" },
    privacyPolicy: { en: "Privacy Policy", hi: "गोपनीयता नीति", mr: "गोपनीयता धोरण", ta: "தனியுரிமைக் கொள்கை", te: "गोपనియతా విధానం", bn: "গোপনীয়তা নীতি" },
    termsOfUse: { en: "Terms of Use", hi: "उपयोग की शर्तें", mr: "वापराच्या अटी", ta: "பயன்பாட்டின் விதிமுறைகள்", te: "ఉపయోగ నిబంధనలు", bn: "ব্যবহারের শর্তাবলী" },
    sitemap: { en: "Sitemap", hi: "साइट मैप", mr: "साइटमॅप", ta: "சைட் மேப்", te: "సైట్‌మ్యాప్", bn: "সাইটম্যাপ" },
  },
  home: {
    liveWeather: { en: "Live Weather", hi: "लाइव मौसम", mr: "लाइव हवामान", ta: "நேரடி வானிலை", te: "లైవ్ వాతావరణం", bn: "লাইভ আবহাওয়া" },
    todaysWeather: { en: "Today's Weather", hi: "आज का मौसम", mr: "आजचे हवामान", ta: "இன்றைய வானிலை", te: "ఈరోజు వాతావరణం", bn: "আজকের আবহাওয়া" },
    humidity: { en: "Humidity", hi: "नमी", mr: "आर्द्रता", ta: "ஈரப்பதம்", te: "తేమ", bn: "আর্দ্রতা" },
    wind: { en: "Wind", hi: "हवा", mr: "पाऊस", ta: "காற்று", te: "గాలి", bn: "বাতাস" },
    rain: { en: "Rain", hi: "बारिश", mr: "पाऊस", ta: "மழை", te: "వర్షం", bn: "বৃষ্টি" },
    uvIndex: { en: "UV Index", hi: "यूवी इंडेक्स", mr: "यूव्ही इंडेक्स", ta: "யு.வி. குறியீடு", te: "UV సూచిక", bn: "UV ইনডেক্স" },
  },
  about: {
    title: { en: "Welcome to Kisaan Sathi", hi: "किसान सथी में आपका स्वागत है", mr: "किसान साठीमध्ये आपले स्वागत आहे", ta: "கிஸான் சத்திக்கு வரவேற்கிறோம்", te: "కిసాన్ సాఠిలో మీకు స్వాగతం", bn: "কিসান সাথিতে স্বাগতম" },
    greeting: { en: "Hello", hi: "नमस्कार", mr: "नमस्कार", ta: "வணக்கம்", te: "నమస్కారం", bn: "নমস্কার" },
    intro: { en: "Welcome to the kisaan-sathi.com app. Through this website, you will get daily mandi prices and agricultural updates.", hi: "किसान-साथी.कॉम ऐप में आपका स्वागत है। इस वेबसाइट के माध्यम से आपको दैनिक मंडी भाव और कृषि अपडेट मिलेंगे।", mr: "किसान-साठी.कॉम अॅपमध्ये आपले स्वागत आहे. या वेबसाइटद्वारे तुम्हाला दररोज मंडी भाव आणि कृषी अपडेट मिळतील.", ta: "கிஸான்-சாத்தி.காம் ஆப் வரவேற்கிறோம். இந்த இணையதளம் மூலம் நீங்கள் தினசரி மண்டி விலைகள் மற்றும் விவசாய புதுப்பிப்புகளைப் பெறுவீர்கள்.", te: "కిసాన్-సాథి.కామ్ యాప్‌కు స్వాగతం. ఈ వెబ్‌సైట్ ద్వారా మీరు రోజువారీ మండి ధరలు మరియు వ్యవసాయ నవీకరణలను పొందుతారు.", bn: "কিসান-সাথি.কম অ্যাপে স্বাগতম। এই ওয়েবসাইটের মাধ্যমে আপনি প্রতিদিনের মন্ডি দর ও কৃষি আপডেট পাবেন।" },
    details: { en: "Market rates from Neemach, Mandsaur and nearby districts, crop knowledge, farming technology updates, and scheme information for farmers will be available here.", hi: "नीमच, मंदसौर और आसपास के जिलों के मंडी भाव, फसल की जानकारी, नई खेती तकनीक, और किसानों के लिए चल रही सरकारी योजनाओं की जानकारी यहाँ मिलेगी।", mr: "नीमच, मंदसौर आणि आसपासच्या जिल्ह्यांचे बाजार भाव, पीक माहिती, नवी शेती तंत्रज्ञान, आणि शेतकऱ्यांसाठी सरकारी योजना यांची माहिती येथे उपलब्ध असेल.", ta: "நீமச், மந்தசூர் மற்றும் அருகிலுள்ள மாவட்டங்களின் மண்டி விலை, பயிர் தகவல், புதிய விவசாய தொழில்நுட்பங்கள், மற்றும் விவசாயிகளுக்கான அரசு திட்டங்கள் பற்றிய தகவல்கள் இங்கே கிடைக்கும்.", te: "నీమచ్, మంతసౌర్ మరియు చుట్టుపక్కల జిల్లాల మండి ధరలు, పంట సమాచారం, కొత్త వ్యవసాయ సాంకేతికతలు, మరియు రైతులకు ప్రభుత్వ పథకాల సమాచారం ఇక్కడ లభిస్తుంది.", bn: "নিমচ, মন্দসৌর ও আশেপাশের জেলার মন্ডি দর, ফসলের তথ্য, নতুন কৃষি প্রযুক্তি, এবং কৃষকদের জন্যGovernment schemes information available here." },
    founded: { en: "Founded in 2020 by Kisaan Sathi.", hi: "स्थापना 2020 में किसान साठी द्वारा हुई।", mr: "किसान साठी यांनी 2020 मध्ये स्थापना केली.", ta: "2020 இல் கிஸான் சாத்தியால் நிறுவப்பட்டது.", te: "2020లో కిసాన్ సాఠి ద్వారా స్థాపించబడింది.", bn: "২০২০ সালে কিসান সাথি দ্বারা প্রতিষ্ঠিত।" },
    sincerely: { en: "Sincerely", hi: "सादर", mr: "स уважून", ta: "மிக்க நன்றி", te: "శ్రద్ధాయుతంగా", bn: "সানন্দে" },
  },
  contact: {
    title: { en: "Contact Us", hi: "संपर्क करें", mr: "संपर्क करा", ta: "தொடர்புகொள்ளுங்கள்", te: "సంప్రదించండి", bn: "যোগাযোগ করুন" },
    fullName: { en: "Full Name", hi: "पूरा नाम", mr: "पूर्ण नाव", ta: "முழுப் பெயர்", te: "పూర్తి పేరు", bn: "পূর্ণ নাম" },
    emailAddress: { en: "Email Address", hi: "ईमेल पता", mr: "ईमेल पत्ता", ta: "மின்னஞ்சல் முகவரி", te: "ఇమెయిల్ చిరునామా", bn: "ইমেইল ঠিকানা" },
    subject: { en: "Subject", hi: "विषय", mr: "विषय", ta: "பொருள்", te: "విషయం", bn: "বিষয়" },
    message: { en: "Message", hi: "संदेश", mr: "संदेश", ta: "செய்தி", te: "సందేశం", bn: "বার্তা" },
    sendMessage: { en: "Send Message", hi: "संदेश भेजें", mr: "संदेश पाठवा", ta: "செய்தியை அனுப்பு", te: "సందేశం పంపండి", bn: "বার্তা পাঠান" },
    chat: { en: "Chat on WhatsApp", hi: "व्हाट्सऐप पर चैट करें", mr: "व्हॉट्सअॅपवर चॅट करा", ta: "வாட்ஸ்அப்பில் அரட்டை", te: "వాట్సాప్‌లో చాట్ చేయండి", bn: "হোয়াটসঅ্যাপে চ্যাট করুন" },
    status: { en: "Thank you for contacting us! We will get back to you shortly.", hi: "हमसे संपर्क करने के लिए धन्यवाद! हम जल्दी आपसे संपर्क करेंगे।", mr: "आमच्याशी संपर्क केल्याबद्दल धन्यवाद! आम्ही लवकर तुमच्याशी संपर्क करणार आहोत.", ta: "எங்களை தொடர்பு கொண்டதற்கு நன்றி! விரைவில் உங்களுக்குத் தொடர்பு கொள்வோம்.", te: "మమ్మల్ని సంప్రదించినందుకు ధన్యవాదాలు! మేము త్వరలో మీకు తిరిగి మళ్ళిన 연락 చేస్తాము.", bn: "আমাদের সাথে যোগাযোগ করার জন্য ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।" },
  },
  mandi: {
    title: { en: "Mandi Bhav", hi: "मंडी भाव", mr: "मंडी भाव", ta: "மண்டி விலை", te: "మండి ధర", bn: "মন্ডি দাম" },
    introTag: { en: "Know the latest mandi prices today", hi: "जाने आज के मंडी भाव", mr: "आजचे मंडी भाव जाणून घ्या", ta: "இன்றைய மண்டி விலைகளை அறிந்து கொள்ளுங்கள்", te: "ఈరోజు మండి ధరలను తెలుసుకోండి", bn: "আজকের মন্ডি দাম জানুন" },
    introDetail1: { en: "Use the city and crop listings below to compare mandi prices and discover the best opportunities.", hi: "नीचे अलग-अलग शहरों और फसलों की मंडियों की जानकारी देखें और सबसे अच्छा भाव खोजें।", mr: "खालील शहर आणि पिकांची माहिती वापरून मंडी भावांची तुलना करा आणि सर्वोत्तम किंमत शोधा.", ta: "கீழே உள்ள நகரங்கள் மற்றும் பயிர் பட்டியல்களைப் பயன்படுத்தி மண்டி விலைகளை ஒப்பிட்டு சிறந்த வாய்ப்புகளை கண்டறியுங்கள்.", te: "దిగువ నగరాలు మరియు పంటల జాబితాలను ఉపయోగించి మండి ధరలను పోల్చి ఉత్తమ అవకాశాలను కనుగొనండి.", bn: "নিচের শহর ও ফসলের তালিকা ব্যবহার করে মন্ডি দাম তুলনা করুন ও সেরা সুযোগ খুঁজুন।" },
    introDetail2: { en: "Compare mandi prices across India and quickly find the best prices for your crops.", hi: "भारत भर में मंडी भाव तुलना करें और अपनी फसलों के लिए सबसे अच्छा भाव जल्दी खोजें।", mr: "भारतभरातील मंडी भावांची तुलना करा आणि तुमच्या पिकांसाठी सर्वोत्तम भाव जलद शोधा.", ta: "இந்தியாவின் அனைத்து மண்டி விலைகளையும் ஒப்பிட்டு உங்கள் பயிர்களுக்கு சிறந்த விலையை விரைவாக கண்டறியுங்கள்.", te: "భారతదేశంలోని మండి ధరలను పోల్చి మీ పంటలకు ఉత్తమ ధరను త్వరగా కనుగొనండి.", bn: "সারা ভারত জুড়ে মন্ডি দাম তুলনা করে আপনার ফসলের জন্য সেরা দাম খুঁজুন।" },
  },
  schemes: {
    loading: { en: "Loading schemes...", hi: "योजनाएं लोड हो रही हैं...", mr: "योजना लोड होत आहेत...", ta: "திட்டங்கள் ஏற்றப்படுகின்றன...", te: "పథకాలు లోడ్ అవుతున్నాయి...", bn: "স্কীম লোড হচ্ছে..." },
    title: { en: "Government Schemes", hi: "सरकारी योजनाएं", mr: "सरकारी योजना", ta: "அரசு திட்டங்கள்", te: "ప్రభుత్వ పథకాలు", bn: "সরকারি স্কীম" },
    searchPlaceholder: { en: "Search schemes...", hi: "योजनाएं खोजें...", mr: "योजना शोधा...", ta: "திட்டங்களை தேடுங்கள்...", te: "పథకాలను శోధించండి...", bn: "স্কীম খুঁজুন..." },
    filters: { en: "Filters", hi: "फ़िल्टर", mr: "फिल्टर", ta: "வடிகட்டிகள்", te: "ఫిల్టర్లు", bn: "ফিল্টার" },
    sortName: { en: "Sort by Name", hi: "नाम से क्रमबद्ध", mr: "नावाने क्रमवारी", ta: "பெயரால் வரிசைப்படுத்து", te: "పేరు ప్రకారం క్రమబద్ధం చేయండి", bn: "নাম অনুযায়ী সাজান" },
    sortState: { en: "Sort by State", hi: "राज्य से क्रमबद्ध", mr: "राज्यानुसार क्रमवारी", ta: "மாநிலத்தால் வரிசைப்படுத்து", te: "రాష్ట్రం ప్రకారం క్రమబద్ధం చేయండి", bn: "রাজ্য অনুযায়ী সাজান" },
    sortCategory: { en: "Sort by Category", hi: "श्रेणी के अनुसार", mr: "प्रकारानुसार क्रमवारी", ta: "வகைப்படி வரிசைப்படுத்து", te: "వర్గం ప్రకారం క్రమబద్ధం చేయండి", bn: "ক্যাটাগরি অনুযায়ী সাজান" },
    sortStatus: { en: "Sort by Status", hi: "स्थिति के अनुसार", mr: "स्थितीनुसार क्रमवारी", ta: "நிலையைப் பொறுத்து வரிசைப்படுத்து", te: "స్థితి ప్రకారం క్రమబద్ధం చేయండి", bn: "স্ট্যাটাস অনুযায়ী সাজান" },
    showing: { en: "Showing", hi: "दिखा रहा है", mr: "दर्शवत आहे", ta: "காட்டப்படுகிறது", te: "చూపుతోంది", bn: "দেখানো হচ্ছে" },
    of: { en: "of", hi: "में से", mr: "पैकी", ta: "மொத்தத்தில்", te: "లో", bn: "এর মধ্যে" },
    schemes: { en: "Schemes", hi: "योजनाएं", mr: "योजना", ta: "திட்டங்கள்", te: "పథకాలు", bn: "স্কীম" },
  },
  soil: {
    loading: { en: "Loading Soil Information...", hi: "मिट्टी की जानकारी लोड हो रही है...", mr: "मातीची माहिती लोड होत आहे...", ta: "மண்ணின் தகவல் ஏற்றப்படுகிறது...", te: "మట్టి సమాచారం లోడ్ అవుతోంది...", bn: "মাটির তথ্য লোড হচ্ছে..." },
  },
};

export type TranslationKey = keyof typeof dictionaries;

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (nextLanguage: LanguageCode) => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function resolveLanguage(value: string | null): LanguageCode {
  return SUPPORTED_LANGUAGES.includes(value as LanguageCode)
    ? (value as LanguageCode)
    : "en";
}

function toHinglishEnglish(value: string): string {
  if (!value) {
    return value;
  }

  return value
    .replace(/\bWelcome\b/gi, "Welcome")
    .replace(/\bLogin\b/gi, "Login karo")
    .replace(/\bLogout\b/gi, "Logout karo")
    .replace(/\bSign up\b/gi, "Sign up karo")
    .replace(/\bSign Up\b/gi, "Sign up karo")
    .replace(/\bSearch\b/gi, "Search karo")
    .replace(/\bEdit\b/gi, "Edit karo")
    .replace(/\bSave\b/gi, "Save karo")
    .replace(/\bBack\b/gi, "Back jao")
    .replace(/\bLoading\b/gi, "Loading ho raha hai")
    .replace(/\bNo new notifications\b/gi, "Koi nayi notification nahi hai")
    .replace(/\bMark all as read\b/gi, "Sab ko read mark karo")
    .replace(/\bNo bio added\b/gi, "Koi bio add nahi hai")
    .replace(/\bDon’t have an account\?/gi, "Account nahi hai?")
    .replace(/\bAlready have an account\?/gi, "Pehle se account hai?")
    .replace(/\bPasswords do not match\./gi, "Password match nahi ho raha.")
    .replace(/\bLoading user details\.\.\.\b/gi, "User details load ho rahe hain...")
    .replace(/\bSession expired\. Login again\./gi, "Session khatam ho gaya. Fir se login karo.")
    .replace(/\bCreate a KisaanSathi Account\b/gi, "KisaanSathi account banao")
    .replace(/\bSearch crops, mandi, schemes\.\.\.\b/gi, "Crops, mandi, schemes search karo...");
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const storedLanguage = typeof window !== "undefined" ? localStorage.getItem("preferredLanguage") : null;
    return resolveLanguage(storedLanguage);
  });

  useEffect(() => {
    const syncFromBackend = async () => {
      const preferences = await loadUserPreferences();
      setLanguageState(resolveLanguage(preferences.language));
    };

    void syncFromBackend();
  }, []);

  useEffect(() => {
    localStorage.setItem("preferredLanguage", language);
    const theme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
    void saveUserPreferences({ language, theme });
  }, [language]);

  const setLanguage = (nextLanguage: LanguageCode) => {
    setLanguageState(resolveLanguage(nextLanguage));
  };

  const t = useMemo(
    () => (key: string, fallback?: string) => {
      const segments = key.split(".");
      if (segments.length < 2) {
        return fallback ?? key;
      }

      const [group, subKey] = segments;
      const groupTranslations = dictionaries[group as keyof typeof dictionaries] as Record<string, Record<LanguageCode, string>> | undefined;
      const baseTranslation = groupTranslations?.[subKey]?.[language];
      const fallbackTranslation = fallback ?? groupTranslations?.[subKey]?.en ?? key;
      if (language === "en") {
        return toHinglishEnglish(baseTranslation ?? fallbackTranslation);
      }
      return baseTranslation ?? fallbackTranslation;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
