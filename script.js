document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('orderForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // يمنع إعادة تحميل الصفحة

            // جلب البيانات من الحقول
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const city = document.getElementById('city').value;
            const productType = document.getElementById('productType').value;
            const brand = document.getElementById('brand').value;
            const model = document.getElementById('model').value;
            const notes = document.getElementById('notes').value;

            // ⚠️ ضع رقم الواتساب الخاص بك هنا (بدون + وبدون 0)
            // مثال: إذا كان رقمك 0612345678 اكتب 212612345678
            const myNumber = "212694923434"; 

            // تجهيز نص الرسالة
            let message = "🛒 *طلب جديد من NAPOLI STORE*\n\n";
            message += "👤 *الاسم:* " + name + "\n";
            message += "📞 *الهاتف:* " + phone + "\n";
            message += "📍 *المدينة:* " + city + "\n";
            message += "📱 *النوع:* " + productType + "\n";
            message += "🏷️ *العلامة:* " + brand + "\n";
            message += "📦 *الموديل:* " + model + "\n";
            
            if (notes.trim() !== "") {
                message += "📝 *ملاحظات:* " + notes + "\n";
            }

            // إنشاء الرابط
            const url = "https://wa.me/" + myNumber + "?text=" + encodeURIComponent(message);
            
            // فتح واتساب
            window.open(url, '_blank');
        });
    }
});
