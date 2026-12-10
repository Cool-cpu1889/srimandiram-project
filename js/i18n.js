/* =========================================================
   SRIMANDIRAM MULTI-LANGUAGE & SEVA ENGINE (js/i18n.js)
   ========================================================= */

const TRANSLATIONS = {
  en: {
    "nav-home": "Home",
    "nav-temples": "Popular Temples",
    "nav-about": "About Us",
    "nav-contact": "Contact",
    "hero-title": "SriMandiram",
    "hero-subtitle": "immerse Technology & Predictive Tourism Informatics",
    "search-placeholder": "e.g., Somnath Temple",
    "btn-explore": "Search Temples",
    "timings-card": "Timings",
    "booking-card": "Pooja / Darshan",
    "festivals-card": "Festivals",
    "vr-card": "Virtual Reality",
    "crowd-card": "Live Crowd",
    "feat-booking-desc": "Book Flag Changing, All Daily Bhogs, Aartis & Special Pujas.",
    "about-title": "About SriMandiram",
    "about-lead": "Connecting Devotees with India's Spiritual Heritage",
    "about-body": "SriMandiram allows devotees to book authentic temple rituals, including all daily Bhogs, Dhwajarohan, Abhishek, and priority Darshan slots.",
    "pillar-timings": "Verified Timings",
    "pillar-booking": "Pooja & Darshan",
    "pillar-festivals": "Festival Guides",
    "pillar-crowd": "Live Crowd",
    "pillar-vr": "Virtual Reality Experience",
    "btn-view-schedule": "View Full Schedule",
    "btn-view-bookings": "Book Sevas",
    "btn-view-festivals": "View Festivals",
    "btn-book-now": "Book This Seva",
    "badge-daily-bookings": "Verified Rituals & Sevas",
    "about-temple-heading": "About the Temple",
    "address-heading": "Address",
    "experience-divinity-heading": "Experience Divinity",
    "experience-divinity-text": "Visit this sacred temple and immerse yourself in devotion and peace.",
    "btn-back-temples": "Back to Temples",
    "btn-back-overview": "Back to Temple Overview",
    "filter-all": "All Rituals",
    "filter-flag": "Dhwajarohan (Flag)",
    "filter-bhog": "Daily Bhogs",
    "filter-aarti": "Aarti Passes",
    "filter-puja": "Pooja & Abhishek",
    "filter-darshan": "VIP Darshan",
    "footer-rights": "© 2026 SriMandiram. All rights reserved."
  },
  gu: {
    "nav-home": "મુખ્ય પૃષ્ઠ",
    "nav-temples": "પ્રમુખ મંદિરો",
    "nav-about": "અમારા વિશે",
    "nav-contact": "સંપર્ક",
    "hero-title": "શ્રી મંદિરમ",
    "hero-subtitle": "આધ્યાત્મિક વારસો અને પ્રવાસન માહિતી",
    "search-placeholder": "દા.ત., સોમનાથ મંદિર",
    "btn-explore": "મંદિર શોધો",
    "timings-card": "સમય પત્રક",
    "booking-card": "પૂજા / દર્શન બુકિંગ",
    "festivals-card": "તહેવારો",
    "vr-card": "વર્ચ્યુઅલ દર્શન",
    "crowd-card": "લાઈવ ભીડ",
    "feat-booking-desc": "ધ્વજારોહણ, દૈનિક ૧૧ ભોગ, આરતી અને વિશેષ પૂજા બુકિંગ.",
    "about-title": "શ્રી મંદિરમ વિશે",
    "about-lead": "ભારતના આધ્યાત્મિક વારસા સાથે ભક્તોને જોડવું",
    "about-body": "શ્રી મંદિરમ ભક્તોને ધ્વજારોહણ, તમામ દૈનિક ભોગ, અભિષેક અને સુગમ દર્શન સ્લોટનું અધિકૃત બુકિંગ કરવાની સુવિધા આપે છે.",
    "pillar-timings": "ચકાસાયેલ સમયપત્રક",
    "pillar-booking": "પૂજા અને દર્શન",
    "pillar-festivals": "ઉત્સવ માર્ગદર્શિકા",
    "pillar-crowd": "લાઈવ ભીડ સ્થિતિ",
    "pillar-vr": "વર્ચ્યુઅલ દર્શન",
    "btn-view-schedule": "સંપૂર્ણ સમયપત્રક જુઓ",
    "btn-view-bookings": "સેવા બુક કરો",
    "btn-view-festivals": "તહેવારો જુઓ",
    "btn-book-now": "સેવા બુક કરો",
    "badge-daily-bookings": "માન્યતા પ્રાપ્ત મંદિર સેવાઓ",
    "about-temple-heading": "મંદિર વિશે",
    "address-heading": "સરનામું",
    "experience-divinity-heading": "દિવ્યતાનો અનુભવ કરો",
    "experience-divinity-text": "આ પવિત્ર મંદિરની મુલાકાત લો અને ભક્તિ તથા શાંતિનો અનુભવ કરો.",
    "btn-back-temples": "મંદિરોની સૂચિ પર પાછા જાઓ",
    "btn-back-overview": "મંદિર વિગત પર પાછા જાઓ",
    "filter-all": "બધી સેવાઓ",
    "filter-flag": "ધ્વજારોહણ",
    "filter-bhog": "દૈનિક ભોગ",
    "filter-aarti": "આરતી પાસ",
    "filter-puja": "પૂજા અને અભિષેક",
    "filter-darshan": "વીઆઈપી દર્શન",
    "footer-rights": "© 2026 શ્રી મંદિરમ. સર્વાધિકાર સુરક્ષિત."
  },
  hi: {
    "nav-home": "होम",
    "nav-temples": "प्रमुख मंदिर",
    "nav-about": "हमारे बारे में",
    "nav-contact": "संपर्क करें",
    "hero-title": "श्री मंदिरम",
    "hero-subtitle": "आध्यात्मिक धरोहर और पर्यटन सूचना प्रणाली",
    "search-placeholder": "जैसे, सोमनाथ मंदिर",
    "btn-explore": "मंदिर खोजें",
    "timings-card": "समय सारणी",
    "booking-card": "पूजा / दर्शन बुकिंग",
    "festivals-card": "त्योहार",
    "vr-card": "वर्चुअल दर्शन",
    "crowd-card": "लाइव भीड़",
    "feat-booking-desc": "ध्वजारोहण, दैनिक ११ भोग, आरती एवं विशेष पूजा बुकिंग।",
    "about-title": "श्री मंदिरम के बारे में",
    "about-lead": "भारत की पवित्र आध्यात्मिक धरोहर से जुड़ें",
    "about-body": "श्री मंदिरम भक्तों को ध्वजारोहण, दैनिक भोग, अभिषेक और सुगम दर्शन के प्रामाणिक अनुष्ठानों की बुकिंग की सुविधा देता है।",
    "pillar-timings": "सत्यापित समय",
    "pillar-booking": "पूजा और दर्शन",
    "pillar-festivals": "त्योहार मार्गदर्शिका",
    "pillar-crowd": "लाइव भीड़",
    "pillar-vr": "वर्चुअल दर्शन",
    "btn-view-schedule": "पूरा समय देखें",
    "btn-view-bookings": "सेवा बुक करें",
    "btn-view-festivals": "त्योहार देखें",
    "btn-book-now": "बुक करें",
    "badge-daily-bookings": "सत्यापित मंदिर सेवाएं",
    "about-temple-heading": "मंदिर के बारे में",
    "address-heading": "पता",
    "experience-divinity-heading": "दिव्यता का अनुभव करें",
    "experience-divinity-text": "इस पावन मंदिर के दर्शन करें और भक्ति एवं शांति में लीन हो जाएं।",
    "btn-back-temples": "मंदिरों की सूची पर वापस जाएं",
    "btn-back-overview": "मंदिर विवरण पर वापस जाएं",
    "filter-all": "सभी सेवाएं",
    "filter-flag": "ध्वजारोहण",
    "filter-bhog": "दैनिक भोग",
    "filter-aarti": "आरती पास",
    "filter-puja": "पूजा एवं अभिषेक",
    "filter-darshan": "वीआईपी दर्शन",
    "footer-rights": "© 2026 श्री मंदिरम। सर्वाधिकार सुरक्षित।"
  }
};

const LOCALIZED_TEMPLES = {
  en: {
    dwarkadhish: {
      name: "Shri Dwarkadhish Temple",
      location: "Dwarka, Gujarat",
      timings: "6:30 AM – 9:30 PM",
      about_text: "Shri Dwarkadhish Temple is a revered Char Dham pilgrimage site dedicated to Lord Krishna.",
      address: "Shri Dwarkadhish Temple, Dwarka, Gujarat 361335",
      booking_details: [
        { id: "dwk-flag-1", category: "Flag", title: "Morning Dhwajarohan Seva (Slot 1)", price: "₹5,100", time: "7:30 AM", description: "Ceremonial hoisting of the 52-yard sacred flag atop the spire.", benefits: "Pujari Sankalp + Sacred Flag Relic" },
        { id: "dwk-flag-2", category: "Flag", title: "Midday Dhwajarohan Seva (Slot 2)", price: "₹5,100", time: "10:30 AM", description: "Morning replacement of the sacred temple spire flag.", benefits: "Pujari Sankalp + Sacred Flag Relic" },
        { id: "dwk-flag-3", category: "Flag", title: "Afternoon Dhwajarohan Seva (Slot 3)", price: "₹5,100", time: "12:00 PM", description: "Afternoon replacement of the sacred spire flag.", benefits: "Pujari Sankalp + Sacred Flag Relic" },
        { id: "dwk-flag-4", category: "Flag", title: "Evening Twilight Dhwajarohan (Slot 4)", price: "₹5,100", time: "5:00 PM", description: "Twilight ceremonial changing of the divine flag.", benefits: "Pujari Sankalp + Sacred Flag Relic" },
        { id: "dwk-flag-5", category: "Flag", title: "Sandhya Dhwajarohan Seva (Slot 5)", price: "₹5,100", time: "6:30 PM", description: "Sunset flag replacement with bugle and conch.", benefits: "Pujari Sankalp + Sacred Flag Relic" },

        { id: "dwk-aarti-1", category: "Aarti", title: "Mangla Aarti Darshan Pass", price: "₹250", time: "6:30 AM", description: "First morning darshan marking the divine awakening of Lord Dwarkadhish.", benefits: "Priority Queue + Charan Amrit" },
        { id: "dwk-aarti-2", category: "Aarti", title: "Shringar Aarti Darshan Pass", price: "₹250", time: "10:30 AM", description: "Darshan following the royal adornment in silks and gems.", benefits: "Priority Queue + Adornment Flowers" },
        { id: "dwk-aarti-3", category: "Aarti", title: "Sandhya Aarti Darshan Pass", price: "₹250", time: "7:00 PM", description: "Evening twilight lamp ritual invoking divine grace.", benefits: "Priority Queue + Deep Prasad" },
        { id: "dwk-aarti-4", category: "Aarti", title: "Shayan Aarti Darshan Pass", price: "₹250", time: "8:30 PM", description: "Final night prayer lullaby before sanctum rest.", benefits: "Priority Queue + Night Prasad" },

        { id: "dwk-bhog-1", category: "Bhog", title: "Makhan Mishri Bhog Seva", price: "₹501", time: "7:30 AM", description: "Fresh churned butter and rock sugar offered to Bal Gopal.", benefits: "Blessed Makhan Prasad Box" },
        { id: "dwk-bhog-2", category: "Bhog", title: "Snan Bhog Seva", price: "₹501", time: "9:00 AM", description: "Dry fruits and refreshments offered following bathing.", benefits: "Dry Fruit Prasad Pack" },
        { id: "dwk-bhog-3", category: "Bhog", title: "Shringar Thal Bhog", price: "₹751", time: "10:00 AM", description: "Traditional sweets offered after royal shringar.", benefits: "Mithai Prasad Box" },
        { id: "dwk-bhog-4", category: "Bhog", title: "Gwal Bhog Seva", price: "₹501", time: "11:00 AM", description: "Commemorating Lord Krishna tending cows in Braj.", benefits: "Peda Prasad Pack" },
        { id: "dwk-bhog-5", category: "Bhog", title: "Maha Rajbhog Seva", price: "₹2,100", time: "11:30 AM", description: "Grand royal noon feast with 18+ satvik dishes.", benefits: "Complete Family Mahaprasad Thali" },
        { id: "dwk-bhog-6", category: "Bhog", title: "Uthapan Bhog Seva", price: "₹501", time: "5:00 PM", description: "Light evening fruits and sweets.", benefits: "Fruit & Meva Prasad" },
        { id: "dwk-bhog-7", category: "Bhog", title: "Bhog Sandhya Seva", price: "₹751", time: "6:00 PM", description: "Pre-twilight sacred food offering.", benefits: "Sanctum Sweets Box" },
        { id: "dwk-bhog-8", category: "Bhog", title: "Shayan Bhog Seva", price: "₹1,100", time: "8:00 PM", description: "Warm spiced saffron milk and light supper offering.", benefits: "Kesar Milk Prasad" },
        { id: "dwk-bhog-9", category: "Bhog", title: "Anosar Bhog Seva", price: "₹501", time: "9:00 PM", description: "Digestive betel leaf (Paan Beda) and aromatic herbs.", benefits: "Blessed Elaichi & Paan Prasad" },
        { id: "dwk-bhog-10", category: "Bhog", title: "Chappan Bhog Mahaseva", price: "₹5,100", time: "Special Booking", description: "56-delicacy culinary offering laid across the sanctum.", benefits: "Full 56-Bhog Hamper + Shawl" },
        { id: "dwk-bhog-11", category: "Bhog", title: "Kesar Chandan Snan Seva", price: "₹1,501", time: "Morning Special", description: "Offering Kashmiri saffron and sandalwood paste.", benefits: "Blessed Kesar Chandan Tilak" }
      ],
      festival_details: [{ name: "Janmashtami", timing_tithi: "Bhadrapada Krishna Ashtami" }]
    },

    somnath: {
      name: "Somnath Temple",
      location: "Veraval, Gujarat",
      timings: "6:00 AM – 9:30 PM",
      about_text: "The first among the twelve holy Jyotirlingas of Lord Shiva on the western Saurashtra coastline.",
      address: "Somnath Temple, Prabhas Patan, Veraval, Gujarat 362268",
      booking_details: [
        { id: "som-abhishek-1", category: "Pooja", title: "Someshwar Mahapuja & Jalabhishek", price: "₹501", time: "8:00 AM - 11:30 AM", description: "Vedic abhishek with Gangajal, milk, honey, and Bilva patra on the Jyotirlinga.", benefits: "Bilva Mala + Rudraksha Prasad" },
        { id: "som-abhishek-2", category: "Pooja", title: "Dwadash Jyotirlinga Rudrabhishek", price: "₹1,100", time: "9:00 AM", description: "Complete Sri Rudram recitation by 11 Vedic scholars inside the sanctum.", benefits: "Vedic Chanting + Ganga Jal Kit" },
        { id: "som-abhishek-3", category: "Pooja", title: "Char Prahar Maha Shiv Puja", price: "₹2,500", time: "4 Sessions (Full Day)", description: "Round-the-clock 4-session abhishek offering continuous peace and planetary grace.", benefits: "Special Shivalinga + Prasad" },
        { id: "som-aarti-1", category: "Aarti", title: "Prabhat (Mangla) Aarti Pass", price: "₹250", time: "7:00 AM", description: "First morning invocation of the oceanfront Jyotirlinga.", benefits: "Priority Entry + Bhasma Prasad" },
        { id: "som-aarti-2", category: "Aarti", title: "Madhyahna Aarti Pass", price: "₹250", time: "12:30 PM", description: "Midday prayer with sacred Conch and Ghanta sounds.", benefits: "Express Queue Access" },
        { id: "som-aarti-3", category: "Aarti", title: "Sandhya Maha Aarti Pass", price: "₹350", time: "7:00 PM", description: "Spectacular evening aarti overlooking the illuminated Arabian Sea.", benefits: "VIP Seating + Aarti Deep" },
        { id: "som-darshan-1", category: "Darshan", title: "VIP Priority Darshan Pass", price: "₹300", time: "Flexible Entry", description: "Skip the regular queue during peak hours for swift darshan.", benefits: "Fast-track Entry Gate" },
        { id: "som-bhog-1", category: "Bhog", title: "Somnath Mahabhog Seva", price: "₹1,100", time: "12:00 PM", description: "Noon meal offering to Lord Somnath followed by pilgrim prasad distribution.", benefits: "Mahaprasad Box for Family" }
      ],
      festival_details: [{ name: "Maha Shivratri", timing_tithi: "Phalguna Krishna Chaturdashi" }]
    },

    sarangpur: {
      name: "Saranpur Hanuman Temple",
      location: "Saranpur, Gujarat",
      timings: "5:30 AM – 9:00 PM",
      about_text: "Shree Kashtbhanjan Dev Hanumanji Temple is revered for removing distress and negative influences.",
      address: "Shree Kashtbhanjan Dev Hanumanji Temple, Sarangpur, Botad, Gujarat 364730",
      booking_details: [
        { id: "sar-puja-1", category: "Pooja", title: "Kashtbhanjan Maruti Yagna", price: "₹1,100", time: "8:00 AM", description: "Sacred fire oblation with 108 Hanuman Chalisa recitations for distress removal.", benefits: "Raksha Sutra + Sindoor Tilak" },
        { id: "sar-puja-2", category: "Pooja", title: "Taila Abhishek Seva (Mustard Oil)", price: "₹250", time: "Morning / Evening", description: "Traditional oil and pure sindoor offering on Tuesdays and Saturdays.", benefits: "Sanctified Mustard Oil Flask" },
        { id: "sar-aarti-1", category: "Aarti", title: "Mangla Aarti Darshan Pass", price: "₹150", time: "5:30 AM", description: "Early morning awakening prayer conferring immense willpower and courage.", benefits: "Ladoo Prasad Pack" },
        { id: "sar-aarti-2", category: "Aarti", title: "Sandhya Maha Aarti Pass", price: "₹200", time: "6:30 PM", description: "Grand evening aarti with thousands chanting the Hanuman Chalisa.", benefits: "Express Darshan Entry" },
        { id: "sar-bhog-1", category: "Bhog", title: "Sukhdi & Bundi Mahabhog", price: "₹501", time: "11:30 AM", description: "Traditional pure desi ghee Sukhdi offering presented directly to Kashtbhanjan Dev.", benefits: "1 kg Blessed Sukhdi Box" },
        { id: "sar-darshan-1", category: "Darshan", title: "Shringar Darshan VIP Pass", price: "₹250", time: "7:00 AM - 10:00 AM", description: "Special viewing of the diamond and gold adorned crown of the deity.", benefits: "Direct Sanctum Corridor Entry" }
      ],
      festival_details: [{ name: "Hanuman Jayanti", timing_tithi: "Chaitra Purnima" }]
    },

    ambaji: {
      name: "Ambaji Temple",
      location: "Banaskantha, Gujarat",
      timings: "5:00 AM – 9:30 PM",
      about_text: "Ambaji is one of the 51 Shakti Peethas honoring the heart of Goddess Sati through the Viso Yantra.",
      address: "Ambaji Temple, Gabbar Hill, Banaskantha, Gujarat 385110",
      booking_details: [
        { id: "amb-puja-1", category: "Pooja", title: "Chandi Path & Kumkum Archana", price: "₹751", time: "8:30 AM", description: "Special sacred red Kumkum adoration invoking family health and auspiciousness.", benefits: "Mataji Chunari + Sindoor Kit" },
        { id: "amb-puja-2", category: "Pooja", title: "Viso Yantra Suvarna Puja", price: "₹1,501", time: "10:00 AM", description: "Special Vedic worship performed before the sacred golden Viso Yantra.", benefits: "Blessed Yantra Card + Meva" },
        { id: "amb-aarti-1", category: "Aarti", title: "Mangla Shakti Aarti Pass", price: "₹200", time: "7:30 AM", description: "Morning divine feminine invocation at dawn.", benefits: "Express Queue Access" },
        { id: "amb-aarti-2", category: "Aarti", title: "Sandhya Deep Aarti Pass", price: "₹200", time: "7:00 PM", description: "Evening 108-wick lamp worship in the main chowk.", benefits: "Sanctified Deep Prasad" },
        { id: "amb-bhog-1", category: "Bhog", title: "Rajbhog Mohanthal Seva", price: "₹501", time: "12:00 PM", description: "Famous Ambaji pure-ghee Mohanthal offering.", benefits: "Fresh Mohanthal Prasad Box" },
        { id: "amb-darshan-1", category: "Darshan", title: "Gabbar Parikrama & Ropeway VIP Pass", price: "₹350", time: "Flexible", description: "Fast-track ropeway ride and priority darshan at the holy hilltop flame.", benefits: "Ropeway Both Ways + VIP Entry" }
      ],
      festival_details: [{ name: "Bhadarvi Poonam", timing_tithi: "Bhadrapada Purnima" }]
    },

    nageshwar: {
      name: "Nageshwar Jyotirling",
      location: "Dwarka, Gujarat",
      timings: "3:00 AM – 11:00 PM",
      about_text: "Nageshwar Jyotirlinga represents Lord Shiva as the dispeller of all poisons and earthly harms.",
      address: "Nageshwar Temple, Dahegam, Dwarka, Gujarat 361345",
      booking_details: [
        { id: "nag-abhishek-1", category: "Pooja", title: "Laghurudra Panchamrit Abhishek", price: "₹501", time: "7:00 AM - 12:00 PM", description: "Devotees personally enter the underground chamber to pour milk, honey, and holy water.", benefits: "Bhasma Prasad + Bilva Patra" },
        { id: "nag-abhishek-2", category: "Pooja", title: "1008 Bilva Patra Sahasranama Archana", price: "₹1,001", time: "9:30 AM", description: "Continuous offering of 1008 fresh bilva leaves chanted with Shiva Sahasranama.", benefits: "Blessed Silver Bel Patra + Prasad" },
        { id: "nag-puja-1", category: "Pooja", title: "Kalsarp & Rahu-Ketu Dosh Nivaran", price: "₹1,500", time: "10:30 AM (2 Hours)", description: "Vedic remedial ceremony by certified priests for overcoming obstacles.", benefits: "Puja Certificate + Energized Yantra" },
        { id: "nag-aarti-1", category: "Aarti", title: "Bhasma & Mangla Aarti Entry", price: "₹250", time: "6:00 AM", description: "Sacred morning Bhasma offering ritual.", benefits: "Sanctum Entry + Bhasma Tilak" },
        { id: "nag-aarti-2", category: "Aarti", title: "Sandhya Aarti Pass", price: "₹200", time: "7:30 PM", description: "Evening lamp adoration around the Jyotirlinga.", benefits: "Express Queue" },
        { id: "nag-darshan-1", category: "Darshan", title: "Jalabhishek VIP Darshan Pass", price: "₹250", time: "Flexible", description: "Direct sanctum queue access.", benefits: "Direct Sanctum Queue" }
      ],
      festival_details: [{ name: "Maha Shivratri", timing_tithi: "Phalguna Krishna Chaturdashi" }]
    }
  },

  gu: {
    dwarkadhish: {
      name: "શ્રી દ્વારકાધીશ મંદિર",
      location: "દ્વારકા, ગુજરાત",
      timings: "૬:૩૦ AM – ૯:૩૦ PM",
      about_text: "ભગવાન શ્રીકૃષ્ણને સમર્પિત ચાર ધામોમાંનું એક પરમ પવિત્ર યાત્રાધામ.",
      address: "શ્રી દ્વારકાધીશ મંદિર, દ્વારકા, ગુજરાત ૩૬૧૩૩૫",
      booking_details: [
        { id: "dwk-flag-1", category: "Flag", title: "પ્રાતઃકાળ ધ્વજારોહણ સેવા (સ્લોટ ૧)", price: "₹૫,૧૦૦", time: "૭:૩૦ AM", description: "મંદિરના શિખર પર બાવન ગજની પવિત્ર ધ્વજા ચડાવવાનો દિવ્ય લહાવો.", benefits: "પૂજારી સંકલ્પ + પવિત્ર ધ્વજા વસ્ત્ર" },
        { id: "dwk-flag-2", category: "Flag", title: "સવાર ધ્વજારોહણ સેવા (સ્લોટ ૨)", price: "₹૫,૧૦૦", time: "૧૦:૩૦ AM", description: "પરિવારના મનોરથ અર્થે ધ્વજા પૂજન અને આરોહણ.", benefits: "પૂજારી સંકલ્પ + પવિત્ર ધ્વજા વસ્ત્ર" },
        { id: "dwk-flag-3", category: "Flag", title: "બપોર ધ્વજારોહણ સેવા (સ્લોટ ૩)", price: "₹૫,૧૦૦", time: "૧૨:૦૦ PM", description: "બપોરના સમયે શિખર ધ્વજા બદલવાની વિધિ.", benefits: "પૂજારી સંકલ્પ + પવિત્ર ધ્વજા વસ્ત્ર" },
        { id: "dwk-flag-4", category: "Flag", title: "સાંજ ધ્વજારોહણ સેવા (સ્લોટ ૪)", price: "₹૫,૧૦૦", time: "૫:૦૦ PM", description: "સૂર્યાસ્ત પૂર્વે પવિત્ર ધ્વજારોહણ વિધિ.", benefits: "પૂજારી સંકલ્પ + પવિત્ર ધ્વજા વસ્ત્ર" },
        { id: "dwk-flag-5", category: "Flag", title: "સંધ્યા ધ્વજારોહણ સેવા (સ્લોટ ૫)", price: "₹૫,૧૦૦", time: "૬:૩૦ PM", description: "શંખનાદ અને મંત્રોચ્ચાર સાથે સંધ્યાકાળની ધ્વજા પૂજા.", benefits: "પૂજારી સંકલ્પ + પવિત્ર ધ્વજા વસ્ત્ર" },

        { id: "dwk-aarti-1", category: "Aarti", title: "મંગળા આરતી દર્શન પાસ", price: "₹૨૫૦", time: "૬:૩૦ AM", description: "ઠાકોરજીના પ્રાતઃકાળ પ્રથમ જાગરણ દર્શન.", benefits: "અગ્રતા કતાર + ચરણામૃત" },
        { id: "dwk-aarti-2", category: "Aarti", title: "શૃંગાર આરતી દર્શન પાસ", price: "₹૨૫૦", time: "૧૦:૩૦ AM", description: "રાજવી વસ્ત્રો અને આભૂષણોના અલૌકિક દર્શન.", benefits: "અગ્રતા કતાર + પ્રસાદી પુષ્પ" },
        { id: "dwk-aarti-3", category: "Aarti", title: "સંધ્યા આરતી દર્શન પાસ", price: "₹૨૫૦", time: "૭:૦૦ PM", description: "દીપમાળા અને શંખનાદ સાથે સંધ્યા આરતી.", benefits: "અગ્રતા કતાર + દીપ પ્રસાદ" },
        { id: "dwk-aarti-4", category: "Aarti", title: "શયન આરતી દર્શન પાસ", price: "₹૨૫૦", time: "૮:૩૦ PM", description: "રાત્રિ શયન પૂર્વેની શાંત લોરી પ્રાર્થના.", benefits: "અગ્રતા કતાર + રાત્રિ પ્રસાદ" },

        { id: "dwk-bhog-1", category: "Bhog", title: "માખણ મિશ્રી ભોગ સેવા", price: "₹૫૦૧", time: "૭:૩૦ AM", description: "તાજું માખણ અને સાકરનો ઠાકોરજીને ભોગ.", benefits: "માખણ પ્રસાદ બોક્સ" },
        { id: "dwk-bhog-2", category: "Bhog", title: "સ્નાન ભોગ સેવા", price: "₹૫૦૧", time: "૯:૦૦ AM", description: "સ્નાન વિધિ બાદ સુકામેવાનો ભોગ.", benefits: "ડ્રાય ફ્રૂટ પ્રસાદ" },
        { id: "dwk-bhog-3", category: "Bhog", title: "શૃંગાર થાળ ભોગ", price: "₹૭૫૧", time: "૧૦:૦૦ AM", description: "શૃંગાર બાદ પરંપરાગત મિષ્ઠાન થાળ.", benefits: "મિષ્ઠાન પ્રસાદ" },
        { id: "dwk-bhog-4", category: "Bhog", title: "ગ્વાલ ભોગ સેવા", price: "₹૫૦૧", time: "૧૧:૦૦ AM", description: "ગ્વાલ સખાઓ સાથે ગૌચારણ લીલા સ્મૃતિ ભોગ.", benefits: "પેંડા પ્રસાદ" },
        { id: "dwk-bhog-5", category: "Bhog", title: "મહા રાજભોગ સેવા", price: "₹૨,૧૦૦", time: "૧૧:૩૦ AM", description: "૧૮+ સાત્વિક વાનગીઓનો ભવ્ય બપોરનો રાજભોગ.", benefits: "સંપૂર્ણ પરિવાર મહાપ્રસાદ થાળી" },
        { id: "dwk-bhog-6", category: "Bhog", title: "ઉત્થાપન ભોગ સેવા", price: "₹૫૦૧", time: "૫:૦૦ PM", description: "સાંજના સમયે ફળ અને હળવા ભોગનું અર્પણ.", benefits: "ફળ અને મેવા પ્રસાદ" },
        { id: "dwk-bhog-7", category: "Bhog", title: "સંધ્યા ભોગ સેવા", price: "₹૭૫૧", time: "૬:૦૦ PM", description: "સંધ્યા આરતી પૂર્વેનો નૈવેદ્ય થાળ.", benefits: "મંદિર મિષ્ઠાન બોક્સ" },
        { id: "dwk-bhog-8", category: "Bhog", title: "શયન ભોગ સેવા", price: "₹૧,૧૦૦", time: "૮:૦૦ PM", description: "કેસરયુક્ત દૂધ અને મનોરથ ભોગ.", benefits: "કેસર દૂધ પ્રસાદ" },
        { id: "dwk-bhog-9", category: "Bhog", title: "અનોસર પાન બીડા ભોગ", price: "₹૫૦૧", time: "૯:૦૦ PM", description: "સુગંધિત ઈલાયચી અને પાન બીડા ભોગ.", benefits: "પવિત્ર મુખવાસ પ્રસાદ" },
        { id: "dwk-bhog-10", category: "Bhog", title: "છપ્પન ભોગ મહાસેવા", price: "₹૫,૧૦૦", time: "વિશેષ બુકિંગ", description: "૫૬ દિવ્ય વાનગીઓનો સમગ્ર ગર્ભગૃહમાં સજાવટ સાથે ભોગ.", benefits: "છપ્પન ભોગ હેમ્પર + શાલ" },
        { id: "dwk-bhog-11", category: "Bhog", title: "કેસર ચંદન સ્નાન સેવા", price: "₹૧,૫૦૧", time: "વિશેષ સવાર", description: "શુદ્ધ કાશ્મીરી કેસર અને ચંદન વડે સ્નાન વિધિ.", benefits: "કેસર ચંદન તિલક પ્રસાદ" }
      ],
      festival_details: [{ name: "જન્માષ્ટમી", timing_tithi: "શ્રાવણ વદ આઠમ" }]
    },
    somnath: {
      name: "સોમનાથ મંદિર",
      location: "વેરાવળ, ગુજરાત",
      timings: "૬:૦૦ AM – ૯:૩૦ PM",
      about_text: "ભગવાન શિવના ૧૨ જ્યોતિર્લિંગોમાં પ્રથમ જ્યોતિર્લિંગ.",
      address: "સોમનાથ મંદિર, પ્રભાસ પાટણ, વેરાવળ, ગુજરાત ૩૬૨૨૬૮",
      booking_details: [
        { id: "som-abhishek-1", category: "Pooja", title: "સોમેશ્વર મહાપૂજા અને જળાભિષેક", price: "₹૫૦૧", time: "૮:૦૦ AM - ૧૧:૩૦ AM", description: "ગંગાજળ, દૂધ, મધ અને બિલ્વપત્ર વડે શાસ્ત્રોક્ત અભિષેક.", benefits: "બિલ્વ માળા + રુદ્રાક્ષ પ્રસાદ" },
        { id: "som-abhishek-2", category: "Pooja", title: "દ્વાદશ જ્યોતિર્લિંગ રુદ્રાભિષેક", price: "₹૧,૧૦૦", time: "૯:૦૦ AM", description: "૧૧ વેદપાઠી બ્રાહ્મણો દ્વારા શ્રી રુદ્રમ પાઠ.", benefits: "ગંગાજળ કિટ + રુદ્રાક્ષ" },
        { id: "som-aarti-3", category: "Aarti", title: "સંધ્યા મહા આરતી પાસ", price: "₹૩૫૦", time: "૭:૦૦ PM", description: "સમુદ્ર કિનારે ડમરુના નાદ સાથે સંધ્યા આરતી દર્શન.", benefits: "વીઆઈપી બેઠક + દીપ પ્રસાદ" },
        { id: "som-darshan-1", category: "Darshan", title: "વીઆઈપી ઝડપી દર્શન પાસ", price: "₹૩૦૦", time: "ગમે ત્યારે", description: "કતાર વગર સરળ જ્યોતિર્લિંગ દર્શન.", benefits: "ડાયરેક્ટ એન્ટ્રી ગેટ" },
        { id: "som-bhog-1", category: "Bhog", title: "સોમનાથ મહાભોગ સેવા", price: "₹૧,૧૦૦", time: "૧૨:૦૦ PM", description: "મધ્યાહ્ન થાળ ભોગ અર્પણ.", benefits: "મહાપ્રસાદ થાળી" }
      ],
      festival_details: [{ name: "મહા શિવરાત્રી", timing_tithi: "મહા વદ ચૌદશ" }]
    },
    sarangpur: {
      name: "સાળંગપુર હનુમાનજી મંદિર",
      location: "સાળંગપુર, ગુજરાત",
      timings: "૫:૩૦ AM – ૯:૦૦ PM",
      about_text: "કષ્ટભંજન દેવ હનુમાનજી મંદિર ભક્તોના સંકટો દૂર કરવા પ્રસિદ્ધ છે.",
      address: "શ્રી કષ્ટભંજન દેવ મંદિર, સાળંગપુર, બોટાદ, ગુજરાત ૩૬૪૭૩૦",
      booking_details: [
        { id: "sar-puja-1", category: "Pooja", title: "કષ્ટભંજન મારુતિ યજ્ઞ", price: "₹૧,૧૦૦", time: "૮:૦૦ AM", description: "૧૦૮ હનુમાન ચાલીસા આહૂતિ સાથે પવિત્ર સંકટ નિવારણ યજ્ઞ.", benefits: "રક્ષા સૂત્ર + સિંદૂર પ્રસાદ" },
        { id: "sar-puja-2", category: "Pooja", title: "તૈલાભિષેક સેવા (તેલ અને સિંદૂર)", price: "₹૨૫૦", time: "મંગળ / શનિ", description: "શુદ્ધ સરસવનું તેલ અને સિંદૂર અર્પણ સેવા.", benefits: "પવિત્ર રક્ષા કવચ + લાડુ પ્રસાદ" },
        { id: "sar-aarti-1", category: "Aarti", title: "મંગળા આરતી દર્શન પાસ", price: "₹૧૫૦", time: "૫:૩૦ AM", description: "પ્રાતઃકાળ જાગરણ આરતી.", benefits: "લાડુ પ્રસાદ બોક્સ" },
        { id: "sar-aarti-2", category: "Aarti", title: "સંધ્યા મહા આરતી પાસ", price: "₹૨૦૦", time: "૬:૩૦ PM", description: "સાંજની ભવ્ય દીપ આરતી.", benefits: "ઝડપી પ્રવેશ" },
        { id: "sar-bhog-1", category: "Bhog", title: "સુખડી અને બુંદી મહાભોગ", price: "₹૫૦૧", time: "૧૧:૩૦ AM", description: "શુદ્ધ ઘીની સુખડીનો ઠાકોરજીને ભોગ.", benefits: "૧ કિલો સુખડી પ્રસાદ બોક્સ" },
        { id: "sar-darshan-1", category: "Darshan", title: "શૃંગાર દર્શન વીઆઈપી પાસ", price: "₹૨૫૦", time: "૭:૦૦ AM", description: "સુવર્ણ મુગટ શૃંગારના વિશિષ્ટ દર્શન.", benefits: "વીઆઈપી કતાર પ્રવેશ" }
      ],
      festival_details: [{ name: "હનુમાન જયંતિ", timing_tithi: "ચૈત્ર સુદ પૂનમ" }]
    },
    ambaji: {
      name: "અંબાજી મંદિર",
      location: "બનાસકાંઠા, ગુજરાત",
      timings: "૫:૦૦ AM – ૯:૩૦ PM",
      about_text: "ગુજરાતનું પરમ પવિત્ર શક્તિપીઠ જ્યાં વિસો યંત્ર પૂજાય છે.",
      address: "અંબાજી મંદિર, ગબ્બર હિલ, બનાસકાંઠા, ગુજરાત ૩૮૫૧૧૦",
      booking_details: [
        { id: "amb-puja-1", category: "Pooja", title: "ચંડી પાઠ અને કંકુ અર્ચના", price: "₹૭૫૧", time: "૮:૩૦ AM", description: "મા અંબાના ચરણોમાં સુખ-શાંતિ અર્થે કંકુ પૂજા.", benefits: "માતાજીની ચૂંદડી + કંકુ પ્રસાદ" },
        { id: "amb-puja-2", category: "Pooja", title: "વિસો યંત્ર સુવર્ણ પૂજા", price: "₹૧,૫૦૧", time: "૧૦:૦૦ AM", description: "પવિત્ર વિસો યંત્ર સમક્ષ વિશેષ પૂજન.", benefits: "યંત્ર ફોટો + સુકામેવો" },
        { id: "amb-aarti-1", category: "Aarti", title: "મંગળા શક્તિ આરતી પાસ", price: "₹૨૦૦", time: "૭:૩૦ AM", description: "સવારની શક્તિ જાગરણ આરતી.", benefits: "ઝડપી પ્રવેશ" },
        { id: "amb-bhog-1", category: "Bhog", title: "રાજભોગ મોહનથાળ સેવા", price: "₹૫૦૧", time: "૧૨:૦૦ PM", description: "વિશ્વપ્રસિદ્ધ અંબાજી મોહનથાળ ભોગ અર્પણ.", benefits: "મોહનથાળ પ્રસાદ બોક્સ" },
        { id: "amb-darshan-1", category: "Darshan", title: "ગબ્બર પરિક્રમા અને રોપવે પાસ", price: "₹૩૫૦", time: "ગમે ત્યારે", description: "રોપવે મુસાફરી સાથે અખંડ જ્યોતના ઝડપી દર્શન.", benefits: "રોપવે પાસ + વીઆઈપી એન્ટ્રી" }
      ],
      festival_details: [{ name: "ભાદરવી પૂનમ", timing_tithi: "ભાદરવા સુદ પૂનમ" }]
    },
    nageshwar: {
      name: "નાગેશ્વર જ્યોતિર્લિંગ",
      location: "દ્વારકા, ગુજરાત",
      timings: "૩:૦૦ AM – ૧૧:૦૦ PM",
      about_text: "વિષ અને ભય હરનાર ભગવાન શિવનું જ્યોતિર્લિંગ સ્વરૂપ.",
      address: "નાગેશ્વર મંદિર, દહેગામ, દ્વારકા, ગુજરાત ૩૬૧૩૪૫",
      booking_details: [
        { id: "nag-abhishek-1", category: "Pooja", title: "લઘુરુદ્ર પંચામૃત જળાભિષેક", price: "₹૫૦૧", time: "૭:૦૦ AM - ૧૨:૦૦ PM", description: "ગર્ભગૃહમાં જઈને જ્યોતિર્લિંગ પર પંચામૃત દૂધ અને જળ અર્પણ.", benefits: "ભસ્મ પ્રસાદ + બિલ્વપત્ર" },
        { id: "nag-abhishek-2", category: "Pooja", title: "૧૦૦૮ બિલ્વપત્ર સહસ્રનામ અર્ચના", price: "₹૧,૦૦૧", time: "૯:૩૦ AM", description: "૧૦૦૮ તાજા બિલીપત્ર શિવ સહસ્રનામ સાથે અર્પણ.", benefits: "ચાંદીનું બીલીપત્ર + પ્રસાદ" },
        { id: "nag-puja-1", category: "Pooja", title: "કાળસર્પ અને રાહુ-કેતુ દોષ નિવારણ", price: "₹૧,૫૦૦", time: "૧૦:૩૦ AM", description: "વેદપાઠી બ્રાહ્મણો દ્વારા કાળસર્પ દોષ શાંતિ વિધિ.", benefits: "પૂજા પ્રમાણપત્ર + યંત્ર" },
        { id: "nag-aarti-1", category: "Aarti", title: "ભસ્મ અને મંગળા આરતી પ્રવેશ", price: "₹૨૫૦", time: "૬:૦૦ AM", description: "સવારની પવિત્ર ભસ્મ આરતી.", benefits: "ગર્ભગૃહ પ્રવેશ + ભસ્મ" },
        { id: "nag-darshan-1", category: "Darshan", title: "જળાભિષેક વીઆઈપી દર્શન પાસ", price: "₹૨૫૦", time: "ગમે ત્યારે", description: "કતાર વિના ગર્ભગૃહમાં પ્રવેશ.", benefits: "અગ્રતા પ્રવેશ" }
      ],
      festival_details: [{ name: "મહા શિવરાત્રી", timing_tithi: "મહા વદ ચૌદશ" }]
    }
  },

  hi: {
    dwarkadhish: {
      name: "श्री द्वारकाधीश मंदिर",
      location: "द्वारका, गुजरात",
      timings: "६:३० AM – ९:३० PM",
      about_text: "भगवान श्रीकृष्ण को समर्पित चार धामों में से एक प्रमुख तीर्थ।",
      address: "श्री द्वारकाधीश मंदिर, द्वारका, गुजरात ३६૧३३५",
      booking_details: [
        { id: "dwk-flag-1", category: "Flag", title: "प्रातः ध्वजारोहण सेवा (स्लॉट १)", price: "₹५,१००", time: "७:३० AM", description: "शिखर पर ५२ गज की पावन ध्वजा फहराने का अनुष्ठान।", benefits: "पुजारी संकल्प + पावन ध्वजा वस्त्र" },
        { id: "dwk-flag-2", category: "Flag", title: "सुबह ध्वजारोहण सेवा (स्लॉट २)", price: "₹५,१००", time: "१०:३० AM", description: "परिवार के कल्याण हेतु शिखर ध्वजा पूजा।", benefits: "पुजारी संकल्प + पावन ध्वजा वस्त्र" },
        { id: "dwk-flag-3", category: "Flag", title: "दोपहर ध्वजारोहण सेवा (स्लॉट ३)", price: "₹५,१००", time: "१२:०० PM", description: "दोपहर की पावन ध्वजारोहण विधि।", benefits: "पुजारी संकल्प + पावन ध्वजा वस्त्र" },
        { id: "dwk-flag-4", category: "Flag", title: "संध्या ध्वजारोहण सेवा (स्लॉट ४)", price: "₹५,१००", time: "५:०० PM", description: "गोधूलि वेला में ध्वजारोहण अनुष्ठान।", benefits: "पुजारी संकल्प + पावन ध्वजा वस्त्र" },
        { id: "dwk-flag-5", category: "Flag", title: "सांध्य ध्वजारोहण सेवा (स्लॉट ५)", price: "₹५,१००", time: "६:३० PM", description: "शंख ध्वनि के साथ सूर्यास्त ध्वजा परिवर्तन।", benefits: "पुजारी संकल्प + पावन ध्वजा वस्त्र" },

        { id: "dwk-aarti-1", category: "Aarti", title: "मंगला आरती दर्शन पास", price: "₹२५०", time: "६:३० AM", description: "भगवान के जागरण का प्रथम दर्शन।", benefits: "प्राथमिकता कतार + चरणामृत" },
        { id: "dwk-aarti-2", category: "Aarti", title: "शृंगार आरती दर्शन पास", price: "₹२५०", time: "१०:३० AM", description: "राजसी वस्त्रों और आभूषणों के दर्शन।", benefits: "प्राथमिकता कतार + प्रसाद पुष्प" },
        { id: "dwk-aarti-3", category: "Aarti", title: "संध्या आरती दर्शन पास", price: "₹२५०", time: "७:०० PM", description: "भव्य दीपमाला संध्या आरती दर्शन।", benefits: "प्राथमिकता कतार + दीप प्रसाद" },
        { id: "dwk-aarti-4", category: "Aarti", title: "शयन आरती दर्शन पास", price: "₹२५०", time: "૮:३० PM", description: "रात्रि विश्राम पूर्व की लोरी प्रार्थना।", benefits: "प्राथमिकता कतार + रात्रि प्रसाद" },

        { id: "dwk-bhog-1", category: "Bhog", title: "माखन मिश्री भोग सेवा", price: "₹५०૧", time: "७:३० AM", description: "ताजा मक्खन और मिश्री का बाल गोपाल को भोग।", benefits: "माखन प्रसाद बॉक्स" },
        { id: "dwk-bhog-2", category: "Bhog", title: "स्नान भोग सेवा", price: "₹५०૧", time: "९:०० AM", description: "स्नान के उपरांत सूखे मेवों का भोग।", benefits: "मेवा प्रसाद पैकेट" },
        { id: "dwk-bhog-3", category: "Bhog", title: "शृंगार थाल भोग", price: "₹७५१", time: "१०:०० AM", description: "शृंगार उपरांत परंपरागत मिठाइयों का भोग।", benefits: "मिठाई प्रसाद" },
        { id: "dwk-bhog-4", category: "Bhog", title: "ग्वाल भोग सेवा", price: "₹५०૧", time: "११:०० AM", description: "ग्वालबालों संग गऊचारण लीला स्मृति भोग।", benefits: "पेड़ा प्रसाद" },
        { id: "dwk-bhog-5", category: "Bhog", title: "महा राजभोग सेवा", price: "₹२,१००", time: "११:३० AM", description: "१८+ सात्विक व्यंजनों का भव्य दोपहर राजभोग।", benefits: "संपूर्ण परिवार महाप्रसाद थाली" },
        { id: "dwk-bhog-6", category: "Bhog", title: "उत्थापन भोग सेवा", price: "₹५०૧", time: "૫:०० PM", description: "सायंकाल जागरण के समय फलों का भोग।", benefits: "फल एवं मेवा प्रसाद" },
        { id: "dwk-bhog-7", category: "Bhog", title: "संध्या भोग सेवा", price: "₹७५१", time: "૬:०० PM", description: "संध्या आरती पूर्व का नैवेद्य भोग।", benefits: "मिष्ठान्न डिब्बा" },
        { id: "dwk-bhog-8", category: "Bhog", title: "शयन भोग सेवा", price: "₹૧,૧००", time: "૮:०० PM", description: "रात्रि विश्राम हेतु केसर दूध और सुस्वादु भोग।", benefits: "केसरिया दूध प्रसाद" },
        { id: "dwk-bhog-9", category: "Bhog", title: "अनोसर पान बीड़ा भोग", price: "₹५०૧", time: "९:०० PM", description: "सुगंधित इलायची और मीठा पान बीड़ा भोग।", benefits: "पावन मुखवास प्रसाद" },
        { id: "dwk-bhog-10", category: "Bhog", title: "छप्पन भोग महासेवा", price: "₹५,૧००", time: "विशेष बुकिंग", description: "५६ दिव्य पकवानों का गर्भगृह में भव्य भोग।", benefits: "छप्पन भोग हैंपर + दुपट्टा" },
        { id: "dwk-bhog-11", category: "Bhog", title: "केसर चंदन स्नान सेवा", price: "₹૧,૫०૧", time: "प्रातः विशेष", description: "कश्मीरी केसर एवं चंदन लेपन महाभिषेक।", benefits: "केसरिया चंदन तिलक" }
      ],
      festival_details: [{ name: "जन्माष्टमी", timing_tithi: "भाद्रपद कृष्ण अष्टमी" }]
    },
    somnath: {
      name: "सोमनाथ मंदिर",
      location: "वेरावल, गुजरात",
      timings: "६:०० AM – ९:३० PM",
      about_text: "भगवान शिव का प्रथम द्वादश ज्योतिर्लिंग।",
      address: "सोमनाथ मंदिर, प्रभास पाटन, वेरावल, गुजरात ३६૨૨૬૮",
      booking_details: [
        { id: "som-abhishek-1", category: "Pooja", title: "सोमेश्वर महापूजा एवं जलाभिषेक", price: "₹५०૧", time: "૮:०० AM - ૧૧:३० AM", description: "गंगाजल, दूध, शहद और बिल्वपत्र से वैदिक रुद्राभिषेक।", benefits: "बिल्व माला + रुद्राक्ष" },
        { id: "som-abhishek-2", category: "Pooja", title: "द्वादश ज्योतिर्लिंग रुद्राभिषेक", price: "₹૧,૧००", time: "९:०० AM", description: "११ वेदपाठी आचार्यों द्वारा श्री रुद्रम पाठ।", benefits: "गंगाजल किट + रुद्राक्ष" },
        { id: "som-aarti-3", category: "Aarti", title: "संध्या महाआरती पास", price: "₹३५०", time: "७:०० PM", description: "अरब सागर तट पर डमरू नाद के साथ संध्या आरती।", benefits: "वीआईपी स्थान + दीप प्रसाद" },
        { id: "som-darshan-1", category: "Darshan", title: "वीआईपी प्राथमिकता दर्शन", price: "₹३००", time: "सुविधानुसार", description: "बिना लंबी कतार के सुलभ ज्योतिर्लिंग दर्शन।", benefits: "डायरेक्ट गेट प्रवेश" },
        { id: "som-bhog-1", category: "Bhog", title: "सोमनाथ महाभोग सेवा", price: "₹૧,૧००", time: "૧૨:०० PM", description: "दोपहर का महाभोग अर्पण।", benefits: "महाप्रसाद थाली" }
      ],
      festival_details: [{ name: "महाशिवरात्रि", timing_tithi: "फाल्गुन कृष्ण चतुर्दशी" }]
    },
    sarangpur: {
      name: "सारंगपुर हनुमान मंदिर",
      location: "सारंगपुर, गुजरात",
      timings: "५:३० AM – ९:०० PM",
      about_text: "कष्टभंजन देव हनुमानजी मंदिर कष्ट निवारण हेतु प्रसिद्ध है।",
      address: "श्री कष्टभंजन देव मंदिर, सारंगपुर, बोटाद, गुजरात ३૬૪૭૩०",
      booking_details: [
        { id: "sar-puja-1", category: "Pooja", title: "कष्टभंजन मारुति यज्ञ", price: "₹૧,૧००", time: "૮:०० AM", description: "१०८ हनुमान चालीसा आहुति के साथ कष्ट निवारण महायज्ञ।", benefits: "रक्षा सूत्र + सिंदूर प्रसाद" },
        { id: "sar-puja-2", category: "Pooja", title: "तैलाभिषेक सेवा (सरसों तेल एवं सिंदूर)", price: "₹२५०", time: "मंगल / शनि", description: "शुद्ध सरसों तेल और सिंदूर अर्पण।", benefits: "पवित्र धागा + लड्डू प्रसाद" },
        { id: "sar-aarti-1", category: "Aarti", title: "मंगला आरती दर्शन पास", price: "₹૧૫०", time: "૫:३० AM", description: "प्रातः जागरण आरती दर्शन।", benefits: "लड्डू प्रसाद" },
        { id: "sar-bhog-1", category: "Bhog", title: "सुखड़ी एवं बूंदी महाभोग", price: "₹५०૧", time: "૧૧:३० AM", description: "शुद्ध घी की सुखड़ी का भोग।", benefits: "१ किलो सुखड़ी प्रसाद" }
      ],
      festival_details: [{ name: "हनुमान जयंती", timing_tithi: "चैत्र पूर्णिमा" }]
    },
    ambaji: {
      name: "अंबाजी मंदिर",
      location: "बनासकांठा, गुजरात",
      timings: "૫:०० AM – ९:३० PM",
      about_text: "माँ अंबा का परम पावन शक्तिपीठ।",
      address: "अंबाजी मंदिर, गब्बर हिल, बनासकांठा, गुजरात ३૮૫૧૧०",
      booking_details: [
        { id: "amb-puja-1", category: "Pooja", title: "चंडी पाठ एवं कुमकुम अर्चना", price: "₹७५१", time: "૮:३० AM", description: "माँ अंबा के चरणों में कुमकुम अर्पण पूजा।", benefits: "माताजी चुनरी + कुमकुम प्रसाद" },
        { id: "amb-bhog-1", category: "Bhog", title: "राजभोग मोहनथाल सेवा", price: "₹५०૧", time: "૧૨:०० PM", description: "विश्वप्रसिद्ध मोहनथाल का भोग।", benefits: "मोहनथाल प्रसाद डिब्बा" }
      ],
      festival_details: [{ name: "भादरवी पूनम", timing_tithi: "भाद्रपद पूर्णिमा" }]
    },
    nageshwar: {
      name: "नागेश्वर ज्योतिर्लिंग",
      location: "द्वारका, गुजरात",
      timings: "३:०० AM – ૧૧:०० PM",
      about_text: "विष और भय निवारक पावन ज्योतिर्लिंग।",
      address: "नागेश्वर मंदिर, दहेगाम, द्वारका, गुजरात ३૬૧૩૪૫",
      booking_details: [
        { id: "nag-abhishek-1", category: "Pooja", title: "लघुरुद्र पंचामृत अभिषेक", price: "₹५०૧", time: "७:०० AM - ૧૨:०० PM", description: "गर्भगृह में शिवलिंग पर पंचामृत एवं गंगाजल अभिषेक।", benefits: "भस्म प्रसाद + बिल्वपत्र" },
        { id: "nag-puja-1", category: "Pooja", title: "कालसर्प एवं राहु-केतु दोष निवारण", price: "₹૧,૫००", time: "१०:३० AM", description: "वेदपाठी आचार्यों द्वारा कालसर्प दोष शांति विधान।", benefits: "पूजा प्रमाणपत्र + यंत्र" }
      ],
      festival_details: [{ name: "महाशिवरात्रि", timing_tithi: "फाल्गुन कृष्ण चतुर्दशी" }]
    }
  }
};

function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = dict[key];
    } else if (el.tagName === "BUTTON" && el.querySelector("i")) {
      const icon = el.querySelector("i").outerHTML;
      el.innerHTML = `${icon} ${dict[key]}`;
    } else {
      el.textContent = dict[key];
    }
  });

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("temple") || "dwarkadhish";

  if (typeof window.renderCurrentPageLanguage === "function") {
    window.renderCurrentPageLanguage(lang, slug);
  }
}

window.setLanguage = function (lang) {
  if (!TRANSLATIONS[lang]) lang = "en";
  localStorage.setItem("srimandiram_lang", lang);
  applyTranslations(lang);

  document.querySelectorAll("#lang-select, .language-select").forEach((select) => {
    select.value = lang;
  });
};

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("srimandiram_lang") || "en";
  window.setLanguage(savedLang);

  document.querySelectorAll("#lang-select, .language-select").forEach((select) => {
    select.value = savedLang;
    select.addEventListener("change", (e) => {
      window.setLanguage(e.target.value);
    });
  });
});