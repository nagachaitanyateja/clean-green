const SESSION_KEY = "cleanGreenDemoUser";
const REMEMBER_KEY = "cleanGreenRememberedUser";
const LANGUAGE_KEY = "cleanGreenLanguage";

const TRANSLATIONS = {
  en: {
    "title.auth": "Welcome — Clean & Green",
    "title.home": "Home — Clean & Green",
    "brand.name": "Clean & Green",
    "lang.label": "Select language",
    "common.communityMember": "Community member",
    "common.demoSession": "Demo session active",

    // Auth page
    "auth.visualClean": "KEEP IT CLEAN",
    "auth.visualGreen": "KEEP IT GREEN",
    "auth.visualTogether": "Good things grow together.",
    "auth.visualSmall": "Small actions. Lasting change.",
    "auth.visualCredit": "A brighter future starts right here.",
    "auth.welcomeTag": "YOUR COMMUNITY, YOUR IMPACT",
    "auth.loginTitle": "Welcome back",
    "auth.loginSubtitle": "Sign in to keep making a difference.",
    "auth.signupTitle": "Join the community",
    "auth.signupSubtitle": "Create your account and grow a greener future.",
    "auth.identityLabel": "Email or username",
    "auth.identityPlaceholder": "you@example.com",
    "auth.passwordLabel": "Password",
    "auth.passwordPlaceholder": "Enter your password",
    "auth.forgot": "Forgot password?",
    "auth.remember": "Remember me",
    "auth.signInBtn": "Sign in",
    "auth.newHere": "New to the community?",
    "auth.createAccountLink": "Create an account",
    "auth.nameLabel": "Your name",
    "auth.namePlaceholder": "Alex Green",
    "auth.emailLabel": "Email address",
    "auth.createPassLabel": "Create a password",
    "auth.createPassPlaceholder": "At least 6 characters",
    "auth.createAccountBtn": "Create account",
    "auth.alreadyMember": "Already part of the community?",
    "auth.signInLink": "Sign in",
    "auth.note": "A small step toward a cleaner, greener future.",
    "auth.footerCopy": "© 2026 Clean & Green",
    "auth.footerServices": "Cleaning services",
    "auth.footerContact": "Get in touch",
    "auth.showPassword": "Show password",
    "auth.hidePassword": "Hide password",

    // Navigation & Hero
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.cleaning": "Cleaning Services",
    "nav.green": "Green Environment",
    "nav.contact": "Contact Us",
    "nav.profile": "User Profile",
    "nav.logout": "Logout",
    "nav.openMenu": "Open navigation menu",
    "nav.closeMenu": "Close navigation menu",
    "hero.eyebrow": "CLEANER STREETS • GREENER COMMUNITIES",
    "hero.title": "Let’s Make Our World Clean & Green",
    "hero.desc": "Together, we can create a cleaner, healthier and greener future.",
    "hero.cta": "Get Started",
    "hero.proofTitle": "Community-led action",
    "hero.proofDesc": "Keeping neighborhoods spotless, waste sorted, and trees thriving.",
    "hero.scroll": "SCROLL",

    // Highlights Strip
    "strip.ecoTitle": "Eco-Friendly Care",
    "strip.ecoDesc": "Sustainable cleaning & green habits",
    "strip.waterTitle": "Blue Skies & Clean Water",
    "strip.waterDesc": "Protecting waterways from plastic waste",
    "strip.wasteTitle": "Smart Waste Sorting",
    "strip.wasteDesc": "Wet, dry, and recyclable separation",

    // About Us
    "about.kicker": "ABOUT US",
    "about.title": "Protecting nature starts with <span>everyday care</span>",
    "about.p1": "Clean surroundings are the foundation of healthy neighborhoods, thriving wildlife, and safe water. When we keep litter off our streets, sort our waste responsibly, and plant native trees, every small effort compounds into lasting environmental protection.",
    "about.p2": "Clean & Green connects residents, volunteers, and local sanitation teams to keep our shared environment spotless, reduce single-use plastic, and nurture green spaces for future generations.",
    "about.card1Badge": "Healthy Living",
    "about.card1Title": "Cleaner Surroundings",
    "about.card1Desc": "Litter-free streets, parks, and homes lower pollution and create safer spaces for everyone.",
    "about.card2Badge": "Biodiversity",
    "about.card2Title": "Greener Ecosystems",
    "about.card2Desc": "More trees and clean soil restore shade, cool urban areas, and purify the air we breathe.",
    "about.card3Badge": "Shared Responsibility",
    "about.card3Title": "Active Communities",
    "about.card3Desc": "When neighbors collaborate on recycling and cleanups, sustainable habits become effortless.",

    // Cleaning Services
    "cleaning.kicker": "CLEANING SERVICES",
    "cleaning.title": "Dedicated care for <span>every space</span>",
    "cleaning.intro": "From private homes to public avenues, our eco-conscious teams deliver reliable, non-toxic cleaning and responsible waste handling.",
    "cleaning.s1Title": "House Cleaning",
    "cleaning.s1Desc": "Deep eco-safe home sanitization using biodegradable cleaners that protect indoor air and family health.",
    "cleaning.s2Title": "Street Cleaning",
    "cleaning.s2Desc": "Scheduled sweeping, drain clearing, and litter removal to keep sidewalks, roads, and parks spotless.",
    "cleaning.s3Title": "Waste Management",
    "cleaning.s3Desc": "Door-to-door segregated pickup, composting support, and safe disposal for organic and dry waste.",
    "cleaning.s4Title": "Plastic Waste Reduction",
    "cleaning.s4Desc": "Plastic collection drives, sorting hubs, and refill initiatives that keep single-use plastics out of landfills.",
    "cleaning.requestLink": "Request service",

    // Green Environment
    "green.kicker": "GREEN ENVIRONMENT",
    "green.title": "Simple daily habits for a <span>thriving planet</span>",
    "green.intro": "Protecting our environment does not require grand gestures alone. Consistent everyday choices conserve water, enrich green cover, and cut down preventable pollution across our communities.",
    "green.didYouKnow": "<strong>Did you know?</strong> A single mature tree can absorb over 20 kg of carbon dioxide each year while cooling nearby streets and supporting local birdlife.",
    "green.h1Title": "Plant a Tree",
    "green.h1Desc": "Grow native saplings in yards, schools, and community parks to restore shade and clean air.",
    "green.h2Title": "Save Water",
    "green.h2Desc": "Fix leaks promptly, harvest rainwater, and turn off taps when brushing or washing dishes.",
    "green.h3Title": "Reduce Plastic",
    "green.h3Desc": "Choose cloth bags, steel bottles, and reusable containers over single-use disposables.",
    "green.h4Title": "Recycle Waste",
    "green.h4Desc": "Separate paper, glass, metal, and compostables so valuable resources get a second life.",

    // Features
    "features.kicker": "KEY FEATURES",
    "features.title": "Tools built for <span>cleaner neighborhoods</span>",
    "features.intro": "Everything residents and volunteers need to report issues, locate bins, request pickups, and take part in local green initiatives.",
    "features.f1Title": "Report Garbage Problems",
    "features.f1Desc": "Flag overflowing bins or illegal dumping spots so local cleanup crews can respond quickly.",
    "features.f2Title": "Find Nearby Dustbins",
    "features.f2Desc": "Locate segregated wet, dry, and recycling dustbins conveniently placed around your area.",
    "features.f3Title": "Request Cleaning Services",
    "features.f3Desc": "Schedule residential, street, or event cleanup assistance with just a few clicks.",
    "features.f4Title": "Environmental Awareness Tips",
    "features.f4Desc": "Explore practical guides on composting, water saving, and low-waste living every day.",
    "features.f5Title": "Community Participation",
    "features.f5Desc": "Join weekend neighborhood cleanups, tree-planting drives, and eco-education workshops.",

    // Camera & Photo Report
    "camera.placeholderTitle": "Ready to capture an issue",
    "camera.placeholderDesc": "Click \"Open Camera\" for a live preview or upload a photo from your device gallery.",
    "camera.liveBadge": "LIVE CAMERA",
    "camera.openBtn": "Open Camera",
    "camera.captureBtn": "Capture Photo",
    "camera.retakeBtn": "Retake Photo",
    "camera.deleteBtn": "Delete Photo",
    "camera.uploadBtn": "Upload Photo",
    "report.kicker": "CLEANLINESS PHOTO REPORT",
    "report.title": "Snap & submit a <span>cleanliness report</span>",
    "report.desc": "Spot an overflowing bin, street litter, or plastic buildup? Open your camera or upload a photo from your gallery and submit it directly as a neighborhood cleanliness report.",
    "report.locationLabel": "Location / Landmark",
    "report.locationPlaceholder": "e.g., Green Park Gate, Oak Street",
    "report.notesLabel": "Issue Description (optional)",
    "report.notesPlaceholder": "Describe the waste issue or cleanup request...",
    "report.submitBtn": "Submit Report",
    "report.submittedHeading": "Submitted Reports",

    // Contact & Footer
    "contact.kicker": "CONTACT US",
    "contact.title": "Let’s build a <span>cleaner community</span> together",
    "contact.desc": "Have a question, want to report a garbage issue, or need a cleaning service for your neighborhood? Send us a message and our team will gladly get back to you.",
    "contact.emailTitle": "EMAIL US",
    "contact.helplineTitle": "COMMUNITY HELPLINE",
    "contact.helplineHours": "+1 (800) 555-0194 • Mon–Sat, 8 AM – 6 PM",
    "contact.formTitle": "Send us a message",
    "contact.formSubtitle": "Share feedback, request a service, or join a local cleanup.",
    "contact.nameLabel": "Name",
    "contact.namePlaceholder": "Your full name",
    "contact.emailLabel": "Email",
    "contact.messageLabel": "Message",
    "contact.messagePlaceholder": "Tell us how we can help keep your area clean and green...",
    "contact.submitBtn": "Submit",
    "footer.desc": "Empowering communities to keep neighborhoods clean, cut plastic waste, and nurture greener spaces.",
    "footer.quickLinks": "Quick Links",
    "footer.servicesHabits": "Services & Habits",
    "footer.featuresLink": "Features",
    "footer.contactInfo": "Contact Information",
    "footer.address": "Green Valley Community Center<br />24 Eco Park Avenue, Clean City<br />+1 (800) 555-0194",
    "footer.rights": "© 2026 Clean & Green. All rights reserved.",
    "footer.backToTop": "Back to top ↑",

    // Dynamic validation, camera & status notifications
    "msg.forgotDemo": "Password recovery is not available in this frontend demo. Create a new demo account to continue.",
    "msg.loginNeedIdentity": "Enter your email address or username to continue.",
    "msg.loginShortPass": "Your password must be at least 6 characters.",
    "msg.signupShortName": "Please enter a name with at least 2 characters.",
    "msg.invalidEmail": "Please enter a valid email address.",
    "msg.signupShortPass": "Choose a password with at least 6 characters.",
    "msg.contactNeedName": "Please enter your name.",
    "msg.contactNeedMessage": "Please enter a brief message.",
    "msg.contactSuccess": "Thanks for reaching out! Your message has been recorded in this frontend demo.",
    "msg.servicePrefill": "Hello Clean & Green team, I would like to request information about {service}.",
    "msg.camDenied": "Camera permission was denied. Please allow camera access in your browser settings or use Upload Photo.",
    "msg.camNotFound": "No camera was detected on this device. You can still select an image using Upload Photo.",
    "msg.camInUse": "Your camera is already in use by another application. Close the other app and try again.",
    "msg.camSecurity": "Camera access requires a secure HTTPS connection or localhost.",
    "msg.camGeneric": "Could not start the camera preview. Please try again or use Upload Photo.",
    "msg.camUnsupported": "Your browser does not support live camera access. Please use Upload Photo to choose an image.",
    "msg.camRequesting": "Requesting camera permission...",
    "msg.camActive": "Camera is active. Position the area in frame and click Capture Photo.",
    "msg.camLoading": "Camera preview is still loading. Please wait a moment and try again.",
    "msg.camCanvasError": "Unable to capture image from camera.",
    "msg.camCaptured": "Photo captured! Review it below or submit your cleanliness report.",
    "msg.camDeleted": "Photo removed. Open the camera or upload another image.",
    "msg.camInvalidFile": "Please select a valid image file (JPG, PNG, or WebP).",
    "msg.camLoaded": "Loaded \"{file}\". Ready to submit your cleanliness report.",
    "msg.camReadError": "Failed to read the selected image. Please try another file.",
    "msg.reportNeedPhoto": "Please capture a photo or upload an image before submitting your report.",
    "msg.reportDefaultLocation": "Reported neighborhood area",
    "msg.reportDefaultNotes": "Cleanliness issue photo submitted for community review.",
    "msg.reportSubmittedBy": "Submitted by {name} • {time}",
    "msg.reportSuccess": "Thank you! Your cleanliness photo report has been submitted for cleanup review.",
  },
  te: {
    "title.auth": "స్వాగతం — క్లీన్ & గ్రీన్",
    "title.home": "హోమ్ — క్లీన్ & గ్రీన్",
    "brand.name": "క్లీన్ & గ్రీన్",
    "lang.label": "భాషను ఎంచుకోండి",
    "common.communityMember": "సమాజ సభ్యుడు",
    "common.demoSession": "డెమో సెషన్ యాక్టివ్‌లో ఉంది",

    // Auth page
    "auth.visualClean": "పరిసరాలను శుభ్రంగా ఉంచండి",
    "auth.visualGreen": "పచ్చదనాన్ని పెంచండి",
    "auth.visualTogether": "మంచి పనులు కలిసికట్టుగా పెరుగుతాయి.",
    "auth.visualSmall": "చిన్న ప్రయత్నాలు. శాశ్వత మార్పు.",
    "auth.visualCredit": "ప్రకాశవంతమైన భవిష్యత్తు ఇక్కడే మొదలవుతుంది.",
    "auth.welcomeTag": "మీ సమాజం, మీ ప్రభావం",
    "auth.loginTitle": "తిరిగి స్వాగతం",
    "auth.loginSubtitle": "మార్పును కొనసాగించడానికి సైన్ ఇన్ చేయండి.",
    "auth.signupTitle": "సమాజంలో చేరండి",
    "auth.signupSubtitle": "మీ ఖాతాను సృష్టించి పచ్చని భవిష్యత్తును నిర్మించండి.",
    "auth.identityLabel": "ఇమెయిల్ లేదా యూజర్‌నేమ్",
    "auth.identityPlaceholder": "you@example.com",
    "auth.passwordLabel": "పాస్‌వర్డ్",
    "auth.passwordPlaceholder": "మీ పాస్‌వర్డ్ నమోదు చేయండి",
    "auth.forgot": "పాస్‌వర్డ్ మర్చిపోయారా?",
    "auth.remember": "నన్ను గుర్తుంచుకో",
    "auth.signInBtn": "సైన్ ఇన్ చేయండి",
    "auth.newHere": "సమాజానికి కొత్తవారా?",
    "auth.createAccountLink": "కొత్త ఖాతా సృష్టించండి",
    "auth.nameLabel": "మీ పేరు",
    "auth.namePlaceholder": "మీ పూర్తి పేరు",
    "auth.emailLabel": "ఇమెయిల్ చిరునామా",
    "auth.createPassLabel": "పాస్‌వర్డ్ సృష్టించండి",
    "auth.createPassPlaceholder": "కనీసం 6 అక్షరాలు",
    "auth.createAccountBtn": "ఖాతా సృష్టించండి",
    "auth.alreadyMember": "ఇప్పటికే సభ్యులా?",
    "auth.signInLink": "సైన్ ఇన్",
    "auth.note": "శుభ్రమైన, పచ్చని భవిష్యత్తు వైపు ఒక చిన్న అడుగు.",
    "auth.footerCopy": "© 2026 క్లీన్ & గ్రీన్",
    "auth.footerServices": "శుభ్రత సేవలు",
    "auth.footerContact": "సంప్రదించండి",
    "auth.showPassword": "పాస్‌వర్డ్ చూపించు",
    "auth.hidePassword": "పాస్‌వర్డ్ దాచు",

    // Navigation & Hero
    "nav.home": "హోమ్",
    "nav.about": "మా గురించి",
    "nav.cleaning": "శుభ్రత సేవలు",
    "nav.green": "పచ్చని పర్యావరణం",
    "nav.contact": "సంప్రదించండి",
    "nav.profile": "వినియోగదారు ప్రొఫైల్",
    "nav.logout": "లాగౌట్",
    "nav.openMenu": "నావిగేషన్ మెనూ తెరవండి",
    "nav.closeMenu": "నావిగేషన్ మెనూ మూసివేయండి",
    "hero.eyebrow": "శుభ్రమైన వీధులు • పచ్చని సమాజాలు",
    "hero.title": "మన ప్రపంచాన్ని శుభ్రంగా & పచ్చగా చేద్దాం",
    "hero.desc": "కలిసికట్టుగా మనం మరింత శుభ్రమైన, ఆరోగ్యకరమైన మరియు పచ్చని భవిష్యత్తును నిర్మించగలం.",
    "hero.cta": "ప్రారంభించండి",
    "hero.proofTitle": "సమాజ భాగస్వామ్యంతో చర్య",
    "hero.proofDesc": "పరిసరాలను శుభ్రంగా ఉంచడం, చెత్తను వేరు చేయడం మరియు చెట్లను పెంచడం.",
    "hero.scroll": "స్క్రోల్",

    // Highlights Strip
    "strip.ecoTitle": "పర్యావరణ అనుకూల సంరక్షణ",
    "strip.ecoDesc": "స్థిరమైన శుభ్రత & హరిత అలవాట్లు",
    "strip.waterTitle": "నిర్మల ఆకాశం & శుభ్రమైన నీరు",
    "strip.waterDesc": "జలవనరులను ప్లాస్టిక్ వ్యర్థాల నుండి రక్షించడం",
    "strip.wasteTitle": "స్మార్ట్ వ్యర్థాల వర్గీకరణ",
    "strip.wasteDesc": "తడి, పొడి మరియు రీసైకిల్ వ్యర్థాల విభజన",

    // About Us
    "about.kicker": "మా గురించి",
    "about.title": "ప్రకృతిని రక్షించడం <span>రోజువారీ శ్రద్ధతో</span> మొదలవుతుంది",
    "about.p1": "శుభ్రమైన పరిసరాలు ఆరోగ్యకరమైన కాలనీలకు, వన్యప్రాణుల సంరక్షణకు మరియు స్వచ్ఛమైన నీటికి పునాది. మన వీధులలో చెత్త వేయకుండా, వ్యర్థాలను బాధ్యతగా వేరు చేసి, స్థానిక మొక్కలు నాటినప్పుడు ప్రతి చిన్న ప్రయత్నం శాశ్వత పర్యావరణ రక్షణగా మారుతుంది.",
    "about.p2": "క్లీన్ & గ్రీన్ స్థానిక నివాసితులు, వాలంటీర్లు మరియు పారిశుద్ధ్య బృందాలను అనుసంధానించి మన పరిసరాలను శుభ్రంగా ఉంచడానికి, సింగిల్-యూజ్ ప్లాస్టిక్‌ను తగ్గించడానికి మరియు భవిష్యత్ తరాల కోసం హరిత ప్రాంతాలను పెంచడానికి కృషి చేస్తుంది.",
    "about.card1Badge": "ఆరోగ్యకర జీవనం",
    "about.card1Title": "శుభ్రమైన పరిసరాలు",
    "about.card1Desc": "చెత్త లేని వీధులు, పార్కులు మరియు ఇళ్లు కాలుష్యాన్ని తగ్గించి అందరికీ సురక్షితమైన వాతావరణాన్ని అందిస్తాయి.",
    "about.card2Badge": "జీవవైవిధ్యం",
    "about.card2Title": "పచ్చని పర్యావరణ వ్యవస్థలు",
    "about.card2Desc": "ఎక్కువ చెట్లు మరియు శుభ్రమైన నేల నీడను అందిస్తాయి, నగరాలను చల్లబరుస్తాయి మరియు మనం పీల్చే గాలిని శుద్ధి చేస్తాయి.",
    "about.card3Badge": "సమిష్టి బాధ్యత",
    "about.card3Title": "చురుకైన సమాజాలు",
    "about.card3Desc": "ఇరుగుపొరుగు వారు రీసైక్లింగ్ మరియు శుభ్రతా కార్యక్రమాలలో కలిసి పనిచేసినప్పుడు స్థిరమైన అలవాట్లు సులభమవుతాయి.",

    // Cleaning Services
    "cleaning.kicker": "శుభ్రత సేవలు",
    "cleaning.title": "<span>ప్రతి ప్రదేశానికి</span> ప్రత్యేక శ్రద్ధ",
    "cleaning.intro": "నివాస గృహాల నుండి ప్రజా రహదారుల వరకు, మా పర్యావరణ హిత బృందాలు సురక్షితమైన శుభ్రత మరియు బాధ్యతాయుత వ్యర్థాల నిర్వహణ సేవలను అందిస్తాయి.",
    "cleaning.s1Title": "ఇంటి శుభ్రత",
    "cleaning.s1Desc": "ఇంటి గాలి మరియు కుటుంబ ఆరోగ్యాన్ని కాపాడే బయోడీగ్రేడబుల్ క్లీనర్లతో సురక్షితమైన లోతైన ఇంటి శుభ్రత.",
    "cleaning.s2Title": "వీధుల శుభ్రత",
    "cleaning.s2Desc": "ఫుట్‌పాత్‌లు, రోడ్లు మరియు పార్కులను శుభ్రంగా ఉంచడానికి క్రమబద్ధమైన ఊడ్చడం, డ్రైనేజీ శుభ్రత మరియు చెత్త తొలగింపు.",
    "cleaning.s3Title": "వ్యర్థాల నిర్వహణ",
    "cleaning.s3Desc": "ఇంటింటి నుండి తడి మరియు పొడి చెత్తను వేరుగా సేకరించడం, కంపోస్టింగ్ సహాయం మరియు సురక్షిత నిర్మూలన.",
    "cleaning.s4Title": "ప్లాస్టిక్ వ్యర్థాల తగ్గింపు",
    "cleaning.s4Desc": "సింగిల్-యూజ్ ప్లాస్టిక్‌ను తగ్గించడానికి ప్లాస్టిక్ సేకరణ డ్రైవ్‌లు, వర్గీకరణ కేంద్రాలు మరియు రీఫిల్ కార్యక్రమాలు.",
    "cleaning.requestLink": "సేవను అభ్యర్థించండి",

    // Green Environment
    "green.kicker": "పచ్చని పర్యావరణం",
    "green.title": "<span>వికసించే భూమి</span> కోసం సులభమైన రోజువారీ అలవాట్లు",
    "green.intro": "పర్యావరణాన్ని రక్షించడానికి పెద్ద పనులే అవసరం లేదు. మన రోజువారీ చిన్న అలవాట్లు నీటిని ఆదా చేస్తాయి, పచ్చదనాన్ని పెంచుతాయి మరియు కాలుష్యాన్ని తగ్గిస్తాయి.",
    "green.didYouKnow": "<strong>మీకు తెలుసా?</strong> ఒక ఎదిగిన చెట్టు ప్రతి సంవత్సరం 20 కిలోలకు పైగా కార్బన్ డయాక్సైడ్‌ను గ్రహించి, పరిసర వీధులను చల్లబరుస్తుంది మరియు పక్షులకు ఆవాసాన్ని అందిస్తుంది.",
    "green.h1Title": "మొక్క నాటండి",
    "green.h1Desc": "నీడ మరియు స్వచ్ఛమైన గాలిని పునరుద్ధరించడానికి ఇళ్లు, పాఠశాలలు మరియు పార్కులలో స్థానిక మొక్కలను పెంచండి.",
    "green.h2Title": "నీటిని ఆదా చేయండి",
    "green.h2Desc": "లీకేజీలను వెంటనే సరిచేయండి, వర్షపు నీటిని నిల్వ చేయండి మరియు అవసరం లేనప్పుడు కుళాయిలను ఆపివేయండి.",
    "green.h3Title": "ప్లాస్టిక్ తగ్గించండి",
    "green.h3Desc": "ఒకసారి వాడి పడేసే ప్లాస్టిక్‌కు బదులుగా గుడ్డ సంచులు, స్టీల్ బాటిళ్లు మరియు పునర్వినియోగ డబ్బాలను ఉపయోగించండి.",
    "green.h4Title": "వ్యర్థాలను రీసైకిల్ చేయండి",
    "green.h4Desc": "కాగితం, గాజు, లోహం మరియు సేంద్రీయ వ్యర్థాలను వేరు చేసి విలువైన వనరులకు మరొక జీవితాన్ని ఇవ్వండి.",

    // Features
    "features.kicker": "ప్రధాన ఫీచర్లు",
    "features.title": "<span>శుభ్రమైన పరిసరాల</span> కోసం రూపొందించిన సాధనాలు",
    "features.intro": "సమస్యలను నివేదించడానికి, డస్ట్‌బిన్లను కనుగొనడానికి, శుభ్రత సేవలను అభ్యర్థించడానికి మరియు స్థానిక హరిత కార్యక్రమాలలో పాల్గొనడానికి అవసరమైన అన్ని సాధనాలు.",
    "features.f1Title": "చెత్త సమస్యలను నివేదించండి",
    "features.f1Desc": "నిండిపోయిన చెత్తబుట్టలు లేదా అక్రమ చెత్త పోగులను నివేదించండి, తద్వారా శుభ్రతా బృందాలు త్వరగా స్పందిస్తాయి.",
    "features.f2Title": "సమీప డస్ట్‌బిన్లను కనుగొనండి",
    "features.f2Desc": "మీ ప్రాంతంలో తడి, పొడి మరియు రీసైక్లింగ్ చెత్తబుట్టలు ఎక్కడ ఉన్నాయో సులభంగా గుర్తించండి.",
    "features.f3Title": "శుభ్రత సేవలను అభ్యర్థించండి",
    "features.f3Desc": "కొద్ది క్లిక్‌లతోనే ఇల్లు, వీధి లేదా కార్యక్రమ శుభ్రత సహాయాన్ని బుక్ చేయండి.",
    "features.f4Title": "పర్యావరణ అవగాహన చిట్కాలు",
    "features.f4Desc": "రోజువారీ కంపోస్టింగ్, నీటి పొదుపు మరియు తక్కువ వ్యర్థాల జీవన విధానంపై ఉపయోగకరమైన మార్గదర్శకాలను తెలుసుకోండి.",
    "features.f5Title": "సమాజ భాగస్వామ్యం",
    "features.f5Desc": "వారాంతపు పరిసరాల శుభ్రత, మొక్కలు నాటే కార్యక్రమాలు మరియు పర్యావరణ వర్క్‌షాప్‌లలో చేరండి.",

    // Camera & Photo Report
    "camera.placeholderTitle": "సమస్యను ఫోటో తీయడానికి సిద్ధంగా ఉంది",
    "camera.placeholderDesc": "లైవ్ ప్రివ్యూ కోసం \"కెమెరా తెరవండి\" పై క్లిక్ చేయండి లేదా మీ గ్యాలరీ నుండి ఫోటోను అప్‌లోడ్ చేయండి.",
    "camera.liveBadge": "లైవ్ కెమెరా",
    "camera.openBtn": "కెమెరా తెరవండి",
    "camera.captureBtn": "ఫోటో తీయండి",
    "camera.retakeBtn": "మళ్ళీ ఫోటో తీయండి",
    "camera.deleteBtn": "ఫోటో తొలగించండి",
    "camera.uploadBtn": "ఫోటో అప్‌లోడ్ చేయండి",
    "report.kicker": "శుభ్రత ఫోటో నివేదిక",
    "report.title": "ఫోటో తీసి <span>శుభ్రత నివేదికను</span> పంపండి",
    "report.desc": "నిండిపోయిన చెత్తబుట్ట, వీధి చెత్త లేదా ప్లాస్టిక్ పేరుకుపోవడం కనిపించిందా? మీ కెమెరా తెరవండి లేదా గ్యాలరీ నుండి ఫోటో అప్‌లోడ్ చేసి నేరుగా శుభ్రత నివేదికను సమర్పించండి.",
    "report.locationLabel": "ప్రాంతం / గుర్తు",
    "report.locationPlaceholder": "ఉదా: గ్రీన్ పార్క్ గేట్, ఓక్ వీధి",
    "report.notesLabel": "సమస్య వివరణ (ఐచ్ఛికం)",
    "report.notesPlaceholder": "చెత్త సమస్య లేదా శుభ్రత అవసరాన్ని వివరించండి...",
    "report.submitBtn": "నివేదికను సమర్పించండి",
    "report.submittedHeading": "సమర్పించిన నివేదికలు",

    // Contact & Footer
    "contact.kicker": "మమ్మల్ని సంప్రదించండి",
    "contact.title": "కలిసి <span>శుభ్రమైన సమాజాన్ని</span> నిర్మిద్దాం",
    "contact.desc": "మీకు ఏదైనా సందేహం ఉందా, చెత్త సమస్యను నివేదించాలా లేదా మీ కాలనీకి శుభ్రత సేవ కావాలా? మాకు సందేశం పంపండి, మా బృందం త్వరలో స్పందిస్తుంది.",
    "contact.emailTitle": "ఇమెయిల్ చేయండి",
    "contact.helplineTitle": "సమాజ హెల్ప్‌లైన్",
    "contact.helplineHours": "+1 (800) 555-0194 • సోమ–శని, ఉదయం 8 – సాయంత్రం 6",
    "contact.formTitle": "మాకు సందేశం పంపండి",
    "contact.formSubtitle": "అభిప్రాయాలను పంచుకోండి, సేవను అభ్యర్థించండి లేదా స్థానిక శుభ్రతలో చేరండి.",
    "contact.nameLabel": "పేరు",
    "contact.namePlaceholder": "మీ పూర్తి పేరు",
    "contact.emailLabel": "ఇమెయిల్",
    "contact.messageLabel": "సందేశం",
    "contact.messagePlaceholder": "మీ ప్రాంతాన్ని శుభ్రంగా & పచ్చగా ఉంచడంలో మేము ఎలా సహాయపడగలమో తెలియజేయండి...",
    "contact.submitBtn": "సమర్పించండి",
    "footer.desc": "పరిసరాలను శుభ్రంగా ఉంచడం, ప్లాస్టిక్ వ్యర్థాలను తగ్గించడం మరియు పచ్చని ప్రాంతాలను పెంచడంలో సమాజాలకు తోడ్పడటం.",
    "footer.quickLinks": "త్వరిత లింకులు",
    "footer.servicesHabits": "సేవలు & అలవాట్లు",
    "footer.featuresLink": "ఫీచర్లు",
    "footer.contactInfo": "సంప్రదింపు సమాచారం",
    "footer.address": "గ్రీన్ వ్యాలీ కమ్యూనిటీ సెంటర్<br />24 ఎకో పార్క్ అవెన్యూ, క్లీన్ సిటీ<br />+1 (800) 555-0194",
    "footer.rights": "© 2026 క్లీన్ & గ్రీన్. సర్వ హక్కులు ప్రత్యేకించబడినవి.",
    "footer.backToTop": "పైకి వెళ్ళండి ↑",

    // Dynamic validation, camera & status notifications
    "msg.forgotDemo": "ఈ ఫ్రంట్‌ఎండ్ డెమోలో పాస్‌వర్డ్ రికవరీ అందుబాటులో లేదు. కొనసాగడానికి కొత్త డెమో ఖాతాను సృష్టించండి.",
    "msg.loginNeedIdentity": "కొనసాగడానికి మీ ఇమెయిల్ చిరునామా లేదా యూజర్‌నేమ్ నమోదు చేయండి.",
    "msg.loginShortPass": "మీ పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి.",
    "msg.signupShortName": "దయచేసి కనీసం 2 అక్షరాలు ఉన్న పేరును నమోదు చేయండి.",
    "msg.invalidEmail": "దయచేసి సరైన ఇమెయిల్ చిరునామాను నమోదు చేయండి.",
    "msg.signupShortPass": "కనీసం 6 అక్షరాలు ఉన్న పాస్‌వర్డ్‌ను ఎంచుకోండి.",
    "msg.contactNeedName": "దయచేసి మీ పేరును నమోదు చేయండి.",
    "msg.contactNeedMessage": "దయచేసి సంక్షిప్త సందేశాన్ని నమోదు చేయండి.",
    "msg.contactSuccess": "సంప్రదించినందుకు ధన్యవాదాలు! ఈ ఫ్రంట్‌ఎండ్ డెమోలో మీ సందేశం నమోదు చేయబడింది.",
    "msg.servicePrefill": "నమస్కారం క్లీన్ & గ్రీన్ బృందం, నాకు {service} గురించి సమాచారం కావాలి.",
    "msg.camDenied": "కెమెరా అనుమతి నిరాకరించబడింది. దయచేసి మీ బ్రౌజర్ సెట్టింగ్‌లలో కెమెరా అనుమతిని ఇవ్వండి లేదా ఫోటో అప్‌లోడ్ ఉపయోగించండి.",
    "msg.camNotFound": "ఈ పరికరంలో కెమెరా గుర్తించబడలేదు. మీరు ఫోటో అప్‌లోడ్ ద్వారా చిత్రాన్ని ఎంచుకోవచ్చు.",
    "msg.camInUse": "మీ కెమెరాను మరొక యాప్ ఉపయోగిస్తోంది. ఆ యాప్‌ను మూసివేసి మళ్ళీ ప్రయత్నించండి.",
    "msg.camSecurity": "కెమెరా యాక్సెస్ కోసం సురక్షిత HTTPS కనెక్షన్ లేదా localhost అవసరం.",
    "msg.camGeneric": "కెమెరా ప్రివ్యూ ప్రారంభించలేకపోయాము. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా ఫోటో అప్‌లోడ్ ఉపయోగించండి.",
    "msg.camUnsupported": "మీ బ్రౌజర్ లైవ్ కెమెరాకు మద్దతు ఇవ్వదు. చిత్రాన్ని ఎంచుకోవడానికి ఫోటో అప్‌లోడ్ ఉపయోగించండి.",
    "msg.camRequesting": "కెమెరా అనుమతిని అభ్యర్థిస్తోంది...",
    "msg.camActive": "కెమెరా యాక్టివ్‌గా ఉంది. ప్రాంతాన్ని ఫ్రేమ్‌లో ఉంచి ఫోటో తీయండి పై క్లిక్ చేయండి.",
    "msg.camLoading": "కెమెరా ప్రివ్యూ ఇంకా లోడ్ అవుతోంది. దయచేసి కొద్దిసేపు ఆగి మళ్ళీ ప్రయత్నించండి.",
    "msg.camCanvasError": "కెమెరా నుండి ఫోటో తీయడం సాధ్యం కాలేదు.",
    "msg.camCaptured": "ఫోటో తీయబడింది! క్రింద పరిశీలించండి లేదా మీ శుభ్రత నివేదికను సమర్పించండి.",
    "msg.camDeleted": "ఫోటో తొలగించబడింది. కెమెరాను తెరవండి లేదా మరొక చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    "msg.camInvalidFile": "దయచేసి సరైన చిత్రం ఫైల్ (JPG, PNG, లేదా WebP) ఎంచుకోండి.",
    "msg.camLoaded": "\"{file}\" లోడ్ చేయబడింది. మీ శుభ్రత నివేదికను సమర్పించడానికి సిద్ధంగా ఉంది.",
    "msg.camReadError": "ఎంచుకున్న చిత్రాన్ని చదవడం విఫలమైంది. దయచేసి మరొక ఫైల్‌ను ప్రయత్నించండి.",
    "msg.reportNeedPhoto": "మీ నివేదికను సమర్పించే ముందు దయచేసి ఫోటో తీయండి లేదా చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    "msg.reportDefaultLocation": "నివేదించిన పరిసర ప్రాంతం",
    "msg.reportDefaultNotes": "సమాజ సమీక్ష కోసం శుభ్రత సమస్య ఫోటో సమర్పించబడింది.",
    "msg.reportSubmittedBy": "{name} ద్వారా సమర్పించబడింది • {time}",
    "msg.reportSuccess": "ధన్యవాదాలు! మీ శుభ్రత ఫోటో నివేదిక పరిశీలన కోసం సమర్పించబడింది.",
  },
};

const LANGUAGE_LABELS = {
  en: "English",
  te: "తెలుగు",
};

function getStoredLanguage() {
  const saved = localStorage.getItem(LANGUAGE_KEY);
  return saved === "te" || saved === "en" ? saved : "en";
}

let currentLanguage = getStoredLanguage();
let activeAuthMode = "login";

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  let text = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || "");
  Object.keys(vars).forEach((varKey) => {
    text = text.replaceAll(`{${varKey}}`, vars[varKey]);
  });
  return text;
}

function getStoredUser() {
  const value = sessionStorage.getItem(SESSION_KEY);
  if (!value) return null;

  try {
    const user = JSON.parse(value);
    return typeof user.name === "string" && user.name.trim() ? user : null;
  } catch {
    sessionStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function startDemoSession(name, email) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({
    name: name.trim(),
    email: email.trim(),
  }));
  window.location.href = "home.html";
}

const currentUser = getStoredUser();
const isProtectedPage = document.body.hasAttribute("data-protected");

if (isProtectedPage && !currentUser) {
  window.location.replace("index.html");
} else if (!isProtectedPage && currentUser) {
  window.location.replace("home.html");
}

const loginForm = document.querySelector("#login-form");
const signupForm = document.querySelector("#signup-form");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function setFeedback(element, message, isSuccess) {
  if (!element) return;
  delete element.dataset.feedbackKey;
  delete element.dataset.feedbackVars;
  element.textContent = message;
  element.classList.toggle("success", Boolean(isSuccess));
}

function setTranslatedFeedback(element, key, isSuccess = false, vars = {}) {
  if (!element) return;
  if (!key) {
    setFeedback(element, "", false);
    return;
  }
  element.dataset.feedbackKey = key;
  element.dataset.feedbackVars = JSON.stringify(vars);
  element.textContent = t(key, vars);
  element.classList.toggle("success", Boolean(isSuccess));
}

function refreshTranslatedFeedbacks() {
  document.querySelectorAll("[data-feedback-key]").forEach((element) => {
    const key = element.dataset.feedbackKey;
    if (!key) return;
    let vars = {};
    try {
      vars = JSON.parse(element.dataset.feedbackVars || "{}");
    } catch {
      vars = {};
    }
    element.textContent = t(key, vars);
  });
}

function syncUserDisplay() {
  if (!currentUser || !isProtectedPage) return;

  document.querySelectorAll("[data-user-name]").forEach((element) => {
    element.textContent = currentUser.name;
  });
  document.querySelectorAll("[data-user-email]").forEach((element) => {
    element.textContent = currentUser.email || t("common.demoSession");
  });
  document.querySelectorAll("[data-user-initials]").forEach((element) => {
    element.textContent = currentUser.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  });
}

function syncAuthHeading() {
  const title = document.querySelector("#auth-title");
  const subtitle = document.querySelector("#auth-subtitle");
  const isSignup = activeAuthMode === "signup";
  if (title) title.textContent = t(isSignup ? "auth.signupTitle" : "auth.loginTitle");
  if (subtitle) subtitle.textContent = t(isSignup ? "auth.signupSubtitle" : "auth.loginSubtitle");
}

function syncSubmittedReportTranslations() {
  document.querySelectorAll(".submitted-report-item").forEach((item) => {
    const titleEl = item.querySelector("[data-report-default-title]");
    if (titleEl) titleEl.textContent = t("msg.reportDefaultLocation");

    const descEl = item.querySelector("[data-report-default-notes]");
    if (descEl) descEl.textContent = t("msg.reportDefaultNotes");

    const metaEl = item.querySelector("[data-report-time]");
    if (metaEl) {
      const reporter = metaEl.dataset.reportAuthor || t("common.communityMember");
      const timeText = metaEl.dataset.reportTime || "";
      metaEl.textContent = t("msg.reportSubmittedBy", { name: reporter, time: timeText });
    }
  });
}

function applyLanguage(lang) {
  currentLanguage = lang === "te" ? "te" : "en";
  localStorage.setItem(LANGUAGE_KEY, currentLanguage);
  document.documentElement.lang = currentLanguage;
  document.title = t(isProtectedPage ? "title.home" : "title.auth");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key) element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (key) element.innerHTML = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (key) element.setAttribute("placeholder", t(key));
  });

  document.querySelectorAll("[data-password-toggle]").forEach((button) => {
    const input = document.getElementById(button.dataset.passwordToggle);
    const isShown = input && input.type === "text";
    button.setAttribute("aria-label", t(isShown ? "auth.hidePassword" : "auth.showPassword"));
  });

  if (menuToggle) {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", t(isOpen ? "nav.closeMenu" : "nav.openMenu"));
  }

  document.querySelectorAll("[data-lang-current]").forEach((label) => {
    label.textContent = LANGUAGE_LABELS[currentLanguage];
  });

  document.querySelectorAll("[data-lang-toggle]").forEach((toggle) => {
    toggle.setAttribute("aria-label", t("lang.label"));
  });

  document.querySelectorAll("[data-lang-option]").forEach((option) => {
    const isSelected = option.dataset.langOption === currentLanguage;
    option.classList.toggle("is-active", isSelected);
    option.setAttribute("aria-selected", String(isSelected));
  });

  syncAuthHeading();
  syncUserDisplay();
  refreshTranslatedFeedbacks();
  syncSubmittedReportTranslations();
}

// Language switcher dropdown interactions
document.querySelectorAll("[data-lang-switcher]").forEach((switcher) => {
  const toggle = switcher.querySelector("[data-lang-toggle]");
  const menu = switcher.querySelector(".lang-menu");
  if (!toggle || !menu) return;

  function closeLangMenu() {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu.hidden = isOpen;
  });

  menu.querySelectorAll("[data-lang-option]").forEach((option) => {
    option.addEventListener("click", () => {
      applyLanguage(option.dataset.langOption);
      closeLangMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!switcher.contains(event.target)) closeLangMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLangMenu();
  });
});

function setAuthMode(mode) {
  if (!loginForm || !signupForm) return;

  activeAuthMode = mode === "signup" ? "signup" : "login";
  const isSignup = activeAuthMode === "signup";
  loginForm.hidden = isSignup;
  signupForm.hidden = !isSignup;

  syncAuthHeading();
  setTranslatedFeedback(document.querySelector("#login-feedback"), "");
  setTranslatedFeedback(document.querySelector("#signup-feedback"), "");
}

document.querySelectorAll("[data-auth-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.authAction;
    if (action === "forgot") {
      setTranslatedFeedback(document.querySelector("#login-feedback"), "msg.forgotDemo");
      return;
    }
    setAuthMode(action);
  });
});

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    if (!input) return;
    const showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.setAttribute("aria-label", t(showPassword ? "auth.hidePassword" : "auth.showPassword"));
    button.setAttribute("aria-pressed", String(showPassword));
  });
});

const rememberedInput = document.querySelector("#login-identity");
if (rememberedInput) {
  const rememberedUser = localStorage.getItem(REMEMBER_KEY);
  if (rememberedUser) {
    rememberedInput.value = rememberedUser;
    const rememberCheckbox = document.querySelector("#remember-me");
    if (rememberCheckbox) rememberCheckbox.checked = true;
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const identity = document.querySelector("#login-identity");
    const password = document.querySelector("#login-password");
    const feedback = document.querySelector("#login-feedback");

    if (!identity.value.trim()) {
      setTranslatedFeedback(feedback, "msg.loginNeedIdentity");
      identity.focus();
      return;
    }
    if (password.value.length < 6) {
      setTranslatedFeedback(feedback, "msg.loginShortPass");
      password.focus();
      return;
    }

    const rememberCheckbox = document.querySelector("#remember-me");
    if (rememberCheckbox.checked) {
      localStorage.setItem(REMEMBER_KEY, identity.value.trim());
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }
    const fallbackName = identity.value.includes("@")
      ? identity.value.split("@")[0]
      : identity.value;
    const name = fallbackName.replace(/[._-]+/g, " ").trim();
    startDemoSession(name || t("common.communityMember"), identity.value);
  });
}

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#signup-name");
    const email = document.querySelector("#signup-email");
    const password = document.querySelector("#signup-password");
    const feedback = document.querySelector("#signup-feedback");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.value.trim().length < 2) {
      setTranslatedFeedback(feedback, "msg.signupShortName");
      name.focus();
      return;
    }
    if (!emailPattern.test(email.value.trim())) {
      setTranslatedFeedback(feedback, "msg.invalidEmail");
      email.focus();
      return;
    }
    if (password.value.length < 6) {
      setTranslatedFeedback(feedback, "msg.signupShortPass");
      password.focus();
      return;
    }

    startDemoSession(name.value, email.value);
  });
}

document.querySelectorAll("[data-logout]").forEach((button) => {
  button.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace("index.html");
  });
});

const profileToggle = document.querySelector("[data-profile-toggle]");
const profileMenu = document.querySelector("#profile-menu");
if (profileToggle && profileMenu) {
  function closeProfileMenu() {
    profileMenu.hidden = true;
    profileToggle.setAttribute("aria-expanded", "false");
  }

  profileToggle.addEventListener("click", () => {
    const isOpen = profileToggle.getAttribute("aria-expanded") === "true";
    profileToggle.setAttribute("aria-expanded", String(!isOpen));
    profileMenu.hidden = isOpen;
  });

  document.addEventListener("click", (event) => {
    if (!profileToggle.parentElement.contains(event.target)) closeProfileMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProfileMenu();
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", t(isOpen ? "nav.openMenu" : "nav.closeMenu"));
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", t("nav.openMenu"));
      mainNav.classList.remove("is-open");
    });
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#contact-name");
    const email = document.querySelector("#contact-email");
    const message = document.querySelector("#contact-message");
    const feedback = document.querySelector("#contact-feedback");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.value.trim()) {
      setTranslatedFeedback(feedback, "msg.contactNeedName");
      name.focus();
      return;
    }
    if (!emailPattern.test(email.value.trim())) {
      setTranslatedFeedback(feedback, "msg.invalidEmail");
      email.focus();
      return;
    }
    if (message.value.trim().length < 5) {
      setTranslatedFeedback(feedback, "msg.contactNeedMessage");
      message.focus();
      return;
    }

    setTranslatedFeedback(feedback, "msg.contactSuccess", true);
    contactForm.reset();
  });
}

document.querySelectorAll("[data-service-request]").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceKey = link.dataset.serviceRequest;
    const messageInput = document.querySelector("#contact-message");
    if (messageInput && serviceKey) {
      messageInput.value = t("msg.servicePrefill", { service: t(serviceKey) || serviceKey });
    }
  });
});

// Camera & Photo Capture Feature for Cleanliness Reports
const openCameraBtn = document.querySelector("#open-camera-btn");
const capturePhotoBtn = document.querySelector("#capture-photo-btn");
const retakePhotoBtn = document.querySelector("#retake-photo-btn");
const deletePhotoBtn = document.querySelector("#delete-photo-btn");
const uploadPhotoBtn = document.querySelector("#upload-photo-btn");
const uploadPhotoInput = document.querySelector("#upload-photo-input");
const cameraPreview = document.querySelector("#camera-preview");
const cameraCanvas = document.querySelector("#camera-canvas");
const capturedPhoto = document.querySelector("#captured-photo");
const cameraPlaceholder = document.querySelector("#camera-placeholder");
const cameraLiveBadge = document.querySelector("#camera-live-badge");
const cameraStatus = document.querySelector("#camera-status");
const photoReportForm = document.querySelector("#photo-report-form");
const reportFeedback = document.querySelector("#report-feedback");
const submittedReportsBox = document.querySelector("#submitted-reports");
const submittedReportsList = document.querySelector("#submitted-reports-list");

if (openCameraBtn && cameraPreview && cameraCanvas && capturedPhoto) {
  let activeStream = null;
  let capturedPhotoDataUrl = "";

  function stopCameraStream() {
    if (activeStream) {
      activeStream.getTracks().forEach((track) => track.stop());
      activeStream = null;
    }
    cameraPreview.srcObject = null;
  }

  function updateCameraUI(mode) {
    const isIdle = mode === "idle";
    const isLive = mode === "live";
    const isPreview = mode === "preview";

    if (cameraPlaceholder) cameraPlaceholder.hidden = !isIdle;
    cameraPreview.hidden = !isLive;
    if (cameraLiveBadge) cameraLiveBadge.hidden = !isLive;
    capturedPhoto.hidden = !isPreview;

    openCameraBtn.hidden = !isIdle;
    if (capturePhotoBtn) capturePhotoBtn.hidden = !isLive;
    if (retakePhotoBtn) retakePhotoBtn.hidden = !isPreview;
    if (deletePhotoBtn) deletePhotoBtn.hidden = !isPreview;
  }

  function getCameraErrorKey(error) {
    if (!error) return "msg.camGeneric";
    switch (error.name) {
      case "NotAllowedError":
      case "PermissionDeniedError":
        return "msg.camDenied";
      case "NotFoundError":
      case "DevicesNotFoundError":
        return "msg.camNotFound";
      case "NotReadableError":
      case "TrackStartError":
        return "msg.camInUse";
      case "SecurityError":
        return "msg.camSecurity";
      default:
        return "msg.camGeneric";
    }
  }

  async function openCamera() {
    setTranslatedFeedback(cameraStatus, "");
    setTranslatedFeedback(reportFeedback, "");

    if (!window.isSecureContext && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
      setTranslatedFeedback(cameraStatus, "msg.camSecurity");
      return;
    }

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      setTranslatedFeedback(cameraStatus, "msg.camUnsupported");
      return;
    }

    stopCameraStream();
    openCameraBtn.disabled = true;
    setTranslatedFeedback(cameraStatus, "msg.camRequesting", true);

    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
      } catch (constraintError) {
        if (constraintError && constraintError.name === "OverconstrainedError") {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } else {
          throw constraintError;
        }
      }

      activeStream = stream;
      cameraPreview.srcObject = stream;
      await cameraPreview.play();

      capturedPhotoDataUrl = "";
      capturedPhoto.removeAttribute("src");
      updateCameraUI("live");
      setTranslatedFeedback(cameraStatus, "msg.camActive", true);
    } catch (error) {
      stopCameraStream();
      updateCameraUI(capturedPhotoDataUrl ? "preview" : "idle");
      setTranslatedFeedback(cameraStatus, getCameraErrorKey(error));
    } finally {
      openCameraBtn.disabled = false;
    }
  }

  function capturePhoto() {
    if (!activeStream || !cameraPreview.videoWidth || !cameraPreview.videoHeight) {
      setTranslatedFeedback(cameraStatus, "msg.camLoading");
      return;
    }

    cameraCanvas.width = cameraPreview.videoWidth;
    cameraCanvas.height = cameraPreview.videoHeight;
    const context = cameraCanvas.getContext("2d");
    if (!context) {
      setTranslatedFeedback(cameraStatus, "msg.camCanvasError");
      return;
    }

    context.drawImage(cameraPreview, 0, 0, cameraCanvas.width, cameraCanvas.height);
    capturedPhotoDataUrl = cameraCanvas.toDataURL("image/jpeg", 0.9);
    capturedPhoto.src = capturedPhotoDataUrl;

    stopCameraStream();
    updateCameraUI("preview");
    setTranslatedFeedback(cameraStatus, "msg.camCaptured", true);
    setTranslatedFeedback(reportFeedback, "");
  }

  function deletePhoto() {
    stopCameraStream();
    capturedPhotoDataUrl = "";
    capturedPhoto.removeAttribute("src");
    if (uploadPhotoInput) uploadPhotoInput.value = "";
    updateCameraUI("idle");
    setTranslatedFeedback(cameraStatus, "msg.camDeleted", true);
    setTranslatedFeedback(reportFeedback, "");
  }

  openCameraBtn.addEventListener("click", openCamera);

  if (capturePhotoBtn) {
    capturePhotoBtn.addEventListener("click", capturePhoto);
  }

  if (retakePhotoBtn) {
    retakePhotoBtn.addEventListener("click", () => {
      capturedPhotoDataUrl = "";
      capturedPhoto.removeAttribute("src");
      openCamera();
    });
  }

  if (deletePhotoBtn) {
    deletePhotoBtn.addEventListener("click", deletePhoto);
  }

  if (uploadPhotoBtn && uploadPhotoInput) {
    uploadPhotoBtn.addEventListener("click", () => {
      uploadPhotoInput.click();
    });

    uploadPhotoInput.addEventListener("change", () => {
      const file = uploadPhotoInput.files && uploadPhotoInput.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        setTranslatedFeedback(cameraStatus, "msg.camInvalidFile");
        uploadPhotoInput.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== "string") return;
        stopCameraStream();
        capturedPhotoDataUrl = reader.result;
        capturedPhoto.src = capturedPhotoDataUrl;
        updateCameraUI("preview");
        setTranslatedFeedback(cameraStatus, "msg.camLoaded", true, { file: file.name });
        setTranslatedFeedback(reportFeedback, "");
      };
      reader.onerror = () => {
        setTranslatedFeedback(cameraStatus, "msg.camReadError");
      };
      reader.readAsDataURL(file);
      uploadPhotoInput.value = "";
    });
  }

  if (photoReportForm) {
    photoReportForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!capturedPhotoDataUrl) {
        setTranslatedFeedback(reportFeedback, "msg.reportNeedPhoto");
        openCameraBtn.focus();
        return;
      }

      const locationInput = document.querySelector("#report-location");
      const notesInput = document.querySelector("#report-notes");
      const hasCustomLocation = Boolean(locationInput && locationInput.value.trim());
      const hasCustomNotes = Boolean(notesInput && notesInput.value.trim());
      const locationText = hasCustomLocation ? locationInput.value.trim() : t("msg.reportDefaultLocation");
      const notesText = hasCustomNotes ? notesInput.value.trim() : t("msg.reportDefaultNotes");

      if (submittedReportsBox && submittedReportsList) {
        const item = document.createElement("article");
        item.className = "submitted-report-item";

        const thumb = document.createElement("img");
        thumb.src = capturedPhotoDataUrl;
        thumb.alt = locationText;

        const meta = document.createElement("div");
        meta.className = "submitted-report-meta";

        const title = document.createElement("strong");
        title.textContent = locationText;
        if (!hasCustomLocation) title.setAttribute("data-report-default-title", "true");

        const desc = document.createElement("p");
        desc.textContent = notesText;
        if (!hasCustomNotes) desc.setAttribute("data-report-default-notes", "true");

        const time = document.createElement("small");
        const reporter = currentUser ? currentUser.name : t("common.communityMember");
        const formattedTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        time.dataset.reportAuthor = reporter;
        time.dataset.reportTime = formattedTime;
        time.textContent = t("msg.reportSubmittedBy", { name: reporter, time: formattedTime });

        meta.append(title, desc, time);
        item.append(thumb, meta);
        submittedReportsList.prepend(item);
        submittedReportsBox.hidden = false;
      }

      setTranslatedFeedback(reportFeedback, "msg.reportSuccess", true);
      photoReportForm.reset();
      stopCameraStream();
      capturedPhotoDataUrl = "";
      capturedPhoto.removeAttribute("src");
      updateCameraUI("idle");
      setTranslatedFeedback(cameraStatus, "");
    });
  }

  window.addEventListener("pagehide", stopCameraStream);
}

// Apply stored or default (English) language on initial load
applyLanguage(currentLanguage);

const revealElements = document.querySelectorAll(
  ".about-copy, .about-card, .section-heading, .service-card, .green-copy, .habit-item, .feature-card, .camera-panel, .report-form-card, .contact-copy, .contact-form",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
