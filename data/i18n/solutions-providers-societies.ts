import type { Locale, LocalizedList, LocalizedText } from "@/data/i18n/types";
import type { SolutionCapability, SocietyWorkspaceView } from "@/data/solutions";
import {
  mapCapabilities,
  type LocalizedCapability,
} from "@/data/i18n/solutions-residents-businesses";

const SERVICE_PARTNER_ITEMS: LocalizedCapability[] = [
  {
    id: "srv-01",
    number: "01",
    group: { en: "Profile & KYC", hi: "प्रोफ़ाइल और KYC", hinglish: "Profile & KYC" },
    title: { en: "Provider Registration", hi: "प्रोवाइडर पंजीकरण", hinglish: "Provider Registration" },
    problem: {
      en: "Skilled local technicians often lack a structured digital channel to receive direct bookings.",
      hi: "कुशल स्थानीय तकनीशियनों के पास सीधी बुकिंग पाने का कोई व्यवस्थित डिजिटल माध्यम नहीं होता।",
      hinglish: "Skilled local technicians ke paas direct bookings lene ka koi structured digital channel nahi hota.",
    },
    solution: {
      en: "Dedicated Service Partner onboarding pathway inside the unified SmartGali app.",
      hi: "एकीकृत SmartGali ऐप के अंदर समर्पित सर्विस पार्टनर पंजीकरण मार्ग।",
      hinglish: "Unified SmartGali app ke andar dedicated Service Partner onboarding pathway.",
    },
    howItWorks: {
      en: "Sign up as a service provider and select your primary trade category.",
      hi: "सर्विस प्रोवाइडर के रूप में साइन अप करें और अपनी मुख्य कार्य श्रेणी चुनें।",
      hinglish: "Service provider ke roop mein sign up karein aur apni primary trade category chunein.",
    },
    benefit: {
      en: "Direct access to nearby residents and apartment societies.",
      hi: "नज़दीकी निवासियों और अपार्टमेंट सोसाइटियों तक सीधी पहुँच।",
      hinglish: "Nearby residents aur apartment societies tak direct access.",
    },
  },
  {
    id: "srv-02",
    number: "02",
    group: { en: "Profile & KYC", hi: "प्रोफ़ाइल और KYC", hinglish: "Profile & KYC" },
    title: { en: "Individual and Agency Profiles", hi: "व्यक्तिगत और एजेंसी प्रोफ़ाइल", hinglish: "Individual & Agency Profiles" },
    problem: {
      en: "Independent tradespeople and multi-technician agencies have different operational profiles.",
      hi: "स्वतंत्र कारीगरों और मल्टी-टेक्निशियन एजेंसियों की संचालन आवश्यकताएँ अलग होती हैं।",
      hinglish: "Independent technicians aur multi-technician agencies ki operational profiles alag hoti hain.",
    },
    solution: {
      en: "Flexible provider profiles supporting both solo professionals and service agencies.",
      hi: "एकल पेशेवरों और सर्विस एजेंसियों दोनों का समर्थन करने वाली लचीली प्रोफ़ाइल।",
      hinglish: "Solo professionals aur service agencies dono ko support karne wali flexible provider profiles.",
    },
    howItWorks: {
      en: "Choose individual or agency mode during setup to reflect your team capacity and brand.",
      hi: "अपनी टीम क्षमता और ब्रांड के अनुसार सेटअप के दौरान व्यक्तिगत या एजेंसी मोड चुनें।",
      hinglish: "Setup ke dauran apni team capacity aur brand ke hisaab se individual ya agency mode chunein.",
    },
    benefit: {
      en: "Fits solo specialists as well as local maintenance contractors.",
      hi: "स्वतंत्र विशेषज्ञों और स्थानीय रखरखाव ठेकेदारों दोनों के लिए उपयुक्त।",
      hinglish: "Solo specialists aur local maintenance contractors dono ke liye perfect fit.",
    },
  },
  {
    id: "srv-03",
    number: "03",
    group: { en: "Profile & KYC", hi: "प्रोफ़ाइल और KYC", hinglish: "Profile & KYC" },
    title: { en: "Five-Step Provider Onboarding", hi: "5-चरणीय प्रोवाइडर ऑनबोर्डिंग", hinglish: "Five-Step Provider Onboarding" },
    problem: {
      en: "Incomplete profiles delay verification and reduce resident confidence.",
      hi: "अधूरी प्रोफ़ाइल सत्यापन में देरी करती हैं और निवासियों का भरोसा घटाती हैं।",
      hinglish: "Incomplete profiles verification delay karti hain aur resident confidence kam karti hain.",
    },
    solution: {
      en: "Structured 5-step onboarding covering profile, trade category, coverage, portfolio/KYC, and review.",
      hi: "प्रोफ़ाइल, कार्य श्रेणी, कवरेज, पोर्टफ़ोलियो/KYC और समीक्षा को समेटने वाली 5-चरणीय ऑनबोर्डिंग।",
      hinglish: "Profile, trade category, coverage, portfolio/KYC aur review cover karne wali structured 5-step onboarding.",
    },
    howItWorks: {
      en: "Complete each step cleanly with real-time validation and progress tracking.",
      hi: "रीयल-टाइम सत्यापन और प्रगति ट्रैकिंग के साथ हर चरण को साफ़-सुथरे ढंग से पूरा करें।",
      hinglish: "Real-time validation aur progress tracking ke saath har step cleanly complete karein.",
    },
    benefit: {
      en: "Predictable path from registration to live neighbourhood bookings.",
      hi: "पंजीकरण से लेकर लाइव स्थानीय बुकिंग तक स्पष्ट मार्ग।",
      hinglish: "Registration se lekar live mohalla bookings tak predictable raasta.",
    },
  },
  {
    id: "srv-04",
    number: "04",
    group: { en: "Profile & KYC", hi: "प्रोफ़ाइल और KYC", hinglish: "Profile & KYC" },
    title: { en: "Identity and Business Documents", hi: "पहचान और व्यावसायिक दस्तावेज़", hinglish: "Identity & Business Documents" },
    problem: {
      en: "Residents hesitate to book unverified technicians for in-home work.",
      hi: "निवासी घर के अंदर काम के लिए असत्यापित तकनीशियनों को बुलाने में हिचकते हैं।",
      hinglish: "Residents ghar ke andar kaam ke liye unverified technicians book karne mein hichak-te hain.",
    },
    solution: {
      en: "Confidential document vault capturing trade certificates, licenses, and identity records.",
      hi: "ट्रेड प्रमाणपत्र, लाइसेंस और पहचान रिकॉर्ड सुरक्षित रखने वाला गोपनीय दस्तावेज़ वॉल्ट।",
      hinglish: "Trade certificates, licenses aur identity records store karne wala confidential document vault.",
    },
    howItWorks: {
      en: "Upload identity and trade qualification documents strictly behind protected access controls.",
      hi: "पहचान और योग्यता दस्तावेज़ सुरक्षित एक्सेस नियंत्रण के भीतर अपलोड करें।",
      hinglish: "Identity aur trade qualification documents strictly protected access controls ke peeche upload karein.",
    },
    benefit: {
      en: "Builds verifiable trust while keeping personal documents private from public listings.",
      hi: "सार्वजनिक लिस्टिंग से निजी दस्तावेज़ों को गुप्त रखते हुए सत्यापित भरोसा बनाता है।",
      hinglish: "Public listings se personal documents private rakhte hue verifiable trust banata hai.",
    },
  },
  {
    id: "srv-05",
    number: "05",
    group: { en: "Profile & KYC", hi: "प्रोफ़ाइल और KYC", hinglish: "Profile & KYC" },
    title: { en: "Two-Layer KYC", hi: "दो-स्तरीय KYC", hinglish: "Two-Layer KYC" },
    problem: {
      en: "Self-declared claims without verification expose residents and societies to risk.",
      hi: "बिना जांच के स्व-घोषित दावे निवासियों और सोसाइटियों के लिए जोखिम बढ़ाते हैं।",
      hinglish: "Verification ke bina self-declared claims residents aur societies ke liye risk badhate hain.",
    },
    solution: {
      en: "Two-layer KYC workflow checking personal identity and trade/business credentials.",
      hi: "व्यक्तिगत पहचान और कार्य/व्यावसायिक प्रमाणों की जांच करने वाला दो-स्तरीय KYC प्रवाह।",
      hinglish: "Personal identity aur trade/business credentials check karne wala two-layer KYC workflow.",
    },
    howItWorks: {
      en: "Admin reviewers validate documents with clear status states (Under Review, Verified, Action Required).",
      hi: "एडमिन समीक्षक स्पष्ट स्थिति (समीक्षाधीन, सत्यापित, कार्रवाई आवश्यक) के साथ दस्तावेज़ जांचते हैं।",
      hinglish: "Admin reviewers clear status states (Under Review, Verified, Action Required) ke saath documents validate karte hain.",
    },
    benefit: {
      en: "Verified badge credibility across public search and RWA society approvals.",
      hi: "सार्वजनिक खोज और RWA सोसाइटी स्वीकृति दोनों में सत्यापित बैज विश्वसनीयता।",
      hinglish: "Public search aur RWA society approvals mein verified badge credibility.",
    },
  },
  {
    id: "srv-06",
    number: "06",
    group: { en: "Profile & KYC", hi: "प्रोफ़ाइल और KYC", hinglish: "Profile & KYC" },
    title: { en: "Location and Service Radius", hi: "लोकेशन और सेवा दायरा", hinglish: "Location & Service Radius" },
    problem: {
      en: "Cross-city bookings waste fuel and cause late arrivals.",
      hi: "पूरे शहर के पार की बुकिंग ईंधन बर्बाद करती हैं और देरी का कारण बनती हैं।",
      hinglish: "Doosre kone se aayi bookings fuel waste karti hain aur late arrivals ka kaaran banti hain.",
    },
    solution: {
      en: "Granular service coverage configuration across cities, localities, pincodes, and radial km.",
      hi: "शहर, मोहल्लों, पिनकोड और किमी दूरी के अनुसार सूक्ष्म सेवा कवरेज सेटअप।",
      hinglish: "Cities, localities, pincodes aur radial km ke hisaab se granular service coverage configuration.",
    },
    howItWorks: {
      en: "Pin your operational coverage zones separately from private home coordinates.",
      hi: "अपने निजी घर के पते से अलग अपने कार्य क्षेत्र के पिन निर्धारित करें।",
      hinglish: "Private home coordinates se alag apne operational coverage zones pin karein.",
    },
    benefit: {
      en: "Receive bookings strictly within your practical service radius.",
      hi: "केवल अपने व्यावहारिक सेवा दायरे के भीतर ही बुकिंग पाएँ।",
      hinglish: "Sirf apne practical service radius ke andar hi bookings receive karein.",
    },
  },
  {
    id: "srv-07",
    number: "07",
    group: { en: "Catalog & Scheduling", hi: "कैटलॉग और शेड्यूलिंग", hinglish: "Catalog & Scheduling" },
    title: { en: "Service Creation", hi: "सेवा निर्माण", hinglish: "Service Creation" },
    problem: {
      en: "Word-of-mouth referrals fail to explain service scope, inclusions, or exclusions.",
      hi: "मौखिक सिफारिशें सेवा के दायरे, शामिल कार्यों या शर्तों को स्पष्ट नहीं करतीं।",
      hinglish: "Word-of-mouth referrals service scope, inclusions ya exclusions clear nahi karte.",
    },
    solution: {
      en: "Structured service listings detailing trade scope, highlights, safe terms, and pricing.",
      hi: "कार्य दायरा, मुख्य विशेषताएँ, सुरक्षा शर्तें और मूल्य दिखाने वाली सुव्यवस्थित सेवा लिस्टिंग।",
      hinglish: "Trade scope, highlights, safe terms aur pricing batane wali structured service listings.",
    },
    howItWorks: {
      en: "Publish service cards under admin-moderated categories with transparent terms.",
      hi: "एडमिन-मॉडरेटेड श्रेणियों के तहत पारदर्शी शर्तों के साथ सर्विस कार्ड प्रकाशित करें।",
      hinglish: "Transparent terms ke saath admin-moderated categories mein service cards publish karein.",
    },
    benefit: {
      en: "Fewer scope disputes and faster resident booking decisions.",
      hi: "कार्य को लेकर कम विवाद और तेज़ बुकिंग निर्णय।",
      hinglish: "Kam scope disputes aur fast resident booking decisions.",
    },
  },
  {
    id: "srv-08",
    number: "08",
    group: { en: "Catalog & Scheduling", hi: "कैटलॉग और शेड्यूलिंग", hinglish: "Catalog & Scheduling" },
    title: { en: "Packages and Add-ons", hi: "पैकेज और ऐड-ऑन", hinglish: "Packages & Add-ons" },
    problem: {
      en: "Single flat rates cannot represent split AC vs window AC or multi-point repairs.",
      hi: "एकल दरें स्प्लिट AC बनाम विंडो AC या कई बिंदुओं की मरम्मत को सही नहीं दर्शा पातीं।",
      hinglish: "Single flat rate split AC vs window AC ya multi-point repair ko represent nahi kar paata.",
    },
    solution: {
      en: "Multi-tier service packages paired with optional add-on items.",
      hi: "वैकल्पिक ऐड-ऑन कार्यों के साथ बहु-स्तरीय सेवा पैकेज।",
      hinglish: "Optional add-on items ke saath multi-tier service packages.",
    },
    howItWorks: {
      en: "Configure base packages and optional add-ons that residents combine at checkout.",
      hi: "बेस पैकेज और वैकल्पिक ऐड-ऑन सेट करें जिन्हें निवासी बुकिंग में जोड़ सकते हैं।",
      hinglish: "Base packages aur optional add-ons configure karein jinhein residents checkout par combine kar sakein.",
    },
    benefit: {
      en: "Higher booking clarity and transparent upsell opportunities.",
      hi: "स्पष्ट बुकिंग विवरण और पारदर्शी अतिरिक्त सेवा विकल्प।",
      hinglish: "Zyada booking clarity aur transparent add-on opportunities.",
    },
  },
  {
    id: "srv-09",
    number: "09",
    group: { en: "Catalog & Scheduling", hi: "कैटलॉग और शेड्यूलिंग", hinglish: "Catalog & Scheduling" },
    title: { en: "Portfolio Management", hi: "पोर्टफ़ोलियो प्रबंधन", hinglish: "Portfolio Management" },
    problem: {
      en: "Skilled work quality is hard to prove using text descriptions alone.",
      hi: "केवल शब्दों में लिखकर कार्य की गुणवत्ता साबित करना कठिन होता है।",
      hinglish: "Sirf text descriptions se skilled kaam ki quality prove karna mushkil hota hai.",
    },
    solution: {
      en: "Service portfolio photo galleries linked directly to active listings.",
      hi: "सक्रिय लिस्टिंग से सीधे जुड़ी कार्य-पोर्टफ़ोलियो फ़ोटो गैलरी।",
      hinglish: "Active listings se seedhe judi service portfolio photo galleries.",
    },
    howItWorks: {
      en: "Upload work-sample photos showing completed installations, repairs, or cleanings.",
      hi: "पूर्ण इंस्टॉलेशन, मरम्मत या सफ़ाई कार्य के नमूना फ़ोटो अपलोड करें।",
      hinglish: "Completed installations, repairs ya cleanings ke work-sample photos upload karein.",
    },
    benefit: {
      en: "Visual proof of craftsmanship helps partners stand out locally.",
      hi: "कारीगरी का दृश्य प्रमाण स्थानीय स्तर पर अलग पहचान दिलाता है।",
      hinglish: "Kaam ka visual proof partners ko locally stand out karne mein madad karta hai.",
    },
  },
  {
    id: "srv-10",
    number: "10",
    group: { en: "Catalog & Scheduling", hi: "कैटलॉग और शेड्यूलिंग", hinglish: "Catalog & Scheduling" },
    title: { en: "Working Hours and Availability", hi: "कार्य घंटे और उपलब्धता", hinglish: "Working Hours & Availability" },
    problem: {
      en: "Unplanned inquiries arrive outside working hours or on off-days.",
      hi: "काम के घंटों के बाहर या छुट्टी के दिन अनियोजित पूछताछ आती रहती हैं।",
      hinglish: "Working hours ke bahar ya off-days par unplanned inquiries aati rehti hain.",
    },
    solution: {
      en: "7-day weekly schedule configuration with active days and holiday exceptions.",
      hi: "सक्रिय दिनों और अवकाश अपवादों के साथ 7-दिवसीय साप्ताहिक शेड्यूल सेटअप।",
      hinglish: "Active days aur holiday exceptions ke saath 7-day weekly schedule configuration.",
    },
    howItWorks: {
      en: "Define daily start and end times plus blocked dates for leave or peak days.",
      hi: "दैनिक शुरुआत-समाप्ति समय और छुट्टी की ब्लॉक तारीखें तय करें।",
      hinglish: "Daily start/end times aur leave ya busy dates ke liye blocked dates set karein.",
    },
    benefit: {
      en: "Bookings only arrive when your team is actually available.",
      hi: "बुकिंग केवल तभी आएँ जब आपकी टीम वास्तव में उपलब्ध हो।",
      hinglish: "Bookings sirf tabhi aayein jab aapki team actually available ho.",
    },
  },
  {
    id: "srv-11",
    number: "11",
    group: { en: "Catalog & Scheduling", hi: "कैटलॉग और शेड्यूलिंग", hinglish: "Catalog & Scheduling" },
    title: { en: "Lunch Break and Slot Configuration", hi: "लंच ब्रेक और स्लॉट सेटअप", hinglish: "Lunch Break & Slot Configuration" },
    problem: {
      en: "Back-to-back bookings leave zero travel or meal buffer between jobs.",
      hi: "लगातार बुकिंग से दो कामों के बीच यात्रा या भोजन का समय नहीं बचता।",
      hinglish: "Back-to-back bookings se jobs ke beech travel ya lunch break ka time nahi bachta.",
    },
    solution: {
      en: "Configurable slot durations, inter-job buffer intervals, and dedicated lunch break blocks.",
      hi: "अनुकूलन योग्य स्लॉट अवधि, कार्य-मध्य बफ़र अंतराल और समर्पित लंच ब्रेक ब्लॉक।",
      hinglish: "Configurable slot durations, inter-job buffer intervals aur dedicated lunch break blocks.",
    },
    howItWorks: {
      en: "Set slot length, buffer minutes, and daily lunch break windows; available slots compute automatically.",
      hi: "स्लॉट अवधि, बफ़र मिनट और लंच ब्रेक तय करें; उपलब्ध स्लॉट स्वतः गणना होते हैं।",
      hinglish: "Slot length, buffer minutes aur daily lunch break set karein; available slots auto-compute hote hain.",
    },
    benefit: {
      en: "Punctual arrivals and sustainable daily workloads.",
      hi: "समय पर आगमन और संतुलित दैनिक कार्यभार।",
      hinglish: "Time par arrivals aur balanced daily workload.",
    },
  },
  {
    id: "srv-12",
    number: "12",
    group: { en: "Catalog & Scheduling", hi: "कैटलॉग और शेड्यूलिंग", hinglish: "Catalog & Scheduling" },
    title: { en: "Daily Booking Capacity", hi: "दैनिक बुकिंग क्षमता", hinglish: "Daily Booking Capacity" },
    problem: {
      en: "Double-booked time slots damage reliability and customer ratings.",
      hi: "एक ही समय पर दो बुकिंग आने से विश्वसनीयता और समीक्षा प्रभावित होती है।",
      hinglish: "Double-booked time slots reliability aur customer reviews kharab karte hain.",
    },
    solution: {
      en: "Concurrent booking limits and daily booking capacity controls backed by row-level locking.",
      hi: "रो-लेवल लॉकिंग पर आधारित समवर्ती बुकिंग सीमा और दैनिक क्षमता नियंत्रण।",
      hinglish: "Row-level locking par based concurrent booking limits aur daily booking capacity controls.",
    },
    howItWorks: {
      en: "Define maximum simultaneous or daily bookings; slots close automatically once capacity fills.",
      hi: "अधिकतम समवर्ती या दैनिक बुकिंग तय करें; सीमा भरते ही स्लॉट स्वतः बंद हो जाते हैं।",
      hinglish: "Maximum simultaneous ya daily bookings set karein; capacity fill hote hi slots auto-close hote hain.",
    },
    benefit: {
      en: "Zero double-booking conflicts even during peak weekend demand.",
      hi: "सप्ताहांत की भारी माँग के दौरान भी शून्य डबल-बुकिंग टकराव।",
      hinglish: "Peak weekend demand mein bhi zero double-booking conflicts.",
    },
  },
  {
    id: "srv-13",
    number: "13",
    group: { en: "Fulfillment & Payouts", hi: "पूर्ति और पेआउट", hinglish: "Fulfillment & Payouts" },
    title: { en: "Booking Requests", hi: "बुकिंग अनुरोध", hinglish: "Booking Requests" },
    problem: {
      en: "Missed phone calls while on a job mean lost business.",
      hi: "काम के दौरान फ़ोन न उठा पाने से ग्राहक छूट जाते हैं।",
      hinglish: "Kaam par busy rehte waqt missed calls ka matlab lost business hota hai.",
    },
    solution: {
      en: "Real-time Socket.IO and push notifications for incoming booking requests.",
      hi: "आने वाले बुकिंग अनुरोधों के लिए रीयल-टाइम Socket.IO और पुश सूचनाएँ।",
      hinglish: "Incoming booking requests ke liye real-time Socket.IO aur push notifications.",
    },
    howItWorks: {
      en: "Review requested package, time slot, address, and price snapshot, then accept or decline.",
      hi: "अनुरोधित पैकेज, समय स्लॉट, पता और मूल्य विवरण देखकर स्वीकार या अस्वीकार करें।",
      hinglish: "Package, time slot, address aur price snapshot check karke accept ya decline karein.",
    },
    benefit: {
      en: "Never lose a customer request while working on site.",
      hi: "साइट पर काम करते समय भी कोई ग्राहक अनुरोध न खोएँ।",
      hinglish: "Site par kaam karte waqt bhi koi customer request miss na karein.",
    },
  },
  {
    id: "srv-14",
    number: "14",
    group: { en: "Fulfillment & Payouts", hi: "पूर्ति और पेआउट", hinglish: "Fulfillment & Payouts" },
    title: { en: "Booking Status Management", hi: "बुकिंग स्थिति प्रबंधन", hinglish: "Booking Status Management" },
    problem: {
      en: "Arrival timing and work verification cause confusion for residents and security guards.",
      hi: "आगमन समय और कार्य सत्यापन में निवासियों व गार्ड्स के बीच असमंजस रहता है।",
      hinglish: "Arrival timing aur kaam verification ko lekar residents aur security guards mein confusion hota hai.",
    },
    solution: {
      en: "Structured 8-stage booking workflow with 4-digit Doorstep Safety PIN verification.",
      hi: "4-अंकों के डोरस्टेप सेफ़्टी PIN सत्यापन वाला 8-चरणीय बुकिंग कार्यप्रवाह।",
      hinglish: "4-digit Doorstep Safety PIN verification wala structured 8-stage booking workflow.",
    },
    howItWorks: {
      en: "Advance status from scheduled to on-the-way, verify the resident's 4-digit PIN to start, and mark complete.",
      hi: "स्थिति को रास्ते-में पर अपडेट करें, शुरू करने हेतु निवासी का 4-अंकों का PIN जाँचें और पूर्ण चिह्नित करें।",
      hinglish: "Status ko on-the-way update karein, start karne ke liye resident ka 4-digit PIN verify karein aur complete mark karein.",
    },
    benefit: {
      en: "Auditable service timeline protecting both resident and technician.",
      hi: "निवासी और तकनीशियन दोनों की सुरक्षा करने वाली स्पष्ट सेवा टाइमलाइन।",
      hinglish: "Resident aur technician dono ko protect karne wali auditable service timeline.",
    },
  },
  {
    id: "srv-15",
    number: "15",
    group: { en: "Fulfillment & Payouts", hi: "पूर्ति और पेआउट", hinglish: "Fulfillment & Payouts" },
    title: { en: "Earnings and Payout Summary", hi: "कमाई और पेआउट सारांश", hinglish: "Earnings & Payout Summary" },
    problem: {
      en: "Tracking completed jobs across cash and digital settlements manually is error-prone.",
      hi: "नकद और डिजिटल भुगतान वाले पूर्ण कार्यों का मैनुअल हिसाब रखने में ग़लतियाँ होती हैं।",
      hinglish: "Cash aur digital settlements ke across completed jobs ko manually track karne mein galtiyan hoti hain.",
    },
    solution: {
      en: "Provider earnings dashboard summarizing completed bookings, Razorpay/COD split, and payouts.",
      hi: "पूर्ण बुकिंग, Razorpay/COD विभाजन और पेआउट दिखाने वाला प्रोवाइडर कमाई डैशबोर्ड।",
      hinglish: "Completed bookings, Razorpay/COD split aur payouts dikhane wala provider earnings dashboard.",
    },
    howItWorks: {
      en: "View immutable booking price snapshots and completed settlement totals in one ledger.",
      hi: "एक ही लेज़र में निश्चित बुकिंग मूल्य और पूर्ण निपटान कुल देखें।",
      hinglish: "Ek hi ledger mein immutable booking price snapshots aur completed settlement totals dekhein.",
    },
    benefit: {
      en: "Clear financial visibility for individuals and agencies.",
      hi: "व्यक्तिगत प्रदाताओं और एजेंसियों के लिए स्पष्ट वित्तीय पारदर्शिता।",
      hinglish: "Individuals aur agencies ke liye clear financial visibility.",
    },
  },
  {
    id: "srv-16",
    number: "16",
    group: { en: "Fulfillment & Payouts", hi: "पूर्ति और पेआउट", hinglish: "Fulfillment & Payouts" },
    title: { en: "Customer Reviews", hi: "ग्राहक समीक्षाएँ", hinglish: "Customer Reviews" },
    problem: {
      en: "Unverified online reviews can distort genuine local service quality.",
      hi: "असत्यापित ऑनलाइन समीक्षाएँ वास्तविक स्थानीय कार्य गुणवत्ता को बिगाड़ सकती हैं।",
      hinglish: "Unverified online reviews genuine local service quality ko distort kar sakte hain.",
    },
    solution: {
      en: "Booking-verified rating and review system tied strictly to completed jobs.",
      hi: "केवल पूर्ण की गई बुकिंग से जुड़ी सत्यापित रेटिंग और समीक्षा प्रणाली।",
      hinglish: "Sirf completed jobs se judi booking-verified rating aur review system.",
    },
    howItWorks: {
      en: "Only residents with completed bookings submit one verified review per booking.",
      hi: "केवल पूर्ण बुकिंग वाले निवासी प्रति बुकिंग एक सत्यापित समीक्षा दे सकते हैं।",
      hinglish: "Sirf completed bookings wale residents har booking par ek verified review submit kar sakte hain.",
    },
    benefit: {
      en: "Authentic local reputation earned through completed neighbourhood jobs.",
      hi: "पूर्ण स्थानीय कार्यों के माध्यम से अर्जित प्रामाणिक प्रतिष्ठा।",
      hinglish: "Completed mohalla jobs se kamayi gayi authentic local reputation.",
    },
  },
  {
    id: "srv-17",
    number: "17",
    group: { en: "Fulfillment & Payouts", hi: "पूर्ति और पेआउट", hinglish: "Fulfillment & Payouts" },
    title: { en: "Society Service Access Approval", hi: "सोसाइटी सेवा प्रवेश स्वीकृति", hinglish: "Society Service Access Approval" },
    problem: {
      en: "Gated apartments often block unfamiliar technicians at the main gate.",
      hi: "गेट वाली सोसाइटियाँ अक्सर अनजान तकनीशियनों को मुख्य द्वार पर रोक देती हैं।",
      hinglish: "Gated apartments aksar unfamiliar technicians ko main gate par rok dete hain.",
    },
    solution: {
      en: "Dedicated society service access request and RWA approval workflow.",
      hi: "समर्पित सोसाइटी सेवा प्रवेश अनुरोध और RWA स्वीकृति कार्यप्रवाह।",
      hinglish: "Dedicated society service access request aur RWA approval workflow.",
    },
    howItWorks: {
      en: "Apply for society-approved service access so RWAs can verify and authorize your listings for residents.",
      hi: "सोसाइटी-स्वीकृत प्रवेश के लिए आवेदन करें ताकि RWA आपकी सेवा को निवासियों के लिए अधिकृत करे।",
      hinglish: "Society-approved service access ke liye apply karein taaki RWAs aapki listings residents ke liye authorize karein.",
    },
    benefit: {
      en: "Faster gate clearance and preferred visibility inside participating societies.",
      hi: "तेज़ गेट प्रवेश और सहभागी सोसाइटियों के भीतर प्राथमिकता दृश्यता।",
      hinglish: "Fast gate clearance aur participating societies ke andar preferred visibility.",
    },
  },
];

const SOCIETY_ITEMS: LocalizedCapability[] = [
  {
    id: "soc-01",
    number: "01",
    group: { en: "Admin & Governance", hi: "प्रशासन और गवर्नेंस", hinglish: "Admin & Governance" },
    title: { en: "Society Onboarding", hi: "सोसाइटी ऑनबोर्डिंग", hinglish: "Society Onboarding" },
    problem: {
      en: "Setting up digital society records from scattered spreadsheets takes weeks.",
      hi: "बिखरी स्प्रेडशीट्स से डिजिटल सोसाइटी रिकॉर्ड तैयार करने में हफ़्तों लगते हैं।",
      hinglish: "Scattered spreadsheets se digital society records setup karne mein weeks lag jaate hain.",
    },
    solution: {
      en: "Structured society profile onboarding with location pins, blocks/towers, and gate setup.",
      hi: "लोकेशन पिन, ब्लॉक/टॉवर और गेट सेटअप के साथ सुव्यवस्थित सोसाइटी प्रोफ़ाइल ऑनबोर्डिंग।",
      hinglish: "Location pins, blocks/towers aur gate setup ke saath structured society profile onboarding.",
    },
    howItWorks: {
      en: "Register your society, map towers and flats, and bind founding administrator permissions.",
      hi: "सोसाइटी पंजीकृत करें, टॉवर-फ़्लैट जोड़ें और प्रारंभिक एडमिन अधिकार सेट करें।",
      hinglish: "Apni society register karein, towers aur flats map karein aur admin permissions bind karein.",
    },
    benefit: {
      en: "Organized digital foundation for the entire residential complex.",
      hi: "पूरे आवासीय परिसर के लिए व्यवस्थित डिजिटल आधार।",
      hinglish: "Poore residential complex ke liye organized digital foundation.",
    },
  },
  {
    id: "soc-02",
    number: "02",
    group: { en: "Admin & Governance", hi: "प्रशासन और गवर्नेंस", hinglish: "Admin & Governance" },
    title: { en: "Resident Membership Approval", hi: "निवासी सदस्यता अनुमोदन", hinglish: "Resident Membership Approval" },
    problem: {
      en: "Open chat groups risk admitting unverified outsiders into private society discussions.",
      hi: "खुले चैट ग्रुप्स में अनजान बाहरी लोगों के जुड़ने का जोखिम रहता है।",
      hinglish: "Open chat groups mein unverified outsiders ke private society chats mein aane ka risk rehta hai.",
    },
    solution: {
      en: "State-managed resident join request and ownership/tenant approval workflow.",
      hi: "निवासी अनुरोध और मालिक/किराएदार सत्यापन अनुमोदन प्रणाली।",
      hinglish: "State-managed resident join request aur owner/tenant approval workflow.",
    },
    howItWorks: {
      en: "Residents submit unit details; society admins review and approve active membership.",
      hi: "निवासी फ़्लैट विवरण भेजते हैं; सोसाइटी एडमिन जाँचकर सदस्यता स्वीकृत करते हैं।",
      hinglish: "Residents unit details submit karte hain; society admins review karke membership approve karte hain.",
    },
    benefit: {
      en: "Only verified residents access internal notices, polls, and gates.",
      hi: "केवल सत्यापित निवासियों को आंतरिक नोटिस, मतदान और गेट सुविधाओं तक पहुँच।",
      hinglish: "Sirf verified residents ko hi internal notices, polls aur gate controls ka access milta hai.",
    },
  },
  {
    id: "soc-03",
    number: "03",
    group: { en: "Admin & Governance", hi: "प्रशासन और गवर्नेंस", hinglish: "Admin & Governance" },
    title: { en: "Flat and Member Management", hi: "फ़्लैट और सदस्य प्रबंधन", hinglish: "Flat & Member Management" },
    problem: {
      en: "Tracking owners, tenants, and family members across towers manually causes confusion.",
      hi: "टॉवरों में मालिकों, किराएदारों और परिवार के सदस्यों का मैनुअल रिकॉर्ड उलझन पैदा करता है।",
      hinglish: "Towers mein owners, tenants aur family members ko manually track karne se confusion hota hai.",
    },
    solution: {
      en: "Unit-level flat directory managing owners, tenants, and role assignments without duplicate occupancy.",
      hi: "डुप्लिकेट आवंटन के बिना मालिक, किराएदार और भूमिकाएँ सँभालने वाली फ़्लैट डायरेक्टरी।",
      hinglish: "Duplicate occupancy ke bina owners, tenants aur role assignments manage karne wali unit-level flat directory.",
    },
    howItWorks: {
      en: "Maintain active unit rosters and transition resident memberships cleanly on move-ins or move-outs.",
      hi: "आने या जाने पर फ़्लैट सदस्यता को आसानी से अपडेट और स्थानांतरित करें।",
      hinglish: "Move-ins ya move-outs par active unit rosters aur resident memberships cleanly update karein.",
    },
    benefit: {
      en: "Always up-to-date flat directory for notices, billing alerts, and security.",
      hi: "नोटिस, सूचनाओं और सुरक्षा के लिए हमेशा अद्यतन फ़्लैट निर्देशिका।",
      hinglish: "Notices, alerts aur security ke liye hamesha updated flat directory.",
    },
  },
  {
    id: "soc-04",
    number: "04",
    group: { en: "Admin & Governance", hi: "प्रशासन और गवर्नेंस", hinglish: "Admin & Governance" },
    title: { en: "Committee Management", hi: "कमेटी प्रबंधन", hinglish: "Committee Management" },
    problem: {
      en: "Residents often don't know which RWA office bearer handles which responsibility.",
      hi: "निवासियों को अक्सर पता नहीं होता कि RWA का कौन-सा पदाधिकारी किस कार्य के लिए जिम्मेदार है।",
      hinglish: "Residents ko aksar pata nahi hota ki kaun-sa RWA office bearer kis kaam ke liye responsible hai.",
    },
    solution: {
      en: "Structured committee roster with defined RWA roles, safeguards against orphaned admins, and audit trails.",
      hi: "स्पष्ट RWA भूमिकाओं, अंतिम-एडमिन सुरक्षा और ऑडिट लॉग वाली कमेटी सूची।",
      hinglish: "Defined RWA roles, last-admin safeguard aur audit trails ke saath structured committee roster.",
    },
    howItWorks: {
      en: "Assign President, Secretary, Treasurer, or Sub-committee permissions cleanly via RBAC.",
      hi: "RBAC के माध्यम से अध्यक्ष, सचिव, कोषाध्यक्ष और उप-कमेटी की अनुमतियाँ सौंपें।",
      hinglish: "RBAC ke zariye President, Secretary, Treasurer ya Sub-committee permissions cleanly assign karein.",
    },
    benefit: {
      en: "Clear leadership accountability and smooth annual committee transitions.",
      hi: "स्पष्ट नेतृत्व जवाबदेही और सहज वार्षिक कमेटी परिवर्तन।",
      hinglish: "Clear leadership accountability aur smooth annual committee transitions.",
    },
  },
  {
    id: "soc-05",
    number: "05",
    group: { en: "Communication & Helpdesk", hi: "संवाद और हेल्पडेस्क", hinglish: "Communication & Helpdesk" },
    title: { en: "Announcements", hi: "आधिकारिक सूचनाएँ (Notices)", hinglish: "Announcements" },
    problem: {
      en: "Maintenance shutdowns and AGM notices get buried in casual chat threads.",
      hi: "मेंटेनेंस कटौती और AGM नोटिस सामान्य चैट संदेशों में गुम हो जाते हैं।",
      hinglish: "Maintenance shutdowns aur AGM notices casual chat threads mein dab jaate hain.",
    },
    solution: {
      en: "Dedicated society announcements board with pinning, priority levels, expiry dates, and attachments.",
      hi: "पिनिंग, प्राथमिकता स्तर, समाप्ति तिथि और संलग्नक वाला समर्पित सोसाइटी नोटिस बोर्ड।",
      hinglish: "Pinning, priority levels, expiry dates aur attachments wala dedicated society announcements board.",
    },
    howItWorks: {
      en: "Admins publish official circulars that notify all approved flats via push and in-app feeds.",
      hi: "एडमिन आधिकारिक परिपत्र डालते हैं जो सभी स्वीकृत फ़्लैट्स को पुश और ऐप फ़ीड से मिलते हैं।",
      hinglish: "Admins official circulars publish karte hain jo sabhi approved flats ko push aur in-app feed par milte hain.",
    },
    benefit: {
      en: "Every household receives official RWA circulars cleanly without chat noise.",
      hi: "बिना चैट शोर के हर परिवार को स्पष्ट आधिकारिक RWA सूचना मिलती है।",
      hinglish: "Bina chat noise ke har ghar tak official RWA circulars cleanly pahunchte hain.",
    },
  },
  {
    id: "soc-06",
    number: "06",
    group: { en: "Communication & Helpdesk", hi: "संवाद और हेल्पडेस्क", hinglish: "Communication & Helpdesk" },
    title: { en: "Polls and Voting", hi: "मतदान और पोल", hinglish: "Polls & Voting" },
    problem: {
      en: "Collecting resident consensus via informal chat thumbs-up counts lacks integrity.",
      hi: "चैट में इमोजी गिनकर निवासियों की राय लेना विश्वसनीय नहीं होता।",
      hinglish: "Chat thumbs-up counts se resident voting karwana reliable nahi hota.",
    },
    solution: {
      en: "Structured society polls with deadline enforcement, duplicate-vote guards, and live tallying.",
      hi: "समयसीमा, डुप्लिकेट-वोट सुरक्षा और लाइव गणना वाला संरचित सोसाइटी मतदान।",
      hinglish: "Deadline enforcement, duplicate-vote guards aur live tallying ke saath structured society polls.",
    },
    howItWorks: {
      en: "Committee creates a poll question; eligible residents cast verified votes once before closing.",
      hi: "कमेटी प्रश्न बनाती है; पात्र निवासी समयसीमा से पहले एक बार सत्यापित वोट डालते हैं।",
      hinglish: "Committee poll create karti hai; eligible residents deadline se pehle ek verified vote cast karte hain.",
    },
    benefit: {
      en: "Transparent, auditable community decision-making.",
      hi: "पारदर्शी और ऑडिट-योग्य सामुदायिक निर्णय प्रक्रिया।",
      hinglish: "Transparent aur auditable community decision-making.",
    },
  },
  {
    id: "soc-07",
    number: "07",
    group: { en: "Communication & Helpdesk", hi: "संवाद और हेल्पडेस्क", hinglish: "Communication & Helpdesk" },
    title: { en: "Complaints and Helpdesk", hi: "शिकायतें और हेल्पडेस्क", hinglish: "Complaints & Helpdesk" },
    problem: {
      en: "Plumbing, lift, or electrical issues reported verbally often go untracked.",
      hi: "मौखिक रूप से बताई गई प्लंबिंग, लिफ़्ट या बिजली समस्याएँ बिना ट्रैक हुए रह जाती हैं।",
      hinglish: "Verbal tarike se batayi gayi plumbing, lift ya electrical issues track nahi ho paatin.",
    },
    solution: {
      en: "Categorized helpdesk complaint ticketing with status updates, notes, and resident visibility.",
      hi: "स्थिति अपडेट, नोट्स और निवासी दृश्यता वाली श्रेणीबद्ध हेल्पडेस्क टिकट प्रणाली।",
      hinglish: "Status updates, notes aur resident visibility ke saath categorized helpdesk complaint ticketing.",
    },
    howItWorks: {
      en: "Residents raise complaints by category and location type and track progress until resolution.",
      hi: "निवासी श्रेणी और स्थान चुनकर शिकायत दर्ज करते हैं और समाधान तक प्रगति देखते हैं।",
      hinglish: "Residents category aur location type se complaints raise karte hain aur resolution tak track karte hain.",
    },
    benefit: {
      en: "No grievance slips through the cracks.",
      hi: "कोई भी शिकायत बिना समाधान के अनदेखी नहीं रहती।",
      hinglish: "Koi bhi shikayat bina resolution ke miss nahi hoti.",
    },
  },
  {
    id: "soc-08",
    number: "08",
    group: { en: "Communication & Helpdesk", hi: "संवाद और हेल्पडेस्क", hinglish: "Communication & Helpdesk" },
    title: { en: "Staff Assignment and SLA Tracking", hi: "स्टाफ़ आवंटन और SLA ट्रैकिंग", hinglish: "Staff Assignment & SLA Tracking" },
    problem: {
      en: "Residents have no visibility into who is resolving their ticket or expected turnaround.",
      hi: "निवासियों को पता नहीं होता कि शिकायत किस स्टाफ़ के पास है और कितना समय लगेगा।",
      hinglish: "Residents ko pata nahi hota ki unka ticket kaun solve kar raha hai aur kitna time lagega.",
    },
    solution: {
      en: "Staff assignment workflows paired with SLA timers and escalation oversight.",
      hi: "SLA टाइमर और एस्केलेशन निगरानी के साथ स्टाफ़ आवंटन प्रक्रिया।",
      hinglish: "SLA timers aur escalation oversight ke saath staff assignment workflows.",
    },
    howItWorks: {
      en: "Admins assign maintenance staff to tickets and track open vs overdue SLAs in real time.",
      hi: "एडमिन टिकट पर रखरखाव स्टाफ़ नियुक्त करते हैं और रीयल-टाइम में खुले बनाम विलंबित SLA देखते हैं।",
      hinglish: "Admins maintenance staff ko tickets assign karte hain aur real time mein open vs overdue SLAs track karte hain.",
    },
    benefit: {
      en: "Faster complaint closure and measurable maintenance accountability.",
      hi: "तेज़ शिकायत निवारण और मापने योग्य रखरखाव जवाबदेही।",
      hinglish: "Fast complaint closure aur measurable maintenance accountability.",
    },
  },
  {
    id: "soc-09",
    number: "09",
    group: { en: "Communication & Helpdesk", hi: "संवाद और हेल्पडेस्क", hinglish: "Communication & Helpdesk" },
    title: { en: "Document Vault", hi: "डॉक्यूमेंट वॉल्ट", hinglish: "Document Vault" },
    problem: {
      en: "Society bye-laws, audit PDFs, and resident rules are repeatedly requested and re-shared.",
      hi: "सोसाइटी नियम, ऑडिट PDF और परिपत्र बार-बार माँगने और भेजने पड़ते हैं।",
      hinglish: "Society bylaws, audit PDFs aur resident rules baar-baar maangne aur re-share karne padte hain.",
    },
    solution: {
      en: "Centralized society and resident document vault with role-based visibility.",
      hi: "रोल-आधारित पहुँच वाला केंद्रीकृत सोसाइटी और निवासी दस्तावेज़ वॉल्ट।",
      hinglish: "Role-based visibility wala centralized society aur resident document vault.",
    },
    howItWorks: {
      en: "Upload circulars, vendor contracts, and society bylaws into categorized folders.",
      hi: "परिपत्र, वेंडर अनुबंध और सोसाइटी नियम वर्गीकृत फ़ोल्डरों में अपलोड करें।",
      hinglish: "Circulars, vendor contracts aur society bylaws categorized folders mein upload karein.",
    },
    benefit: {
      en: "Self-serve access to official documents anytime.",
      hi: "कभी भी आधिकारिक दस्तावेज़ों तक स्वयं-सेवा पहुँच।",
      hinglish: "Official documents tak kabhi bhi self-serve access.",
    },
  },
  {
    id: "soc-10",
    number: "10",
    group: { en: "Communication & Helpdesk", hi: "संवाद और हेल्पडेस्क", hinglish: "Communication & Helpdesk" },
    title: { en: "Emergency Directory", hi: "आपातकालीन निर्देशिका", hinglish: "Emergency Directory" },
    problem: {
      en: "Searching for lift rescue, main gate, ambulance, or local fire contacts in an emergency costs critical seconds.",
      hi: "आपातकाल में लिफ़्ट सहायता, मुख्य गेट, एम्बुलेंस या फ़ायर नंबर खोजना कीमती समय गँवाता है।",
      hinglish: "Emergency mein lift rescue, main gate, ambulance ya fire contacts dhoondhne mein critical seconds waste hote hain.",
    },
    solution: {
      en: "One-tap verified society emergency contact directory pinned for all members.",
      hi: "सभी सदस्यों के लिए पिन की गई एक-टैप सत्यापित आपातकालीन संपर्क निर्देशिका।",
      hinglish: "Sabhi members ke liye pinned one-tap verified society emergency contact directory.",
    },
    howItWorks: {
      en: "Admins maintain verified facility, security, medical, and utility helpline contacts.",
      hi: "एडमिन सुरक्षा, चिकित्सा, लिफ़्ट और उपयोगिता हेल्पलाइन नंबर अद्यतन रखते हैं।",
      hinglish: "Admins verified facility, security, medical aur utility helpline contacts maintain karte hain.",
    },
    benefit: {
      en: "Immediate emergency access for every family and senior citizen.",
      hi: "हर परिवार और वरिष्ठ नागरिक के लिए तुरंत आपातकालीन सहायता पहुँच।",
      hinglish: "Har family aur senior citizen ke liye turant emergency access.",
    },
  },
  {
    id: "soc-11",
    number: "11",
    group: { en: "Security & Gate Operations", hi: "सुरक्षा और गेट संचालन", hinglish: "Security & Gate Operations" },
    title: { en: "Gate Security Console", hi: "गेट सुरक्षा कंसोल", hinglish: "Gate Security Console" },
    problem: {
      en: "Paper gate registers are slow, illegible, and impossible to search during audits.",
      hi: "कागज़ी गेट रजिस्टर धीमे, अस्पष्ट और ऑडिट के समय खोजने में असंभव होते हैं।",
      hinglish: "Paper gate registers slow hote hain aur audit ke waqt unhein search karna mushkil hota hai.",
    },
    solution: {
      en: "Dedicated digital security console tailored for active gate guards.",
      hi: "सक्रिय गेट गार्ड्स के लिए डिज़ाइन किया गया समर्पित डिजिटल सुरक्षा कंसोल।",
      hinglish: "Active gate guards ke liye tailored dedicated digital security console.",
    },
    howItWorks: {
      en: "Guards log entries, check pre-approvals, and notify residents directly on arrival.",
      hi: "गार्ड एंट्री दर्ज करते हैं, पूर्व-स्वीकृति जाँचते हैं और आगमन पर सीधे निवासियों को अलर्ट भेजते हैं।",
      hinglish: "Guards entries log karte hain, pre-approvals check karte hain aur arrival par residents ko ping karte hain.",
    },
    benefit: {
      en: "Streamlined gate throughput with complete digital traceability.",
      hi: "पूरी डिजिटल ट्रैकिंग के साथ तेज़ और सुगम गेट आवागमन।",
      hinglish: "Complete digital traceability ke saath streamlined gate entry.",
    },
  },
  {
    id: "soc-12",
    number: "12",
    group: { en: "Security & Gate Operations", hi: "सुरक्षा और गेट संचालन", hinglish: "Security & Gate Operations" },
    title: { en: "Multi-Gate Management", hi: "मल्टी-गेट प्रबंधन", hinglish: "Multi-Gate Management" },
    problem: {
      en: "Large societies with Main, Service, and Rear gates struggle to coordinate entries across gates.",
      hi: "मुख्य, सर्विस और पिछले गेट वाली बड़ी सोसाइटियों में सभी गेटों का तालमेल कठिन होता है।",
      hinglish: "Main, Service aur Rear gates wali badi societies mein sabhi gates ka coordination mushkil hota hai.",
    },
    solution: {
      en: "Gate-level configuration tracking entry/exit activity by specific gate point.",
      hi: "प्रत्येक गेट बिंदु के अनुसार प्रवेश और निकास दर्ज करने वाली गेट-स्तरीय प्रणाली।",
      hinglish: "Har specific gate point ke hisaab se entry/exit activity track karne wala gate-level setup.",
    },
    howItWorks: {
      en: "Define multiple society gates and bind active guard consoles to their assigned gate.",
      hi: "सोसाइटी के सभी गेट परिभाषित करें और हर गार्ड कंसोल को उसके निर्धारित गेट से जोड़ें।",
      hinglish: "Multiple society gates define karein aur active guard consoles ko unke assigned gate se bind karein.",
    },
    benefit: {
      en: "Unified security visibility across every entry and exit point.",
      hi: "हर प्रवेश और निकास द्वार पर एकीकृत सुरक्षा दृश्यता।",
      hinglish: "Har entry aur exit point par unified security visibility.",
    },
  },
  {
    id: "soc-13",
    number: "13",
    group: { en: "Security & Gate Operations", hi: "सुरक्षा और गेट संचालन", hinglish: "Security & Gate Operations" },
    title: { en: "Visitor Check-in and Check-out", hi: "विज़िटर चेक-इन और चेक-आउट", hinglish: "Visitor Check-in & Check-out" },
    problem: {
      en: "Intercom failures or unrecorded exits create security blind spots.",
      hi: "इंटरकॉम खराब होने या बिना दर्ज बाहर जाने से सुरक्षा में चूक होती है।",
      hinglish: "Intercom failures ya unrecorded exits se security blind spots bante hain.",
    },
    solution: {
      en: "Real-time visitor check-in, resident approval alerts, and check-out time logging.",
      hi: "रीयल-टाइम विज़िटर चेक-इन, निवासी स्वीकृति अलर्ट और चेक-आउट समय लॉगिंग।",
      hinglish: "Real-time visitor check-in, resident approval alerts aur check-out time logging.",
    },
    howItWorks: {
      en: "Guard logs guest arrival; resident approves/denies on app; guard records exit at checkout.",
      hi: "गार्ड आगमन दर्ज करता है; निवासी ऐप पर स्वीकृति देता है; बाहर निकलते समय गार्ड चेक-आउट दर्ज करता है।",
      hinglish: "Guard arrival log karta hai; resident app par approve/deny karta hai; exit par guard checkout mark karta hai.",
    },
    benefit: {
      en: "Real-time awareness of every guest inside the premises.",
      hi: "परिसर के भीतर हर अतिथि की रीयल-टाइम जानकारी।",
      hinglish: "Premises ke andar har guest ki real-time awareness.",
    },
  },
  {
    id: "soc-14",
    number: "14",
    group: { en: "Security & Gate Operations", hi: "सुरक्षा और गेट संचालन", hinglish: "Security & Gate Operations" },
    title: { en: "Delivery and Vendor Management", hi: "डिलीवरी और वेंडर प्रबंधन", hinglish: "Delivery & Vendor Management" },
    problem: {
      en: "High daily courier and vendor volume causes main-gate bottlenecks.",
      hi: "दैनिक कूरियर और वेंडर की भारी संख्या मुख्य गेट पर भीड़ बढ़ाती है।",
      hinglish: "Rozana ki high courier aur vendor volume se main gate par bheed aur bottleneck banta hai.",
    },
    solution: {
      en: "Structured delivery and vendor entry logging with flat mapping and leave-at-gate flows.",
      hi: "फ़्लैट मैपिंग और गेट-पर-छोड़ने के विकल्प के साथ व्यवस्थित डिलीवरी व वेंडर लॉगिंग।",
      hinglish: "Flat mapping aur leave-at-gate flows ke saath structured delivery aur vendor entry logging.",
    },
    howItWorks: {
      en: "Record delivery partner details once at the gate and ping residents instantly.",
      hi: "गेट पर डिलीवरी पार्टनर का विवरण दर्ज करें और तुरंत निवासी को सूचना भेजें।",
      hinglish: "Gate par delivery partner details record karein aur residents ko turant ping bhejein.",
    },
    benefit: {
      en: "Faster courier turnaround without compromising gate discipline.",
      hi: "गेट अनुशासन बनाए रखते हुए तेज़ कूरियर आवागमन।",
      hinglish: "Gate discipline banaye rakhte hue fast courier turnaround.",
    },
  },
  {
    id: "soc-15",
    number: "15",
    group: { en: "Security & Gate Operations", hi: "सुरक्षा और गेट संचालन", hinglish: "Security & Gate Operations" },
    title: { en: "Domestic Worker Management", hi: "घरेलू सहायक (स्टाफ़) प्रबंधन", hinglish: "Domestic Worker Management" },
    problem: {
      en: "Tracking maids, cooks, drivers, and nannies across flats manually is unreliable.",
      hi: "फ़्लैट्स में आने वाले मेड, कुक, ड्राइवर और सहायकों की मैनुअल निगरानी अविश्वसनीय होती है।",
      hinglish: "Flats mein kaam karne wali maids, cooks aur drivers ko manually track karna unreliable hota hai.",
    },
    solution: {
      en: "Domestic staff registry with skill tags, flat authorizations, and gate attendance logging.",
      hi: "कौशल टैग, फ़्लैट अधिकार और गेट उपस्थिति लॉग वाली घरेलू स्टाफ़ रजिस्ट्री।",
      hinglish: "Skill tags, flat authorizations aur gate attendance logging wali domestic staff registry.",
    },
    howItWorks: {
      en: "Register helpers with documents and flat links so guards verify entry in seconds.",
      hi: "सहायकों को दस्तावेज़ व फ़्लैट लिंक के साथ पंजीकृत करें ताकि गार्ड सेकंडों में सत्यापित कर सकें।",
      hinglish: "Helpers ko documents aur flat links ke saath register karein taaki guards seconds mein verify karein.",
    },
    benefit: {
      en: "Smooth daily entry for regular helpers and transparent attendance visibility.",
      hi: "नियमित सहायकों का सहज प्रवेश और पारदर्शी उपस्थिति जानकारी।",
      hinglish: "Regular helpers ke liye smooth daily entry aur transparent attendance visibility.",
    },
  },
  {
    id: "soc-16",
    number: "16",
    group: { en: "Security & Gate Operations", hi: "सुरक्षा और गेट संचालन", hinglish: "Security & Gate Operations" },
    title: { en: "Guard Rosters and Shifts", hi: "गार्ड रोस्टर और शिफ़्ट", hinglish: "Guard Rosters & Shifts" },
    problem: {
      en: "Shift changes between security guards lack clear duty records and handover accountability.",
      hi: "सुरक्षा गार्ड्स की शिफ़्ट बदलने पर ड्यूटी रिकॉर्ड और हैंडओवर जवाबदेही स्पष्ट नहीं होती।",
      hinglish: "Security guards ke shift change par clear duty records aur handover accountability nahi rehti.",
    },
    solution: {
      en: "Security guard profiles, shift definitions, and gate roster scheduling.",
      hi: "सुरक्षा गार्ड प्रोफ़ाइल, शिफ़्ट समय और गेट रोस्टर शेड्यूलिंग।",
      hinglish: "Security guard profiles, shift definitions aur gate roster scheduling.",
    },
    howItWorks: {
      en: "Assign guards to specific gates and shift timings with active duty status tracking.",
      hi: "गार्ड्स को सक्रिय ड्यूटी ट्रैकिंग के साथ निर्धारित गेट और शिफ़्ट समय सौंपें।",
      hinglish: "Active duty status tracking ke saath guards ko specific gates aur shift timings assign karein.",
    },
    benefit: {
      en: "Reliable gate staffing coverage across day and night shifts.",
      hi: "दिन और रात की शिफ़्ट में विश्वसनीय गेट सुरक्षा तैनाती।",
      hinglish: "Day aur night shifts mein reliable gate staffing coverage.",
    },
  },
  {
    id: "soc-17",
    number: "17",
    group: { en: "Smart Parking", hi: "स्मार्ट पार्किंग", hinglish: "Smart Parking" },
    title: { en: "Smart Parking Areas", hi: "स्मार्ट पार्किंग क्षेत्र", hinglish: "Smart Parking Areas" },
    problem: {
      en: "Basement, stilt, and open visitor bays get mixed up without clear zone mapping.",
      hi: "स्पष्ट ज़ोन मैपिंग के बिना बेसमेंट, स्टिल्ट और गेस्ट पार्किंग आपस में उलझ जाती हैं।",
      hinglish: "Clear zone mapping ke bina basement, stilt aur open visitor bays mix ho jaate hain.",
    },
    solution: {
      en: "Configurable society parking areas organized by basement, tower, or visitor zones.",
      hi: "बेसमेंट, टॉवर या विज़िटर ज़ोन के अनुसार व्यवस्थित सोसाइटी पार्किंग क्षेत्र।",
      hinglish: "Basement, tower ya visitor zones ke hisaab se organized configurable parking areas.",
    },
    howItWorks: {
      en: "Define named parking areas with bay capacities and vehicle type rules.",
      hi: "स्लॉट क्षमता और वाहन प्रकार नियमों के साथ नामित पार्किंग क्षेत्र परिभाषित करें।",
      hinglish: "Bay capacities aur vehicle rules ke saath named parking areas define karein.",
    },
    benefit: {
      en: "Structured spatial mapping across the entire parking footprint.",
      hi: "पूरे पार्किंग क्षेत्र की व्यवस्थित स्थानिक मैपिंग।",
      hinglish: "Poore parking footprint ki structured spatial mapping.",
    },
  },
  {
    id: "soc-18",
    number: "18",
    group: { en: "Smart Parking", hi: "स्मार्ट पार्किंग", hinglish: "Smart Parking" },
    title: { en: "Parking Slot Grid", hi: "पार्किंग स्लॉट ग्रिड", hinglish: "Parking Slot Grid" },
    problem: {
      en: "Checking which bays are occupied, allotted, or available takes manual walks.",
      hi: "कौन-सा स्लॉट भरा है या खाली, यह देखने के लिए पैदल घूमना पड़ता है।",
      hinglish: "Kaun-sa bay occupied, allotted ya khali hai, yeh dekhne ke liye chal kar check karna padta hai.",
    },
    solution: {
      en: "Visual interactive parking slot grid displaying live slot allocation and occupancy status.",
      hi: "लाइव स्लॉट आवंटन और उपयोग स्थिति दिखाने वाला विज़ुअल इंटरैक्टिव पार्किंग ग्रिड।",
      hinglish: "Live slot allocation aur occupancy status dikhane wala visual interactive parking slot grid.",
    },
    howItWorks: {
      en: "Inspect occupied, resident-assigned, guest-reserved, and open bays at a glance.",
      hi: "एक नज़र में भरे, निवासी-आवंटित, गेस्ट-आरक्षित और खाली स्लॉट देखें।",
      hinglish: "Ek nazar mein occupied, resident-assigned, guest-reserved aur open bays inspect karein.",
    },
    benefit: {
      en: "Instant parking clarity for admins and gate security.",
      hi: "एडमिन और गेट सुरक्षा के लिए तुरंत पार्किंग स्पष्टता।",
      hinglish: "Admins aur gate security ke liye instant parking clarity.",
    },
  },
  {
    id: "soc-19",
    number: "19",
    group: { en: "Smart Parking", hi: "स्मार्ट पार्किंग", hinglish: "Smart Parking" },
    title: { en: "Vehicle Registry", hi: "वाहन रजिस्ट्री", hinglish: "Vehicle Registry" },
    problem: {
      en: "Identifying who owns a double-parked or unauthorized vehicle wastes committee time.",
      hi: "गलत खड़ी या अनधिकृत गाड़ी के मालिक का पता लगाने में कमेटी का समय बर्बाद होता है।",
      hinglish: "Wrong-parked ya unauthorized vehicle ke owner ko dhoondhne mein committee ka time waste hota hai.",
    },
    solution: {
      en: "Searchable society vehicle registry linked to verified flat numbers and parking slots.",
      hi: "सत्यापित फ़्लैट नंबर और पार्किंग स्लॉट से जुड़ी खोजने योग्य सोसाइटी वाहन रजिस्ट्री।",
      hinglish: "Verified flat numbers aur parking slots se linked searchable society vehicle registry.",
    },
    howItWorks: {
      en: "Residents register two-wheelers and four-wheelers under flat approvals.",
      hi: "निवासी फ़्लैट अनुमोदन के तहत दोपहिया और चौपहिया वाहन पंजीकृत करते हैं।",
      hinglish: "Residents flat approvals ke andar two-wheelers aur four-wheelers register karte hain.",
    },
    benefit: {
      en: "Quick lookup and courteous resolution whenever vehicles need moving.",
      hi: "वाहन हटाने की आवश्यकता पड़ने पर त्वरित खोज और सौहार्दपूर्ण समाधान।",
      hinglish: "Gaadi hatwani ho toh quick lookup aur courteous resolution.",
    },
  },
  {
    id: "soc-20",
    number: "20",
    group: { en: "Smart Parking", hi: "स्मार्ट पार्किंग", hinglish: "Smart Parking" },
    title: { en: "Guest Parking Booking", hi: "गेस्ट पार्किंग बुकिंग", hinglish: "Guest Parking Booking" },
    problem: {
      en: "Visitors parking in resident bays causes recurring conflicts.",
      hi: "मेहमानों द्वारा निवासियों की जगह में गाड़ी खड़ी करने से लगातार विवाद होते हैं।",
      hinglish: "Visitors ke resident bays mein park karne se rozana conflicts hote hain.",
    },
    solution: {
      en: "Time-bound guest parking slot reservations integrated with gate entry.",
      hi: "गेट प्रवेश से जुड़ा समयबद्ध गेस्ट पार्किंग स्लॉट आरक्षण।",
      hinglish: "Gate entry se integrated time-bound guest parking slot reservations.",
    },
    howItWorks: {
      en: "Reserve an eligible visitor bay ahead of arrival so guards direct guests cleanly.",
      hi: "अतिथि के आने से पहले पात्र विज़िटर बे बुक करें ताकि गार्ड सही जगह मार्गदर्शन कर सकें।",
      hinglish: "Guest aane se pehle eligible visitor bay reserve karein taaki guards sahi slot par guide karein.",
    },
    benefit: {
      en: "Conflict-free visitor parking without encroaching on resident slots.",
      hi: "निवासियों के स्लॉट घिरे बिना विवाद-मुक्त विज़िटर पार्किंग।",
      hinglish: "Resident slots occupy kiye bina conflict-free visitor parking.",
    },
  },
  {
    id: "soc-21",
    number: "21",
    group: { en: "Smart Parking", hi: "स्मार्ट पार्किंग", hinglish: "Smart Parking" },
    title: { en: "Parking Violations and Audit History", hi: "पार्किंग उल्लंघन और ऑडिट इतिहास", hinglish: "Parking Violations & Audit History" },
    problem: {
      en: "Repeat parking rule breaches lack documented evidence or follow-up history.",
      hi: "बार-बार पार्किंग नियम तोड़ने के मामलों में प्रमाण और फ़ॉलो-अप इतिहास नहीं होता।",
      hinglish: "Repeat parking rule breaches ka koi documented proof ya follow-up history nahi hoti.",
    },
    solution: {
      en: "Timestamped parking violation logging paired with resolution tracking and audit history.",
      hi: "समाधान ट्रैकिंग और ऑडिट इतिहास के साथ समय-स्टैम्प पार्किंग उल्लंघन लॉगिंग।",
      hinglish: "Resolution tracking aur audit history ke saath timestamped parking violation logging.",
    },
    howItWorks: {
      en: "Guards or admins log wrong-slot or unauthorized parking incidents linked to vehicle/slot records.",
      hi: "गार्ड या एडमिन वाहन/स्लॉट रिकॉर्ड से जोड़कर गलत पार्किंग घटनाएँ दर्ज करते हैं।",
      hinglish: "Guards ya admins vehicle/slot records se link karke wrong-slot ya unauthorized parking log karte hain.",
    },
    benefit: {
      en: "Fair, evidence-backed enforcement across the society.",
      hi: "पूरी सोसाइटी में निष्पक्ष और प्रमाण-आधारित नियम पालन।",
      hinglish: "Poori society mein fair aur evidence-backed enforcement.",
    },
  },
];

interface LocalizedSocietyView {
  id: "admin" | "resident" | "committee" | "guard";
  role: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
  focusModules: LocalizedList;
  sampleActions: { label: LocalizedText; meta: LocalizedText; badge: LocalizedText }[];
}

const SOCIETY_VIEWS: LocalizedSocietyView[] = [
  {
    id: "admin",
    role: { en: "Society Admin", hi: "सोसाइटी एडमिन", hinglish: "Society Admin" },
    headline: {
      en: "Full Complex Operations & Governance",
      hi: "संपूर्ण परिसर संचालन और गवर्नेंस",
      hinglish: "Full Complex Operations & Governance",
    },
    description: {
      en: "Onboard towers and flats, approve resident memberships, manage committee roles, enforce complaint SLAs, approve external service access, and audit parking.",
      hi: "टॉवर व फ़्लैट ऑनबोर्ड करें, निवासी सदस्यता स्वीकृत करें, कमेटी भूमिकाएँ सँभालें, शिकायत SLA लागू करें और पार्किंग ऑडिट करें।",
      hinglish: "Towers & flats onboard karein, resident memberships approve karein, committee roles manage karein, complaint SLAs chalayein aur parking audit karein.",
    },
    focusModules: {
      en: ["Membership Approvals", "Complaint SLAs", "Smart Parking Grid", "Guard Shifts"],
      hi: ["सदस्यता अनुमोदन", "शिकायत SLA", "स्मार्ट पार्किंग ग्रिड", "गार्ड शिफ़्ट"],
      hinglish: ["Membership Approvals", "Complaint SLAs", "Smart Parking Grid", "Guard Shifts"],
    },
    sampleActions: [
      {
        label: {
          en: "Approve Flat B-402 Resident Request",
          hi: "फ़्लैट B-402 निवासी अनुरोध स्वीकृत करें",
          hinglish: "Flat B-402 Resident Request Approve Karein",
        },
        meta: {
          en: "Owner Verification Attached",
          hi: "स्वामित्व प्रमाण संलग्न",
          hinglish: "Owner Verification Attached",
        },
        badge: { en: "Pending Review", hi: "समीक्षा लंबित", hinglish: "Pending Review" },
      },
      {
        label: {
          en: "Assign Lift Repair Ticket #CMP-104",
          hi: "लिफ़्ट मरम्मत टिकट #CMP-104 सौंपें",
          hinglish: "Lift Repair Ticket #CMP-104 Assign Karein",
        },
        meta: {
          en: "Target SLA: 4 hrs · Staff Assigned",
          hi: "लक्ष्य SLA: 4 घंटे · स्टाफ़ नियुक्त",
          hinglish: "Target SLA: 4 hrs · Staff Assigned",
        },
        badge: { en: "In Progress", hi: "प्रगति पर", hinglish: "In Progress" },
      },
      {
        label: {
          en: "Approve Verified Electrician Agency",
          hi: "सत्यापित इलेक्ट्रिकल एजेंसी को अनुमति दें",
          hinglish: "Verified Electrician Agency Approve Karein",
        },
        meta: {
          en: "Society Service Access Queue",
          hi: "सोसाइटी सेवा प्रवेश कतार",
          hinglish: "Society Service Access Queue",
        },
        badge: { en: "KYC Cleared", hi: "KYC पूर्ण", hinglish: "KYC Cleared" },
      },
    ],
  },
  {
    id: "resident",
    role: { en: "Resident", hi: "निवासी", hinglish: "Resident" },
    headline: {
      en: "Frictionless Everyday Living",
      hi: "सहज और व्यवस्थित दैनिक जीवन",
      hinglish: "Frictionless Everyday Living",
    },
    description: {
      en: "Read pinned RWA notices, vote on society polls, track complaint resolution, pre-approve guests, manage helper entry, and reserve visitor parking.",
      hi: "पिन किए गए RWA नोटिस पढ़ें, मतदान करें, शिकायत की स्थिति देखें, अतिथियों को पूर्व-स्वीकृति दें और गेस्ट पार्किंग बुक करें।",
      hinglish: "Pinned RWA notices padhein, polls mein vote karein, complaints track karein, guests pre-approve karein aur visitor parking reserve karein.",
    },
    focusModules: {
      en: ["Notices & Polls", "Complaint Tracker", "Visitor Pre-Approval", "Guest Parking"],
      hi: ["नोटिस व पोल", "शिकायत ट्रैकर", "विज़िटर पूर्व-स्वीकृति", "गेस्ट पार्किंग"],
      hinglish: ["Notices & Polls", "Complaint Tracker", "Visitor Pre-Approval", "Guest Parking"],
    },
    sampleActions: [
      {
        label: {
          en: "Vote: Weekend Solar Roof Maintenance Poll",
          hi: "मतदान: सप्ताहांत सोलर रूफ़ रखरखाव समय",
          hinglish: "Vote: Weekend Solar Roof Maintenance Poll",
        },
        meta: {
          en: "Closes Sunday 6:00 PM",
          hi: "रविवार शाम 6:00 बजे बंद",
          hinglish: "Closes Sunday 6:00 PM",
        },
        badge: { en: "Open Poll", hi: "खुला पोल", hinglish: "Open Poll" },
      },
      {
        label: {
          en: "Approve Delivery at Main Gate",
          hi: "मुख्य गेट पर डिलीवरी स्वीकृत करें",
          hinglish: "Main Gate Par Delivery Approve Karein",
        },
        meta: {
          en: "Grocery Package · Gate 1",
          hi: "ग्रॉसरी पैकेज · गेट 1",
          hinglish: "Grocery Package · Gate 1",
        },
        badge: { en: "At Gate", hi: "गेट पर", hinglish: "At Gate" },
      },
      {
        label: {
          en: "Reserve Guest Bay V-04 (2 hrs)",
          hi: "गेस्ट बे V-04 आरक्षित करें (2 घंटे)",
          hinglish: "Guest Bay V-04 Reserve Karein (2 hrs)",
        },
        meta: {
          en: "Basement Visitor Zone",
          hi: "बेसमेंट विज़िटर ज़ोन",
          hinglish: "Basement Visitor Zone",
        },
        badge: { en: "Booked", hi: "आरक्षित", hinglish: "Booked" },
      },
    ],
  },
  {
    id: "committee",
    role: { en: "Committee", hi: "कमेटी सदस्य", hinglish: "Committee" },
    headline: {
      en: "Transparent Leadership & Oversight",
      hi: "पारदर्शी नेतृत्व और निगरानी",
      hinglish: "Transparent Leadership & Oversight",
    },
    description: {
      en: "Collaborate on society circulars, review poll participation, audit document vaults, monitor open grievances, and coordinate community events.",
      hi: "सोसाइटी परिपत्र तैयार करें, मतदान भागीदारी देखें, डॉक्यूमेंट वॉल्ट जाँचें और खुली शिकायतों की निगरानी करें।",
      hinglish: "Society circulars par collaborate karein, poll participation review karein, document vaults aur open grievances monitor karein.",
    },
    focusModules: {
      en: ["Announcements", "Polls & Voting", "Document Vault", "Emergency Directory"],
      hi: ["सूचनाएँ", "मतदान", "डॉक्यूमेंट वॉल्ट", "आपातकालीन सूची"],
      hinglish: ["Announcements", "Polls & Voting", "Document Vault", "Emergency Directory"],
    },
    sampleActions: [
      {
        label: {
          en: "Publish Monsoon Drain Inspection Notice",
          hi: "मानसून ड्रेन निरीक्षण नोटिस प्रकाशित करें",
          hinglish: "Monsoon Drain Inspection Notice Publish Karein",
        },
        meta: {
          en: "Pinned Circular · All Towers",
          hi: "पिन किया गया परिपत्र · सभी टॉवर",
          hinglish: "Pinned Circular · All Towers",
        },
        badge: { en: "Published", hi: "प्रकाशित", hinglish: "Published" },
      },
      {
        label: {
          en: "Update Society AGM Minutes PDF",
          hi: "सोसाइटी AGM कार्यवृत्त PDF अपडेट करें",
          hinglish: "Society AGM Minutes PDF Update Karein",
        },
        meta: {
          en: "Document Vault · Governance Folder",
          hi: "डॉक्यूमेंट वॉल्ट · गवर्नेंस फ़ोल्डर",
          hinglish: "Document Vault · Governance Folder",
        },
        badge: { en: "Archived", hi: "संग्रहित", hinglish: "Archived" },
      },
      {
        label: {
          en: "Review Monthly Helpdesk SLA Summary",
          hi: "मासिक हेल्पडेस्क SLA सारांश जाँचें",
          hinglish: "Monthly Helpdesk SLA Summary Review Karein",
        },
        meta: {
          en: "Plumbing & Electrical Categories",
          hi: "प्लंबिंग व इलेक्ट्रिकल श्रेणियाँ",
          hinglish: "Plumbing & Electrical Categories",
        },
        badge: { en: "Audited", hi: "ऑडिटेड", hinglish: "Audited" },
      },
    ],
  },
  {
    id: "guard",
    role: { en: "Security Guard", hi: "सुरक्षा गार्ड", hinglish: "Security Guard" },
    headline: {
      en: "Fast Multi-Gate Entry & Shift Clarity",
      hi: "तेज़ मल्टी-गेट प्रवेश और शिफ़्ट स्पष्टता",
      hinglish: "Fast Multi-Gate Entry & Shift Clarity",
    },
    description: {
      en: "Operate a distraction-free gate console to check in visitors, log deliveries, verify domestic helpers, direct guest vehicles, and hand over shifts cleanly.",
      hi: "विज़िटर चेक-इन, डिलीवरी लॉग, घरेलू सहायक सत्यापन, गेस्ट वाहन मार्गदर्शन और शिफ़्ट हैंडओवर के लिए सरल गेट कंसोल।",
      hinglish: "Distraction-free gate console par visitors check-in, deliveries log, helpers verify, guest vehicles guide aur shift handover karein.",
    },
    focusModules: {
      en: ["Multi-Gate Log", "Visitor Check-In/Out", "Helper Attendance", "Parking Violations"],
      hi: ["मल्टी-गेट लॉग", "विज़िटर चेक-इन/आउट", "सहायक उपस्थिति", "पार्किंग उल्लंघन"],
      hinglish: ["Multi-Gate Log", "Visitor Check-In/Out", "Helper Attendance", "Parking Violations"],
    },
    sampleActions: [
      {
        label: {
          en: "Gate 1 Check-In: Guest for Flat A-201",
          hi: "गेट 1 चेक-इन: फ़्लैट A-201 के अतिथि",
          hinglish: "Gate 1 Check-In: Flat A-201 Ke Guest",
        },
        meta: {
          en: "Resident Ping Sent · Socket Live",
          hi: "निवासी को अलर्ट भेजा · लाइव",
          hinglish: "Resident Ping Sent · Socket Live",
        },
        badge: { en: "Awaiting Tap", hi: "प्रतीक्षारत", hinglish: "Awaiting Tap" },
      },
      {
        label: {
          en: "Verify Helper Pass: Morning Cook",
          hi: "सहायक पास सत्यापित करें: मॉर्निंग कुक",
          hinglish: "Helper Pass Verify: Morning Cook",
        },
        meta: {
          en: "Authorized for B-104, B-302",
          hi: "B-104, B-302 के लिए अधिकृत",
          hinglish: "Authorized for B-104, B-302",
        },
        badge: { en: "Cleared", hi: "स्वीकृत", hinglish: "Cleared" },
      },
      {
        label: {
          en: "Log Shift Handover — Morning to Evening",
          hi: "शिफ़्ट हैंडओवर दर्ज करें — सुबह से शाम",
          hinglish: "Shift Handover Log — Morning to Evening",
        },
        meta: {
          en: "Gate 1 & Service Gate Roster",
          hi: "गेट 1 व सर्विस गेट रोस्टर",
          hinglish: "Gate 1 & Service Gate Roster",
        },
        badge: { en: "Synced", hi: "सिंक्ड", hinglish: "Synced" },
      },
    ],
  },
];

export function getServicePartnerCapabilities(locale: Locale): SolutionCapability[] {
  return mapCapabilities(SERVICE_PARTNER_ITEMS, locale);
}

export function getSocietyCapabilities(locale: Locale): SolutionCapability[] {
  return mapCapabilities(SOCIETY_ITEMS, locale);
}

export function getSocietyWorkspaceViews(locale: Locale): SocietyWorkspaceView[] {
  return SOCIETY_VIEWS.map((v) => ({
    id: v.id,
    role: v.role[locale],
    headline: v.headline[locale],
    description: v.description[locale],
    focusModules: v.focusModules[locale],
    sampleActions: v.sampleActions.map((a) => ({
      label: a.label[locale],
      meta: a.meta[locale],
      badge: a.badge[locale],
    })),
  }));
}
