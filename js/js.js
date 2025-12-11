  // ريلود للصفحه
function reloadPage() {
    // تقوم بإعادة تحميل الصفحة الحالية بالكامل.
    history.go(0);
}
// عند الضغط علي الهيدير يفتح القائمه و يغلقها عند الضغط علي اي مكان
// يتم تنفيذ الكود بالكامل بعد اكتمال تحميل هيكل الصفحة (DOM)
document.addEventListener('DOMContentLoaded', function () {
    // الحصول على زر تبديل القائمة (عادة أيقونة الهامبرغر)
    const menuIcon = document.querySelector('.toggle-menu');
    // الحصول على عنصر روابط التنقل الرئيسي (القائمة نفسها)
    const navLinks = document.querySelector('.nav-links');
    // الحصول على عنصر جسم الصفحة
    const body = document.querySelector('body');
    // الحصول على جميع الروابط داخل القائمة
    const navItems = document.querySelectorAll('.nav-links a');

    // 💡 دالة جديدة: إغلاق قائمة التنقل عند التمرير في وضع الهاتف
    function closeMenuOnScroll() {
        // تحديد أقصى عرض للشاشة لاعتباره وضع "الهاتف" (768px كنقطة توقف شائعة)
        const mobileBreakpoint = 768; 
        
        // التحقق من شرطين: (1) هل القائمة مفتوحة؟ AND (2) هل عرض الشاشة صغير (وضع الهاتف)؟
        if (navLinks.classList.contains('open') && window.innerWidth <= mobileBreakpoint) {
            // إغلاق القائمة بإزالة الفئة 'open'
            navLinks.classList.remove('open');
            body.classList.remove("no-scroll")
        }
    }
    // تبديل القائمة عند النقر على الأيقونة
    menuIcon.addEventListener('click', function (e) {
        // منع انتشار حدث النقر للأعلى 
        e.stopPropagation();
        // تبديل فئة 'open' لفتحها أو إغلاقها عبر CSS
        navLinks.classList.toggle('open');
        body.classList.toggle("no-scroll")
    });

    // إغلاق القائمة عند النقر خارجها
    body.addEventListener('click', function () {
        // التحقق مما إذا كانت القائمة مفتوحة حالياً
        if (navLinks.classList.contains('open')) {
            // إغلاق القائمة بإزالة الفئة 'open'
            navLinks.classList.remove('open');
            body.classList.remove("no-scroll")
        }
    });

    // إغلاق القائمة عند النقر على أي عنصر داخلها (رابط)
    navItems.forEach(item => {
        item.addEventListener('click', function () {
            // التحقق مما إذا كانت القائمة مفتوحة
            if (navLinks.classList.contains('open')) {
                // إغلاق القائمة بعد النقر على الرابط
                navLinks.classList.remove('open');
                body.classList.remove("no-scroll")
            }
        });
    });
});

// مصفوفة لتخزين عناصر سلة المشتريات
let cart = [];
// رقم الهاتف الثابت لعمليات التواصل
const phoneNumber = "201098626918"; 
// متغير ثابت يمثل إجمالي عدد المنتجات المتاحة
const totalProducts = 10;

// الحصول على العناصر الرئيسية لواجهة السلة
const cartSidebar = document.getElementById('cart-sidebar');
// التغطية (الخلفية المعتمة)
const cartOverlay = document.getElementById('cart-overlay');
// الزر العائم للسلة الذي يظهر عدد المنتجات
const cartFloatButton = document.getElementById('cart-float-button');
// التغطية الخاصة بنافذة التأكيد (المودال)
const modalOverlay = document.getElementById('modal-overlay');

// دالة لإخفاء السلة الجانبية
function hideCart() {
    // إزالة فئة 'open' لإخفاء شريط السلة
    cartSidebar.classList.remove('open');
    // إخفاء التغطية الخلفية
    cartOverlay.classList.remove('visible');
    body.classList.remove("no-scroll")
    // إظهار الزر العائم مرة أخرى
    cartFloatButton.style.display = 'flex'; 
}

// دالة لفتح وإغلاق السلة الجانبية بتبديل حالتها
function toggleCart() {
    // التحقق من حالة السلة الحالية
    const isCartOpen = cartSidebar.classList.contains('open');
    if (isCartOpen) {
        // إذا كانت مفتوحة، قم بإخفائها
        hideCart();
    } else {
        // إذا كانت مغلقة، قم بفتحها
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('visible');
        body.classList.add("no-scroll")
        // إخفاء الزر العائم عند فتح السلة
        cartFloatButton.style.display = 'none'; 
    }
}
// ربط النقر على الزر العائم بدالة التبديل
cartFloatButton.addEventListener('click', toggleCart);
// ربط النقر على التغطية الخلفية بدالة الإخفاء
cartOverlay.addEventListener('click', hideCart);

// دالة لعرض تنبيه مخصص لفترة قصيرة
function showAlert(message) {
    const alertElement = document.getElementById('custom-alert');
    const messageElement = document.getElementById('alert-message');
    
    // وضع نص الرسالة داخل التنبيه
    messageElement.textContent = message;
    // إضافة الفئة 'show' لإظهار التنبيه
    alertElement.classList.add('show');
    
    // إخفاء التنبيه بعد 3 ثوانٍ
    setTimeout(() => {
        alertElement.classList.remove('show');
    }, 2000);
}

// دالة لعرض نافذة التأكيد (لتأكيد إفراغ السلة)
function showConfirmModal() {
    // إظهار نافذة التأكيد
    modalOverlay.classList.add('active');
    
    // تعريف الإجراء عند النقر على زر "نعم" للتأكيد
    document.getElementById('confirm-yes').onclick = () => {
        modalOverlay.classList.remove('active'); // إخفاء النافذة
        performClearCart(); // تنفيذ دالة إفراغ السلة
        showAlert('تم إفراغ سلة المشتريات بالكامل.'); // إظهار تنبيه النجاح
    };

    // تعريف الإجراء عند النقر على زر "لا" للإلغاء
    document.getElementById('confirm-no').onclick = () => {
        modalOverlay.classList.remove('active'); // إخفاء النافذة فقط
    };
}

// إغلاق نافذة التأكيد عند النقر على التغطية الخلفية نفسها
modalOverlay.addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') {
        modalOverlay.classList.remove('active');
    }
});

// دالة لإظهار نافذة "لا توجد نتائج" للبحث
function showNoResultsModal() {
    document.getElementById('no-results-modal').style.display = 'flex';
}

// دالة لإخفاء نافذة "لا توجد نتائج" للبحث
function hideNoResultsModal() {
    document.getElementById('no-results-modal').style.display = 'none';
}

// الدالة الأساسية لتحديث عرض محتوى السلة والإجماليات
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    // عنصر عرض عدد المنتجات الكلي في الزر العائم
    const cartCountElement = cartFloatButton.querySelector('span'); 
    let total = 0; // إجمالي قيمة الطلبات
    let totalItems = 0; // إجمالي عدد القطع في السلة

    // مسح المحتوى القديم لقائمة المنتجات
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        // عرض رسالة "السلة فارغة" إذا كانت المصفوفة فارغة
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: #999;">السلة فارغة حالياً.</p>';
        cartTotalElement.textContent = '0 جنيه';
    } else {
        // المرور على كل عنصر في مصفوفة السلة لإنشاء عرضها
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal; // إضافة قيمة المنتج الإجمالية إلى الإجمالي الكلي
            totalItems += item.quantity; // إضافة كمية المنتج إلى إجمالي القطع

            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            // إنشاء هيكل HTML لعنصر المنتج داخل السلة
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <small>${item.quantity} × ${item.price} ج.م</small>
                </div>
                <div class="cart-item-controls">
                    <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button style="background-color: var(--discount-color); color: white;" onclick="removeFromCart(${item.id})">x</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement); // إضافة العنصر الجديد إلى قائمة السلة
        });

        // تحديث عرض الإجمالي الكلي
        cartTotalElement.textContent = `${total.toFixed(0)} جنيه`;
    }

    // تحديث عدد القطع في الزر العائم
    cartCountElement.textContent = totalItems.toFixed(0);
}

// دالة لإضافة منتج جديد أو زيادة كمية منتج موجود في السلة
function addToCart(id, name, price) {
    const quantityInput = document.getElementById(`quantity-${id}`);
    const quantity = parseInt(quantityInput.value);
    // البحث عن المنتج في السلة
    const existingItemIndex = cart.findIndex(item => item.id === id);
    const button = document.getElementById(`btn-${id}`);

    if (existingItemIndex > -1) {
        // إذا كان المنتج موجوداً: زيادة الكمية الحالية
        cart[existingItemIndex].quantity += quantity;
        showAlert(` تم زيادة ${name} إلى ${cart[existingItemIndex].quantity} في السلة.`);
    } else {
        // إذا كان المنتج جديداً: إضافته إلى مصفوفة السلة
        cart.push({ id, name, price, quantity });
        showAlert(` تم إضافة ${name} إلى السلة.`);
    }

    // تغيير شكل زر الإضافة مؤقتاً بعد الإضافة
    button.classList.add('added');
    button.textContent = ' تمت الإضافة';
    // إعادة الزر إلى حالته الأصلية بعد ثانيتين
    setTimeout(() => {
        button.classList.remove('added');
        button.textContent = 'أضف إلى السلة';
    }, 2000);

    // إعادة قيمة حقل الكمية إلى 1 بعد الإضافة
    quantityInput.value = 1;

    // تحديث عرض السلة بعد التغيير
    updateCartDisplay();
}

// دالة لتحديث كمية منتج معين في السلة
function updateCartItemQuantity(id, newQuantity) {
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        if (newQuantity <= 0) {
            // إذا أصبحت الكمية صفر أو أقل، يتم حذف المنتج
            removeFromCart(id);
        } else {
            // تحديث الكمية وتحديث العرض
            cart[itemIndex].quantity = newQuantity;
            updateCartDisplay();
        }
    }
}

// دالة لحذف منتج معين من السلة بالكامل
function removeFromCart(id) {
    // إنشاء مصفوفة جديدة بدون المنتج المحذوف
    cart = cart.filter(item => item.id !== id);
    // تحديث عرض السلة
    updateCartDisplay();
    showAlert('🗑️ تم حذف المنتج من السلة.');
}

// دالة لبدء عملية إفراغ السلة
function clearCart() {
    if (cart.length === 0) {
        // عرض تنبيه إذا كانت السلة فارغة بالفعل
        showAlert(' السلة فارغة بالفعل.');
        return;
    }
    // عرض نافذة التأكيد قبل الإفراغ
    showConfirmModal();
}

// دالة التنفيذ الفعلي لإفراغ السلة
function performClearCart() {
    cart = []; // مسح جميع عناصر المصفوفة
    updateCartDisplay(); // تحديث العرض
    hideCart(); // إغلاق السلة الجانبية
}

// دالة للتحقق من أن الكمية المدخلة صالحة (لا تقل عن 1)
function validateQuantity(input) {
    if (input.value === "" || parseInt(input.value) < 1) {
        input.value = 1; // تعيين القيمة إلى 1 إذا كانت غير صالحة
    }
}

// دالة لتغيير قيمة حقل كمية المنتج (+1 أو -1) قبل إضافته للسلة
function changeProductQuantity(id, change) {
    const input = document.getElementById(`quantity-${id}`);
    let current = parseInt(input.value);
    let newQuantity = current + change;
    if (newQuantity >= 1) {
        input.value = newQuantity;
    }
}

// دالة لإتمام عملية الشراء (إنشاء رابط واتساب للطلب)
function checkout() {
    if (cart.length === 0) {
        showAlert(' السلة فارغة! لا يمكن إتمام الشراء.');
        return;
    }

    let orderDetails = "أرغب في طلب المنتجات التالية:\n\n";
    let total = 0;
    
    // بناء رسالة الطلب التفصيلية من محتويات السلة
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        orderDetails += `${index + 1}. ${item.name} (×${item.quantity}) - السعر: ${itemTotal} ج.م\n`;
    });

    orderDetails += `\nالإجمالي الكلي: ${total.toFixed(0)} جنيه`;
    orderDetails += "\n\nالرجاء تأكيد الطلب وتحديد طريقة الدفع والتوصيل. شكراً.";
    
    // إنشاء رابط واتساب يحتوي على رقم الهاتف ورسالة الطلب المشفرة
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderDetails)}`;
    // فتح الرابط في نافذة جديدة
    window.open(whatsappLink, '_blank');
}
// استدعاء الدالة لتحديث عرض السلة عند تحميل الصفحة
updateCartDisplay();
    
// دالة خاصة لإرسال طلب عطر مخصص عبر واتساب
function sendToWhatsapp() {
    // تعريف العناصر (حقول الإدخال في النموذج)
    var nameInput = document.getElementById("name");
    var phoneInput = document.getElementById("phone");
    var typeInput = document.getElementById("type");
    var perfumeNameInput = document.getElementById("perfumeName");

    // استخراج القيم من الحقول
    var name = nameInput.value;
    var phone = phoneInput.value;
    var type = typeInput.value;
    var perfumeName = perfumeNameInput.value;

    // التحقق من أن الحقول الأساسية ليست فارغة
    if(name === "" || perfumeName === "" || phone === "") {
        showError(); // عرض رسالة خطأ
        return;
    }

    // إرسال البيانات للواتس
    var businessNumber = "201098626918"; 
    // بناء رسالة واتساب منسقة
    var message = `*طلب عطر جديد*%0a` + 
                  `👤 *الاسم:* ${name}%0a` +
                  `📱 *رقم التواصل:* ${phone}%0a` +
                  `🧴 *النوع:* ${type}%0a` +
                  `🏷️ *اسم العطر:* ${perfumeName}`;

    var url = `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');

    // --- كود إفراغ الخانات بعد الإرسال ---
    nameInput.value = "";
    phoneInput.value = "";
    perfumeNameInput.value = "";
    typeInput.selectedIndex = 0; // إعادة القائمة المنسدلة للخيار الأول
}

// دالة لعرض رسالة خطأ منبثقة (عندما تكون بيانات النموذج ناقصة)
function showError() {
    var popup = document.getElementById("error-popup");
    popup.style.display = "block";
    // إخفاء رسالة الخطأ بعد 3 ثوانٍ
    setTimeout(function() {
        popup.style.display = "none";
    }, 2000);
}
// --- Start Scroll Animation Logic ---
document.addEventListener('DOMContentLoaded', function() {
    // تحديد العناصر التي نريد تطبيق الحركة عليها
    // هنا قمنا باختيار كروت المنتجات، العناوين الرئيسية، القسم الخاص، والفوتر
    const elementsToAnimate = document.querySelectorAll('.product-card, .main-title, .special, .footer, .landing .text');

    // إعداد مراقب الحركة (Intersection Observer)
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // إذا ظهر العنصر في الشاشة
            if (entry.isIntersecting) {
                entry.target.classList.add('active'); // تفعيل كلاس الظهور
                observer.unobserve(entry.target); // إيقاف المراقبة (ليظهر مرة واحدة فقط ولا يختفي مجدداً)
            }
        });
    }, {
        threshold: 0.15 // يبدأ الظهور عندما يظهر 15% من العنصر في الشاشة
    });

    // إضافة الكلاس المبدئي وبدء المراقبة لكل عنصر
    elementsToAnimate.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
});
// --- End Scroll Animation Logic ---