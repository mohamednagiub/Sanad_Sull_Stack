import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": { "home": "Home", "about": "About", "services": "Services", "encyclopedia": "Encyclopedia", "contact": "Contact", "login": "Login", "signup": "Sign Up" },
      "auth": {
        "welcome": "Welcome Back!", "signin_desc": "Sign in to your account", "email": "Email Address", "password": "Password", "signin_btn": "Sign In", "create_account": "Create Account", "join_desc": "Join Sanad to manage your health", "role": "User Role", "patient": "Patient", "doctor": "Doctor", "admin": "Administrator", "fullname": "Full Name", "already_account": "Already have an account?", "or_continue": "Or continue with", "forgot": "Forgot Password?", "no_account": "Don't have an account?",
        "complete": {
          "welcome": "Welcome, {{name}}", "title": "Complete Your Profile", "subtitle": "Provide the final details to unlock your full Sanad experience", "step1": "01", "step1_title": "Contact & Location", "step2": "02", "step2_title_patient": "Medical Information", "step2_title_doctor": "Professional Info",
          "phone": "Phone Number", "gov": "Governorate", "city": "City", "address": "Address Details", "condition": "Disease / Condition", "condition_placeholder": "Enter condition name", "details": "Details about condition", "details_placeholder": "Please provide more details...",
          "specialty": "Specialty", "specialty_placeholder": "Select your core specialty", "national_id": "National ID Number", "national_id_placeholder": "14-digit National ID", "profile_photo": "Profile Photo", "id_photo": "ID Verification", "upload": "Upload", "submit": "Complete Profile & Start", "secure": "Your information is secure and encrypted by Sanad Health Systems.",
          "gov_placeholder": "Select Governorate", "city_placeholder": "Select City"
        }
      },
      "home": {
        "hero": {
          "badge": "Holistic Mental Health", "title": "A Journey Towards", "title_accent": "Inner Peace", "subtitle": "Sanad provides specialized psychological care for Alzheimer's, Down Syndrome, and Muscle Atrophy through a network of elite specialists.", "appointment": "Book a Session", "learn_more": "Our Services", "discover": "Discover More",
          "slide1": { "title": "Expert Care for Seniors", "subtitle": "Alzheimer's & Dementia Support" },
          "slide2": { "title": "Embrace Every Milestone", "subtitle": "Down Syndrome Development" },
          "slide3": { "title": "Strength in Every Step", "subtitle": "Neuro-Muscular Adaptation" }
        },
        "banner": {
          "hours": "Clinic Hours", "mon_fri": "Mon - Fri", "sat": "Sat", "sun": "Sun", "find_doctor": "Find A Specialist", "search_now": "Find Specialist", "emergency": "Emergency Support", "emergency_desc": "Facing a critical situation? Our dedicated team is available around the clock.", "hotline": "Hotline / Call Center", "doctor1": "Dr. Ahmed Sallam", "doctor2": "Dr. Maha Reda", "doctor3": "Dr. Sameh Fouad"
        },
        "appointment": {
          "tag": "Quick Booking", "title": "Schedule Your Visit", "desc": "Reserve your consultation with our specialists in just a few clicks.", "btn": "Book Appointment", "award": "Certified Quality", "award_desc": "Top rated clinical care in psychological support.", "req_title": "Request Appointment", "req_desc": "Fill in the details and we will confirm your slot.", "service_placeholder": "Select Required Service", "doctor_placeholder": "Select Preferred Specialist", "date_placeholder": "Preferred Date", "time_placeholder": "Preferred Time", "confirm": "Confirm Booking Now"
        },
        "offer": {
          "tag": "Limited Time", "title": "Special Diagnostic Packages", "desc": "Comprehensive evaluation for cognitive and developmental health at preferential rates.", "btn": "View Package Details", "read_more": "Read More"
        },
        "pricing": {
          "tag": "Transparent Pricing", "title": "Simple Plans for Every Need", "desc": "Choose the level of care that suits your journey.", "popular": "Most Popular", "btn": "Select This Plan",
          "features": { "equipment": "Modern Medical Equipment", "psychiatrist": "Personal Psychiatrist", "specialist": "Senior Specialist", "support": "Customer Support", "rehab": "Rehab Professionals" }
        },
        "team": { "tag": "Expert Team", "title": "Meet Our Specialists", "desc": "Dedicated professionals committed to your well-being." },
        "testimonials": { "tag": "Success Stories", "title": "Voices of Hope", "desc": "Real experiences from families we support." },
        "medical": { "tag": "Medical Encyclopedia", "title": "Learn About Your Health", "desc": "Verified medical information about neurodevelopmental conditions." },
        "store": { "tag": "Health Store", "title": "Medical Supplies & Tools", "desc": "Curated selection of tools and medications for your daily care." },
        "community": { "tag": "Community", "title": "Support Groups & Forums", "desc": "Join a network of families who understand your journey." }
      },
      "medical": {
        "title": "Medical Encyclopedia",
        "subtitle": "Discover in-depth information and recent studies about neurodevelopmental and cognitive health.",
        "explore": "Explore Encyclopedia",
        "details": "View Details",
        "back": "Back to Cases",
        "causes": "Causes & Risk Factors",
        "symptoms": "Key Symptoms",
        "handling": "How to Handle",
        "consult": "Consult an Expert First",
        "share_tip": "Share This Tip",
        "views": "Views",
        "tabs": {
           "encyclopedia": "Encyclopedia",
           "tips": "Daily Tips",
           "videos": "Awareness Videos",
           "courses": "Training Courses"
        },
        "cases": {
          "down": { "category": "Developmental", "title": "Down Syndrome Support", "short": "Comprehensive developmental and behavioral support programs.", "subtitle": "Genetic disorder causing developmental and intellectual delays.", "reasons": "A genetic chromosome 21 anomaly.", "symptoms": "Distinct facial features, intellectual disability, developmental delays.", "handling": "Early intervention, physical therapy, speech therapy, specialized education." },
          "alzheimer": { "category": "Cognitive", "title": "Alzheimer's Care", "short": "Specialized care for cognitive health and elderly support.", "subtitle": "A progressive disease that destroys memory and other mental functions.", "reasons": "Age, genetics, past head trauma.", "symptoms": "Memory loss, confusion, inability to learn new things.", "handling": "Medication management, creating safe environments, cognitive stimulation, occupational therapy." },
          "muscle": { "category": "Neuro-Muscular", "title": "Muscle Atrophy Care", "short": "Neuro-muscular adaptation and psychological resilience training.", "subtitle": "Loss of muscle mass and strength.", "reasons": "Lack of physical activity, genetics, neurological disease.", "symptoms": "Weakness, decreased muscle size, poor balance.", "handling": "Physical therapy, nutritional support, assistive devices, mobility exercises." }
        },
        "tips_data": [
          { "tag": "Daily Care", "title": "Establishing a Routine for Alzheimer's Patients", "content": "Routines provide comfort and reduce anxiety. Keep meals, sleep, and activities at the same time every day.", "date": "10 Apr 2026" },
          { "tag": "Communication", "title": "How to communicate with Down Syndrome child", "content": "Use simple words, allow them time to process the information, and employ visual aids.", "date": "12 Apr 2026" },
          { "tag": "Physical Therapy", "title": "Stretching for Muscle Atrophy", "content": "Gentle daily stretching can preserve joint flexibility and prevent contractures.", "date": "14 Apr 2026" }
        ],
        "videos_data": [
          { "category": "Neurology", "views": "15K", "duration": "12:45", "title": "Understanding Alzheimer's Stages" },
          { "category": "Therapy", "views": "8K", "duration": "08:20", "title": "Speech Therapy Exercises for Kids" },
          { "category": "General", "views": "20K", "duration": "15:00", "title": "Living with Muscle Atrophy" }
        ],
        "courses_data": [
          { "title": "Basics of Alzheimer's Care", "desc": "Learn how to provide a safe environment and daily care for elderly patients.", "instructor": "Dr. Sarah Ahmed", "duration": "4 Hours", "modules": "5 Modules" },
          { "title": "Behavioral Management", "desc": "Effective positive reinforcement techniques for children with Down Syndrome.", "instructor": "Dr. Osama Kamel", "duration": "6 Hours", "modules": "8 Modules" }
        ],
        "certificates": {
          "title": "Accredited Health Courses",
          "desc": "Enhance your caregiving skills with our specialized training programs.",
          "get_now": "Get Certified Now"
        },
        "cta_title": "Ready to Start?",
        "cta_desc": "Book an appointment or join our training programs today.",
        "book_now": "Book Appointment",
        "download_guide": "Download Medical Guide"
      },
      "community": {
        "tag": "Community Interaction",
        "title": "A Safe Space for Support and Sharing",
        "subtitle": "Connect with families and experts to share experiences and find support in your health journey.",
        "tabs": { "posts": "Discussions", "qa": "Q&A", "stories": "Success Stories" },
        "desc_posts": "Share your thoughts with everyone",
        "desc_qa": "Experts available to answer you",
        "desc_stories": "Real stories from the heart",
        "join": "Join Community Now",
        "search": "Search community...",
        "answers": "Answers",
        "solved": "Solved",
        "ask_btn": "Ask a New Question",
        "share_story": "Share Your Story"
      },
      "store": {
        "tag": "Medical Store",
        "title": "Supplies & Equipment",
        "subtitle": "High-quality tools and devices to support your clinical journey and daily care.",
        "shop_now": "Browse Full Store",
        "loading": "Loading Store...",
        "categories": { "all": "All Products", "devices": "Medical Devices", "tools": "Diagnostic Tools", "supplements": "Health Tech", "rehab": "Rehab Gear" }
      },
      "roles": {
        "psychiatrist": "Psychiatrist",
        "specialist": "Specialist",
        "doctor": "Doctor",
        "pediatrician": "Pediatrician",
        "neurologist": "Neurologist"
      },
      "booking": {
        "btns": { "book": "Book Appointment", "info": "Specialist Info" },
        "specialties": { "alzheimer": "Alzheimer's", "down": "Down Syndrome", "muscle": "Muscle Atrophy" },
        "provinces": {
          "cairo": { "name": "Cairo", "cities": { "maadi": "Maadi", "nasr": "Nasr City", "tagamoa": "New Cairo", "heliopolis": "Heliopolis" } },
          "giza": { "name": "Giza", "cities": { "dokki": "Dokki", "mohandessin": "Mohandessin", "october": "6th of October", "haram": "Haram" } },
          "alex": { "name": "Alexandria", "cities": { "smouha": "Smouha", "miami": "Miami", "agami": "Agami" } },
          "dakahlia": { "name": "Dakahlia", "cities": { "mansoura": "Mansoura", "talkha": "Talkha" } },
          "sharqia": { "name": "Sharqia", "cities": { "zagazig": "Zagazig", "belbeis": "Belbeis" } },
          "monufia": { "name": "Monufia", "cities": { "shibin": "Shibin El Kom", "menouf": "Menouf" } },
          "qalyubia": { "name": "Qalyubia", "cities": { "banha": "Banha", "shubra": "Shubra El Kheima" } },
          "gharbia": { "name": "Gharbia", "cities": { "tanta": "Tanta", "mahalla": "El Mahalla El Kubra" } },
          "beheira": { "name": "Beheira", "cities": { "damanhur": "Damanhur", "kafr_el_dawar": "Kafr El Dawar" } },
          "ismailia": { "name": "Ismailia", "cities": { "ismailia_city": "Ismailia City", "fayid": "Fayid" } },
          "suez": { "name": "Suez", "cities": { "suez_city": "Suez City" } },
          "port_said": { "name": "Port Said", "cities": { "port_said_city": "Port Said City" } },
          "fayyum": { "name": "Fayyum", "cities": { "fayyum_city": "Fayyum City" } },
          "minya": { "name": "Minya", "cities": { "minya_city": "Minya City", "mallawi": "Mallawi" } },
          "asyut": { "name": "Asyut", "cities": { "asyut_city": "Asyut City" } },
          "sohag": { "name": "Sohag", "cities": { "sohag_city": "Sohag City" } },
          "qena": { "name": "Qena", "cities": { "qena_city": "Qena City" } },
          "luxor": { "name": "Luxor", "cities": { "luxor_city": "Luxor City" } },
          "aswan": { "name": "Aswan", "cities": { "aswan_city": "Aswan City" } },
          "red_sea": { "name": "Red Sea", "cities": { "hurghada": "Hurghada", "safaga": "Safaga" } },
          "matrouh": { "name": "Matrouh", "cities": { "marsa_matrouh": "Marsa Matrouh", "siwa": "Siwa" } },
          "north_sinai": { "name": "North Sinai", "cities": { "arish": "Arish" } },
          "south_sinai": { "name": "South Sinai", "cities": { "sharm": "Sharm El Sheikh", "dahab": "Dahab" } },
          "beni_suef": { "name": "Beni Suef", "cities": { "beni_suef_city": "Beni Suef City" } },
          "damietta": { "name": "Damietta", "cities": { "damietta_city": "Damietta City", "ras_el_bar": "Ras El Bar" } },
          "kafr_el_sheikh": { "name": "Kafr El Sheikh", "cities": { "kafr_el_sheikh_city": "Kafr El Sheikh City" } },
          "new_valley": { "name": "New Valley", "cities": { "kharga": "Kharga", "dakhla": "Dakhla" } }
        }
      },
      "contact": { "name_placeholder": "Your Full Name", "email_placeholder": "Your Email Address", "subject_placeholder": "Subject", "message_placeholder": "How can we help you?", "send": "Send Message" },
      "about": {
        "title_tag": "Who We Are", "title": "Empowering Minds, Enhancing Lives Locally", "subtitle": "Your Trusted Partner in Specialized Psychiatric and Psychological Support.", "desc": "At Sanad, we offer comprehensive care for neurodevelopmental and cognitive conditions. Our mission is to provide personalized pathways to recovery and stability.", "feature1": "24/7 Specialist Support", "feature2": "Professional Medical Evaluation", "feature3": "Personalized Therapy Plans", "feature4": "Community Integration Support", "btn": "Find Out More About Us"
      },
      "services": {
        "tag": "What We Provide", "title": "Core Specializations & Clinical Care", "desc": "We focus on conditions that require deep expertise and a multidisciplinary approach to ensure the best possible outcomes for our patients.", "btn": "View All Specializations",
        "list": {
          "autism": { "title": "Autism Spectrum", "desc": "Behavioral therapy and social skills training for children and adults." },
          "cognitive": { "title": "Cognitive Disorders", "desc": "Advanced diagnostics and support for all stages of cognitive decline." },
          "muscle": { "title": "Neuro-Muscular", "desc": "Psychological adaptation for patients with muscular atrophy." },
          "family": { "title": "Family Support", "desc": "Guidance and counseling for families of patients with special needs." }
        }
      },
      "footer": {
        "touch": "Get In Touch", "desc": "Premium care for patients and their families with world-class quality.", "address": "Cairo, Egypt - Mental Health Valley", "links": "Quick Links", "newsletter": "Our Newsletter", "email_placeholder": "Enter your email", "signup": "Sign Up", "follow": "Follow Us", "copyright": "Sanad Care. All Rights Reserved."
      },
      "dashboard": {
        "sidebar": { 
          "overview": "Overview", "appointments": "Appointments", "patients": "My Patients", "emr": "EMR Digital", "users": "User Management", 
          "clinics": "Clinics", "revenue": "Revenue", "bookings": "My Bookings", "profile": "Profile", "meds": "Medications", 
          "settings": "Settings", "support": "Support", "notifications": "Notifications", "security": "Security", "billing": "Billing", "display": "Display"
        },
        "overview": {
          "welcome": "Welcome, {{name}}", "subtitle_doctor": "Here's what's happening with your clinic today.", "subtitle_patient": "Here's a summary of your health activity and appointments.",
          "stats": {
            "patients": "Total Patients", "sessions": "Total Sessions", "rating": "Clinic Rating", "bookings": "Total Bookings", "confirmed": "Confirmed", "pending": "Pending", "month": "/ this month"
          },
          "recent_activity": "Recent Activity", "view_all": "View All", "no_activity": "No recent activity", "upcoming": "Upcoming Schedule", "no_upcoming": "No upcoming appointments", "open_session": "Open Next Session", "booking_from": "Booking from "
        },
        "appointments": {
          "title": "Appointments", "subtitle": "Manage your medical schedule and sessions.", "new": "New Appointment", "schedule": "Session Schedule",
          "status": { "confirmed": "Confirmed", "pending": "Pending", "cancelled": "Cancelled", "rejected": "Rejected" },
          "days": { "sun": "Sun", "mon": "Mon", "tue": "Tue", "wed": "Wed", "thu": "Thu", "fri": "Fri", "sat": "Sat" }
        },
        "patients": {
          "title": "Patients Directory", "subtitle": "Access and manage patient medical records.", "add_new": "Add New Patient", "search_placeholder": "Search by name, ID, or phone...", "all_status": "All Status", "active": "Active", "inactive": "Inactive", "sort_recent": "Sort by: Recent", "add_profile": "Add New Profile", "age_gender": "Age / Gender", "diagnosis": "Diagnosis", "last_visit": "Last Visit:", "health_score": "Health Score:", "view_emr": "View EMR", "gender_male": "Male", "gender_female": "Female"
        },
        "settings": {
          "subtitle": "Control your profile and account preferences.",
          "tabs": { "profile": "Personal Information", "notifications": "Notification Settings", "security": "Security & Privacy", "billing": "Billing & Payments", "display": "Display & Style" },
          "profile": { "name": "Full Name", "email": "Email Address", "phone": "Phone Number", "location": "Location", "member_since": "Member since", "verified": "Verified Provider", "bio": "Bio / Description", "save": "Save Changes", "cancel": "Cancel", "bio_placeholder": "Please provide more details...", "back": "Back to Profile", "updating_desc": "This section is being updated to reflect the latest modern UI standards." }
        },
        "common": { "search": "Search data...", "filter": "Filter", "no_data": "No data found", "loading": "Loading...", "quick_search": "Quick search...", "mode": "Mode", "upcoming": "Upcoming Session", "join": "Join Room", "no_confirmed": "No confirmed sessions" }
      }
    }
  },
  ar: {
    translation: {
      "nav": { "home": "الرئيسية", "about": "من نحن", "services": "خدماتنا", "encyclopedia": "الموسوعة", "contact": "اتصل بنا", "login": "دخول", "signup": "تسجيل" },
      "auth": {
        "welcome": "مرحباً بعودتك!", "signin_desc": "سجل الدخول لحسابك", "email": "البريد الإلكتروني", "password": "كلمة المرور", "signin_btn": "دخول", "create_account": "إنشاء حساب", "join_desc": "انضم إلى سند لإدارة صحتك", "role": "نوع المستخدم", "patient": "مريض", "doctor": "طبيب", "admin": "مدير النظام", "fullname": "الاسم الكامل", "already_account": "لديك حساب بالفعل؟", "or_continue": "أو استمر باستخدام", "forgot": "نسيت كلمة المرور؟", "no_account": "ليس لديك حساب؟",
        "complete": {
          "welcome": "مرحباً بك، {{name}}", "title": "إكمال الملف الشخصي", "subtitle": "قدم البيانات النهائية لفتح تجربة سند الكاملة", "step1": "01", "step1_title": "الاتصال والموقع", "step2": "02", "step2_title_patient": "المعلومات الطبية", "step2_title_doctor": "المعلومات المهنية",
          "phone": "رقم الهاتف", "gov": "المحافظة", "city": "المدينة", "address": "العنوان بالتفصيل", "condition": "المرض / الحالة", "condition_placeholder": "أدخل اسم الحالة", "details": "تفاصيل حول الحالة", "details_placeholder": "يرجى ذكر المزيد من التفاصيل...",
          "specialty": "التخصص", "specialty_placeholder": "اختر تخصصك الأساسي", "national_id": "رقم البطاقة القومي", "national_id_placeholder": "الرقم الكامل (14 رقم)", "profile_photo": "الصورة الشخصية", "id_photo": "توثيق الهوية", "upload": "رفع", "submit": "إكمال الملف والبدء", "secure": "معلوماتك آمنة ومشرة من قبل أنظمة سند الصحية.",
          "gov_placeholder": "اختر المحافظة", "city_placeholder": "اختر المدينة"
        }
      },
      "home": {
        "hero": {
          "badge": "الصحة النفسية المتكاملة", "title": "رحلة نحو", "title_accent": "السلام الداخلي", "subtitle": "تقدم سند رعاية نفسية متخصصة لحالات الزهايمر، متلازمة داون، وضمور العضلات عبر نخبة من المتخصصين.", "appointment": "احجز جلسة الآن", "learn_more": "خدماتنا", "discover": "اكتشف المزيد",
          "slide1": { "title": "رعاية خبراء لكبار السن", "subtitle": "دعم الزهايمر والخرف" },
          "slide2": { "title": "احتضان كل طفل", "subtitle": "تنمية مهارات متلازمة داون" },
          "slide3": { "title": "القوة في كل خطوة", "subtitle": "التكيف العصبي العضلي" }
        },
        "banner": {
          "hours": "مواعيد العيادة", "mon_fri": "الاثنين - الجمعة", "sat": "السبت", "sun": "الأحد", "find_doctor": "ابحث عن متخصص", "search_now": "ابحث الآن", "emergency": "الدعم الطارئ", "emergency_desc": "تواجه حالة حرجة؟ فريقنا المتفاني متاح على مدار الساعة للجلسات الطارئة.", "hotline": "الخط الساخن / الكول سنتر", "doctor1": "د. أحمد سلام", "doctor2": "د. مها رضا", "doctor3": "د. سامح فؤاد"
        },
        "appointment": {
          "tag": "حجز سريع", "title": "جدول زيارتك", "desc": "احجز استشارتك مع خبرائنا في بضع خطوات بسيطة.", "btn": "احجز موعداً", "award": "جودة معتمدة", "award_desc": "أعلى تقييم للرعاية السريرية في الدعم النفسي.", "req_title": "طلب موعد", "req_desc": "املأ التفاصيل وسنقوم بتأكيد موعدك.", "service_placeholder": "اختر الخدمة المطلوبة", "doctor_placeholder": "اختر المتخصص المفضل", "date_placeholder": "التاريخ المفضل", "time_placeholder": "الوقت المفضل", "confirm": "تأكيد الحجز الآن"
        },
        "offer": {
          "tag": "لفترة محدودة", "title": "باقات تشخيصية خاصة", "desc": "تقييم شامل للصحة الإدراكية والنمائية بأسعار تفضيلية.", "btn": "عرض تفاصيل الباقة", "read_more": "اقرأ المزيد"
        },
        "pricing": {
          "tag": "تسعير شفاف", "title": "خطط بسيطة لكل احتياج", "desc": "اختر مستوى الرعاية الذي يناسب رحلتك.", "popular": "الأكثر شيوعاً", "btn": "اختر هذه الخطة",
          "features": { "equipment": "أحدث المعدات الطبية", "psychiatrist": "طبيب نفسي خاص", "specialist": "أخصائي أول", "support": "دعم العملاء", "rehab": "خبراء إعادة التأهيل" }
        },
        "team": { "tag": "فريق الخبراء", "title": "تعرف على متخصصينا", "desc": "محترفون مكرسون لرفاهيتك وصحتك." },
        "testimonials": { "tag": "قصص نجاح", "title": "أصوات الأمل", "desc": "تجارب حقيقية من العائلات التي ندعمها." },
        "medical": { "tag": "الموسوعة الطبية", "title": "تعرف على صحتك", "desc": "معلومات طبية موثقة حول الحالات النمائية والعصبية." },
        "store": { "tag": "المتجر الصحي", "title": "المستلزمات والأدوات الطبية", "desc": "مجموعة مختارة من الأدوات والأدوية لرعايتك اليومية." },
        "community": { "tag": "المجتمع", "title": "مجموعات الدعم والمنتديات", "desc": "انضم إلى شبكة من العائلات التي تفهم رحلتك." }
      },
      "medical": {
        "title": "الموسوعة الطبية الكاملة",
        "subtitle": "اكتشف معلومات متعمقة ودراسات حديثة حول الصحة النمائية والإدراكية.",
        "explore": "استكشف الموسوعة",
        "details": "عرض التفاصيل",
        "back": "العودة للحالات",
        "causes": "الأسباب وعوامل الخطر",
        "symptoms": "أبرز الأعراض",
        "handling": "كيفية التعامل",
        "consult": "استشر خبيراً أولاً",
        "share_tip": "شارك هذه النصيحة",
        "views": "مشاهدة",
        "tabs": {
           "encyclopedia": "الموسوعة الطبية",
           "tips": "نصائح يومية",
           "videos": "فيديوهات توعوية",
           "courses": "دورات تدريبية"
        },
        "cases": {
          "down": { "category": "نمو وتطور", "title": "دعم متلازمة داون", "short": "برامج دعم نمو وتعديل سلوك شاملة.", "subtitle": "تأخر في النمو والإدراك نتيجة اختلاف جيني.", "reasons": "وجود نسخة إضافية من كروموسوم 21.", "symptoms": "ملامح وجه مميزة، تأخر لغوي وحركي، صعوبات تعلم.", "handling": "التدخل المبكر، العلاج الطبيعي، العلاج الوظيفي، وتنمية النطق." },
          "alzheimer": { "category": "إدراكي عصبي", "title": "رعاية الزهايمر", "short": "رعاية متخصصة للصحة الإدراكية ودعم كبار السن.", "subtitle": "مرض متطور يؤدي لتدمير الذاكرة والوظائف العقلية.", "reasons": "التقدم في السن، العوامل الوراثية.", "symptoms": "فقدان الذاكرة، صعوبة التركيز، الارتباك، وصعوبة أداء المهام العادية.", "handling": "الأدوية، توفير بيئة آمنة، التنشيط الإدراكي، والدمج الاجتماعي." },
          "muscle": { "category": "عصبي عضلي", "title": "رعاية ضمور العضلات", "short": "التكيف العصبي العضلي والتدريب على المرونة النفسية.", "subtitle": "فقدان القوة واضمحلال الكتلة العضلية.", "reasons": "العوامل الوراثية، أمراض عصبية، نقص الحركة لفترات طويلة.", "symptoms": "ضعف عضلي تصاعدي، صعوبة الحركة، وتشنجات مرئية.", "handling": "العلاج الطبيعي لتمديد العضلات، أجهزة المساعدة الحركية، الدعم النفسي." }
        },
        "tips_data": [
          { "tag": "رعاية وعناية", "title": "تأسيس روتين مريح لمرضى الزهايمر", "content": "الروتين اليومي الثابت يمنح المريض شعوراً بالأمان وتقليل القلق المفرط. حافظ على مواعيد ثابتة للوجبات والنوم.", "date": "10 ابريل 2026" },
          { "tag": "تواصل فعال", "title": "طرق التواصل مع طفل متلازمة داون", "content": "اعتمد جملاً قصيرة جداً، واستعن بالإشارات البصرية ولغة الجسد لتوصيل الأفكار بسلاسة.", "date": "12 ابريل 2026" },
          { "tag": "علاج طبيعي", "title": "تمارين الإطالة الخفيفة للضمور", "content": "الإطالات المبرمجة تمنع تصلب المفاصل وتحافظ على مرونتها. استشر طبيبك دائماً.", "date": "14 ابريل 2026" }
        ],
        "videos_data": [
          { "category": "أعصاب إدراكية", "views": "15 ألف", "duration": "12:45", "title": "كيف تتفهم مراحل تطور الزهايمر" },
          { "category": "نمو تخاطب", "views": "8 آلاف", "duration": "08:20", "title": "تمارين النطق المتقدمة للأطفال" },
          { "category": "عصبي حركي", "views": "20 ألف", "duration": "15:00", "title": "التعايش الذكي مع ضمور العضلات" }
        ],
        "courses_data": [
          { "title": "أساسيات التعامل مع الزهايمر", "desc": "تعلم كيفية توفير بيئة آمنة ومريحة للمريض وكيفية التعامل مع النسيان والتكرار.", "instructor": "د. سارة التميمي", "duration": "4 ساعات", "modules": "5 وحدات" },
          { "title": "التعديل السلوكي للأطفال", "desc": "استراتيجيات التعزيز الإيجابي وتطوير مهارات الانتباه والتواصل لدى المصابين بمتلازمة داون.", "instructor": "د. أسامة خليل", "duration": "6 ساعات", "modules": "8 وحدات" }
        ],
        "certificates": {
          "title": "دورات صحية معتمدة دولياً",
          "desc": "ارفع من كفاءتك في تقديم الرعاية لذويك من خلال برامجنا التخصصية للطب النفسي والنمائي.",
          "get_now": "احصل على الشهادة الآن"
        },
        "cta_title": "مستعد للبدء؟",
        "cta_desc": "احجز جلستك الأولى مع المتخصصين أو انضم للدورات التثقيفية وابدأ رحلة التشافي والتأهيل اليوم.",
        "book_now": "حجز موعد جديد",
        "download_guide": "تحميل الدليل الشامل"
      },
      "community": {
        "tag": "تفاعل المجتمع",
        "title": "مساحة آمنة للدعم والمشاركة",
        "subtitle": "تواصل مع العائلات والخبراء لمشاركة التجارب والعثور على الدعم في رحلتك الصحية.",
        "tabs": { "posts": "مناقشات", "qa": "سؤال وجواب", "stories": "قصص نجاح" },
        "desc_posts": "شارك أفكارك مع الجميع",
        "desc_qa": "خبراء متاحون للرد عليك",
        "desc_stories": "قصص حقيقية من القلب",
        "join": "انضم للمجتمع الآن",
        "search": "ابحث في المجتمع...",
        "answers": "إجابات",
        "solved": "تم الحل",
        "ask_btn": "اطرح سؤالاً جديداً",
        "share_story": "شارك قصتك"
      },
      "store": {
        "tag": "المتجر الطبي",
        "title": "المستلزمات والأدوات",
        "subtitle": "أدوات وأجهزة عالية الجودة لدعم رحلتك العلاجية والعناية اليومية.",
        "shop_now": "تصفح المتجر بالكامل",
        "loading": "جاري تحميل المتجر...",
        "categories": { "all": "كل المنتجات", "devices": "أجهزة طبية", "tools": "أدوات تشخيص", "supplements": "تقنية صحية", "rehab": "معدات تأهيل" }
      },
      "roles": {
        "psychiatrist": "طبيب نفسي",
        "specialist": "أخصائي خبير",
        "doctor": "طبيب متخصص",
        "pediatrician": "طبيب أطفال",
        "neurologist": "طبيب أعصاب"
      },
      "booking": {
        "btns": { "book": "حجز موعد", "info": "معلومات الخبير" },
        "specialties": { "alzheimer": "مرض الزهايمر", "down": "متلازمة داون", "muscle": "ضمور العضلات" },
        "provinces": {
          "cairo": { "name": "القاهرة", "cities": { "maadi": "المعادي", "nasr": "مدينة نصر", "tagamoa": "القاهرة الجديدة", "heliopolis": "مصر الجديدة" } },
          "giza": { "name": "الجيزة", "cities": { "dokki": "الدقي", "mohandessin": "المهندسين", "october": "6 أكتوبر", "haram": "الهرم" } },
          "alex": { "name": "الإسكندرية", "cities": { "smouha": "سموحة", "miami": "ميامي", "agami": "العجمي" } },
          "dakahlia": { "name": "الدقهلية", "cities": { "mansoura": "المنصورة", "talkha": "طلخا" } },
          "sharqia": { "name": "الشرقية", "cities": { "zagazig": "الزقازيق", "belbeis": "بلبيس" } },
          "monufia": { "name": "المنوفية", "cities": { "shibin": "شبين الكوم", "menouf": "منوف" } },
          "qalyubia": { "name": "القليوبية", "cities": { "banha": "بنها", "shubra": "شبرا الخيمة" } },
          "gharbia": { "name": "الغربية", "cities": { "tanta": "طنطا", "mahalla": "المحلة الكبرى" } },
          "beheira": { "name": "البحيرة", "cities": { "damanhur": "دمنهور", "kafr_el_dawar": "كفر الدوار" } },
          "ismailia": { "name": "الإسماعيلية", "cities": { "ismailia_city": "مدينة الإسماعيلية", "fayid": "فايد" } },
          "suez": { "name": "السويس", "cities": { "suez_city": "مدينة السويس" } },
          "port_said": { "name": "بورسعيد", "cities": { "port_said_city": "مدينة بورسعيد" } },
          "fayyum": { "name": "الفيوم", "cities": { "fayyum_city": "مدينة الفيوم" } },
          "minya": { "name": "المنيا", "cities": { "minya_city": "مدينة المنيا", "mallawi": "ملوي" } },
          "asyut": { "name": "أسيوط", "cities": { "asyut_city": "مدينة أسيوط" } },
          "sohag": { "name": "سوهاج", "cities": { "sohag_city": "مدينة سوهاج" } },
              "qena": { "name": "قنا", "cities": { "qena_city": "مدينة قنا" } },
          "luxor": { "name": "الأقصر", "cities": { "luxor_city": "مدينة الأقصر" } },
          "aswan": { "name": "أسوان", "cities": { "aswan_city": "مدينة أسوان" } },
          "red_sea": { "name": "البحر الأحمر", "cities": { "hurghada": "الغردقة", "safaga": "سفاجا" } },
          "matrouh": { "name": "مطروح", "cities": { "marsa_matrouh": "مرسى مطروح", "siwa": "سيوة" } },
          "north_sinai": { "name": "شمال سيناء", "cities": { "arish": "العريش" } },
          "south_sinai": { "name": "جنوب سيناء", "cities": { "sharm": "شرم الشيخ", "dahab": "دهب" } },
          "beni_suef": { "name": "بني سويف", "cities": { "beni_suef_city": "مدينة بني سويف" } },
          "damietta": { "name": "دمياط", "cities": { "damietta_city": "مدينة دمياط", "ras_el_bar": "رأس البر" } },
          "kafr_el_sheikh": { "name": "كفر الشيخ", "cities": { "kafr_el_sheikh_city": "مدينة كفر الشيخ" } },
          "new_valley": { "name": "الوادي الجديد", "cities": { "kharga": "الخارجة", "dakhla": "الداخلة" } }
        }
      },
      "contact": { "name_placeholder": "اسمك الكامل", "email_placeholder": "بريدك الإلكتروني", "subject_placeholder": "الموضوع", "message_placeholder": "كيف يمكننا مساعدتك؟", "send": "إرسال الرسالة" },
      "about": {
        "title_tag": "من نحن", "title": "تمكين العقول، وتحسين الحياة محلياً", "subtitle": "شريكك الموثوق في الدعم النفسي والطب النفسي المتخصص.", "desc": "في سند، نقدم رعاية شاملة لحالات النمو العصبي والحالات الإدراكية. مهمتنا هي توفير مسارات شخصية للتعافي والاستقرار.", "feature1": "دعم متخصص 24/7", "feature2": "تقييم طبي احترافي", "feature3": "خطط علاجية شخصية", "feature4": "دعم الدمج المجتمعي", "btn": "اكتشف المزيد عنا"
      },
      "services": {
        "tag": "ماذا نقدم", "title": "التخصصات الأساسية والرعاية الطبية", "desc": "نركز على الحالات التي تتطلب خبرة عميقة ونهجاً متعدد التخصصات لضمان أفضل النتائج الممكنة لمرضانا.", "btn": "عرض كل التخصصات",
        "list": {
          "autism": { "title": "طيف التوحد", "desc": "العلاج السلوكي وتدريب المهارات الاجتماعية للأطفال والكبار." },
          "cognitive": { "title": "الاضطرابات المعرفية", "desc": "تشخيص متقدم ودعم لجميع مراحل التدهور المعرفي." },
          "muscle": { "title": "العصبي العضلي", "desc": "التكيف النفسي للمرضى الذين يعانون من ضمور العضلات." },
          "family": { "title": "دعم الأسرة", "desc": "إرشاد وتوجيه لأهالي المرضى ذوي الاحتياجات الخاصة." }
        }
      },
      "footer": {
        "touch": "اتصل بنا", "desc": "رعاية متميزة للمرضى وعائلاتهم بجودة عالمية.", "address": "القاهرة، مصر - وادي الصحة النفسية", "links": "روابط سريعة", "newsletter": "نشرتنا الإخبارية", "email_placeholder": "أدخل بريدك الإلكتروني", "signup": "اشترك", "follow": "تابعنا", "copyright": "سند للرعاية. جميع الحقوق محفوظة."
      },
      "dashboard": {
        "sidebar": { 
          "overview": "نظرة عامة", "appointments": "المواعيد", "patients": "مرضاي", "emr": "السجل الرقمي", "users": "المستخدمين", 
          "clinics": "العيادات", "revenue": "الأرباح", "bookings": "حجوزاتي", "profile": "الملف الصحي", "meds": "الأدوية", 
          "settings": "الإعدادات", "support": "الدعم", "notifications": "الإشعارات", "security": "الأمان", "billing": "الفواتير", "display": "المظهر"
        },
        "overview": {
          "welcome": "مرحباً بك، {{name}}", "subtitle_doctor": "إليك ما يحدث في عيادتك اليوم.", "subtitle_patient": "إليك ملخص لنشاطك الصحي ومواعيدك.",
          "stats": {
            "patients": "إجمالي المرضى", "sessions": "إجمالي الجلسات", "rating": "تقييم العيادة", "bookings": "إجمالي الحجوزات", "confirmed": "مؤكدة", "pending": "قيد الانتظار", "month": "/ هذا الشهر"
          },
          "recent_activity": "آخر النشاطات", "view_all": "عرض الكل", "no_activity": "لا يوجد نشاط مؤخر", "upcoming": "جدول المواعيد القادمة", "no_upcoming": "لا يوجد مواعيد قادمة", "open_session": "فتح الجلسة التالية", "booking_from": "حجز جديد من "
        },
        "appointments": {
          "title": "المواعيد", "subtitle": "إدارة جدولك الطبي والجلسات بشكل منظم.", "new": "حجز جديد", "schedule": "جدول الجلسات",
          "status": { "confirmed": "مؤكد", "pending": "قيد الانتظار", "cancelled": "ملغي", "rejected": "مرفوض" },
          "days": { "sun": "الأحد", "mon": "الاثنين", "tue": "الثلاثاء", "wed": "الأربعاء", "thu": "الخميس", "fri": "الجمعة", "sat": "السبت" }
        },
        "patients": {
          "title": "دليل المرضى", "subtitle": "الوصول إلى السجلات الطبية للمرضى وإدارتها.", "add_new": "إضافة مريض جديد", "search_placeholder": "ابحث بالاسم، الكود، أو الهاتف...", "all_status": "كل الحالات", "active": "نشط", "inactive": "غير نشط", "sort_recent": "ترتيب حسب: الأحدث", "add_profile": "إضافة ملف جديد", "age_gender": "العمر / النوع", "diagnosis": "التشخيص", "last_visit": "آخر زيارة:", "health_score": "معدل التقدم:", "view_emr": "الملف الطبي", "gender_male": "ذكر", "gender_female": "أنثى"
        },
        "settings": {
          "subtitle": "تحكم في ملفك الشخصي وتفضيلات حسابك.",
          "tabs": { "profile": "المعلومات الشخصية", "notifications": "إعدادات الإشعارات", "security": "الأمان والخصوصية", "billing": "الفواتير والدفع", "display": "المظهر والأسلوب" },
          "profile": { "name": "الاسم الكامل", "email": "البريد الإلكتروني", "phone": "رقم الهاتف", "location": "الموقع", "member_since": "عضو منذ", "verified": "مقدم خدمة معتمد", "bio": "نبذة شخصية", "save": "حفظ التعديلات", "cancel": "إلغاء", "bio_placeholder": "يرجى ذكر المزيد من التفاصيل...", "back": "العودة للملف الشخصي", "updating_desc": "يتم حالياً تحديث هذا القسم ليعكس أحدث معايير واجهة المستخدم." }
        },
        "common": { "search": "ابحث في البيانات...", "filter": "تصفية", "no_data": "لا توجد بيانات", "loading": "جاري التحميل...", "quick_search": "بحث سريع...", "mode": "وضع", "upcoming": "الجلسة القادمة", "join": "دخول الغرفة", "no_confirmed": "لا توجد جلسات مؤكدة" }
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;
