
// جميع الفعاليات في مصفوفة واحدة
var events = [
    {
        id: 1,
        title: "مؤتمر الذكاء الاصطناعي",
        date: "2025-11-11",
        place: "فندق ميرامار",
        category: "ثقافية",
        desc: "مؤتمر يستعرض أحدث تطورات الذكاء الاصطناعي وتطبيقاته في مختلف المجالات",
        images: ["ai.jpg", "ai2.jpg", "ai3.jpg"],
        images_map: ["loc-ai.jpg"]

    },
    {
        id: 2,
        title: "رحلة تل فريك",
        date: "2025-11-12",
        place: "كسب",
        category: "ترفيهية",
        desc: "رحلة ممتعة تمنح الزوار إطلالة بانورامية خلابة على المدينة والطبيعة",
        images: ["tellfrik.jpg", "tell2.jpg", "telfrik4.jpg", "tell3.jpg", "telfrik.jpg"],
        images_map: ["loc-telfrik.jpg"]
    },
    {
        id: 3,
        title: "مهرجان التسوق",
        date: "2025-11-13",
        place: "المدينة الرياضية",
        category: "تجارية",
        desc: "أسواق متنوعة تعرض منتجات محلية وتراثية في أجواء حيوية ومليئة بالتفاعل",
        images: ["shopping4.jpg", "shopping.jpg", "shopping2.jpg"],
        images_map: ["loc-shopping-horse-treth.jpg"]
    },
    {
        id: 4,
        title: "عروض مسرحية",
        date: "2025-11-14",
        place: "المركز الثقافي",
        category: "ترفيهية",
        desc: "تجربة فنية ممتعة تعرض مهارات التمثيل والإبداع المسرحي",
        images: ["theatr.jpg", "theatr-art-poatry.jpg", "theatr-art-poatry2.jpg"],
        images_map: ["loc-theatr-art.jpg"]
    },
    {
        id: 5,
        title: "تخييم",
        date: "2025-11-15",
        place: "برج إسلام",
        category: "ترفيهية",
        desc: "جلسة لمدة يومين بين أحضان الطبيعة مع نار دافئة ونسيم هادئ",
        images: ["cam.jpg", "camping.jpg", "camping4.jpg", "camping3.jpg"],
        images_map: ["loc-camping.jpg"]
    },
    {
        id: 6, title: "سباق ركوب الخيل",
        date: "2025-11-17", place: "المدينة الرياضية", category: "رياضية",
        desc: "فعالية رياضية تُبرز مهارة ركوب الخيل وروح المنافسة",
        images: ["horse.jpg", "hours.jpg", "horse2.jpg"], images_map: ["loc-shopping-horse-treth.jpg"]
    },
    {
        id: 7,
        title: "معرض الفنون الجميلة",
        date: "2025-11-18",
        place: "المركز الثقافي",
        category: "ثقافية",
        desc: "فن وابداع يجتمعان في معرض الفنون الجميلة ليأسر حواسكم",
        images: ["art3.jpg", "art.jpg", "art2.jpg", "art4.jpg"], images_map: ["loc-theatr-art.jpg"]
    },
    {
        id: 8,
        title: "أمسية شعرية",
        date: "2025-11-19",
        place: "المركز الثقافي",
        category: "ثقافية",
        desc: "أمسية شعرية يتألق فيها الشعراء بإبداعاتهم وسط أجواء فنية راقية",
        images: ["poetry2.jpg", "poetry.jpg"],
        images_map: ["loc-theatr-art.jpg"]
    },
    {
        id: 9,
        title: "جولة بالقارب في البحيرات السبعة",
        date: "2025-11-20",
        place: "مشقيتا",
        category: "ترفيهية",
        desc: "تجربة هادئة تمنحك الفرصة لاكتشاف جمال بحيرات مشقيتا وسط الطبيعة",
        images: ["boat3.jpg", "boat.jpg", "boat4.jpg"], images_map: ["loc-bot.jpg"]
    },
    {
        id: 10,
        title: "مهرجان التراث التفاعلي",
        date: "2025-11-21",
        place: "المدينة الرياضية",
        category: "تراثية",
        desc: "المشاركة في صنع الفخار وتجربة المأكولات التقليدية",
        images: ["treth.jpg", "trath.jpg", "fkhar.JPG"], images_map: ["loc-shopping-horse-treth.jpg"]
    },
    {
        id: 11,
        title: "مباراة ودية بين نادي حطين وتشرين",
        date: "2025-11-21",
        place: "المدينة الرياضية",
        category: "رياضية",
        desc: "لقاء ودي يجمع بين ناديي تشرين وحطين وسط ترقب جماهيري كبير",
        images: ["match4.jpg", "match5.jpg", "match3.jpg", "match.jpg", "match2.jpg"], images_map: ["loc-shopping-horse-treth.jpg"]
    }
];





var btnAr = document.getElementById("btnAr");
var btnEn = document.getElementById("btnEn");

function changeLanguage(lang) {
    document.getElementsByTagName("html")[0].setAttribute("lang", lang);
    document.body.dir = (lang === "ar") ? "rtl" : "ltr";

    var elements = document.getElementsByClassName("lang");
    for (var i = 0; i < elements.length; i++) {
        var el = elements[i];
        var text = el.dataset[lang];  // استخدم dataset بدل getAttribute
        if (text) el.textContent = text;

        el.style.direction = (lang === "ar") ? "rtl" : "ltr";
        el.style.textAlign = (lang === "ar") ? "right" : "left";
    }
}
if (btnAr) btnAr.onclick = function () { changeLanguage("ar"); }; 
if (btnEn) btnEn.onclick = function () { changeLanguage("en"); };








// نجلب كل أزرار التصنيفات السريعة
var categoryButtons = document.getElementsByClassName("push-button");
// نجلب كل البطاقات
var cards = document.getElementsByClassName("card");

// إضافة حدث لكل زر
for (var i = 0; i < categoryButtons.length; i++) {
    categoryButtons[i].onclick = function () {
        var selectedCategory = this.textContent.trim(); // اسم التصنيف من الزر

        for (var j = 0; j < cards.length; j++) {
            var card = cards[j];
            // افترض أن التصنيف موجود في <p> الرابع في البطاقة (تعديل حسب HTML)
            var cardCategory = card.getElementsByTagName("p")[2].textContent.trim();

            // تحقق إذا كان التصنيف يطابق
            var found = (cardCategory === selectedCategory);

            // إظهار أو إخفاء البطاقة
            card.style.visibility = found ? "visible" : "hidden";
            card.style.position = found ? "relative" : "absolute";
            card.style.height = found ? "auto" : "0";
            card.style.margin = found ? "" : "0";
            
            if (show) found = true;
        }
        noResults.style.visibility = found ? "hidden" : "visible";
    };
}






// متغير عام يخزن الفعالية المختارة
var selectedEvent = null;

function SSelateddEvent(id) {
    for (var i = 0; i < relatedEvents.length; i++) {
        if (relatedEvents[i].id === id) {
            selectedEvent = relatedEvents[i];
            break;
        }
    }
}
// دالة تُستدعى عند الضغط على الرابط
function selectEvent(id) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id === id) {
            selectedEvent = events[i];
            break;
        }
    }
}
// --- استخراج رقم الفعالية من الرابط يدويًا ---
function getEventIdFromURL() {
    var link = document.location.href;
    var parts = link.split("id=");
    if (parts.length > 1) {
        return Number(parts[1]);
    } else {
        return null;
    }
}


function getRelatedEvents(currentEventId) {
    var currentEvent = null;
    for (var i = 0; i < events.length; i++) {
        if (events[i].id === currentEventId) {
            currentEvent = events[i];
            break;
        }
    }

    if (!currentEvent) return [];

    // نرجع فعاليات من نفس التصنيف
    var related = [];
    for (var j = 0; j < events.length; j++) {
        if (events[j].category === currentEvent.category && events[j].id !== currentEventId) {
            related[related.length] = events[j];
        }
    }

    return related;
}

var filterDate = document.getElementById("filterDate");
var filterCategory = document.getElementById("filterCategory");
var filterBtn = document.getElementById("filterBtn");
var cards = document.getElementsByClassName("card");
var noResults = document.getElementById("noResults");

filterBtn.onclick = function () {
    var selectedDate = filterDate.value;         // التاريخ المختار
    var selectedCategory = filterCategory.value; // التصنيف المختار
    var found = false;
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];

        // التاريخ الموجود في البطاقة
        var eventDate = card.getElementsByClassName("card-text")[0].textContent.trim();
        // التصنيف الموجود في البطاقة
        var category = card.getElementsByClassName("card-text")[2].textContent.trim();

        // الشرط لعرض البطاقة: تطابق التاريخ + تطابق التصنيف
        var show = ((selectedDate === "" || eventDate === selectedDate) &&
            (selectedCategory === "الكل" || category === selectedCategory));

        // تطبيق الأسلوب الجديد بدون setAttribute
        card.style.visibility = show ? "visible" : "hidden";
        card.style.position = show ? "relative" : "absolute";
        card.style.height = show ? "auto" : "0";
        card.style.margin = show ? "" : "0";

        if (show) found = true;
    }

    // التحكم برسالة عدم وجود نتائج
    noResults.style.visibility = found ? "hidden" : "visible";
};


function checkEmail() {
    var email = document.getElementById("email");
    var alertContainer = document.getElementById("alert-container");

    // تنظيف أي رسائل سابقة
    alertContainer.innerHTML = "";

    // التحقق إن كان الحقل فارغًا
    if (email.value.trim() === "") {
        showAlert("يرجى إدخال البريد الإلكتروني", "danger");
        email.focus();
        return false;
    }

    // التحقق من صيغة البريد
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(email.value)) {
        showAlert("صيغة البريد الإلكتروني غير صحيحة. مثال: name@example.com", "warning");
        email.focus();
        email.select();
        return false;
    }

    // إذا كل شيء صحيح
    showAlert("تم إدخال البريد الإلكتروني بنجاح ✅", "success");
    return false; // منع إعادة تحميل الصفحة
}

// دالة مساعدة لعرض الرسائل
function showAlert(message, type) {
    var alertContainer = document.getElementById("alert-container");

    var alertHTML = `
    <div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;

    alertContainer.innerHTML = alertHTML;

    // إغلاق الرسالة تلقائيًا بعد 4 ثوانٍ
    setTimeout(() => {
        var alert = document.querySelector(".alert");
        if (alert) {
            var bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
            bsAlert.close();
        }
    }, 4000);
}

// نجلب كل أزرار التصنيفات السريعة
var categoryButtons = document.getElementsByClassName("push-button");
// نجلب كل البطاقات
var cards = document.getElementsByClassName("card");

// إضافة حدث لكل زر
for (var i = 0; i < categoryButtons.length; i++) {
    categoryButtons[i].onclick = function () {
        var selectedCategory = this.textContent.trim(); // اسم التصنيف من الزر

        for (var j = 0; j < cards.length; j++) {
            var card = cards[j];
            // افترض أن التصنيف موجود في <p> الرابع في البطاقة (تعديل حسب HTML)
            var cardCategory = card.getElementsByTagName("p")[2].textContent.trim();
             
             // تحقق إذا كان التصنيف يطابق
             var found = (cardCategory === selectedCategory);

             // إظهار أو إخفاء البطاقة
             card.style.visibility = found ? "visible" : "hidden";
         }
            
    };
}


