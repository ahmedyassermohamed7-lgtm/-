document.addEventListener('DOMContentLoaded', function() {
    
    // ================= 1. تسلسل الأنيميشن عند فتح الموقع =================
    const ring = document.getElementById('animatedRing');
    const textWrapper = document.getElementById('animatedText');
    const heroBg = document.getElementById('heroBg');
    const cascadeItems = document.querySelectorAll('.cascade-item');

    // 1. تشغيل تأثير البوابة الزمنية (الغسالة) فوراً
    setTimeout(() => {
        ring.classList.add('spin-anim');
    }, 100);

    // 2. ظهور النص بعد 1.2 ثانية (في اللحظة التي تفتح فيها البوابة وتستقر)
    setTimeout(() => {
        textWrapper.classList.add('text-loaded');
    }, 1200);

    // 3. ظهور الخلفية بتأثير الـ Blur بعد 1.5 ثانية
    setTimeout(() => {
        heroBg.classList.add('bg-loaded');
    }, 1500);

    // 4. ظهور باقي العناصر المتتالية (الأزرار والأخبار)
    setTimeout(() => {
        cascadeItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 200); 
        });
    }, 2000);


    // ================= 2. برمجة القائمة الجانبية المنبثقة =================
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const closeSidebarBtn = document.getElementById('closeSidebar');
    const mainSidebar = document.getElementById('mainSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    function openSidebar() {
        mainSidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // منع التمرير في الصفحة الأساسية
    }

    function closeSidebar() {
        mainSidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // إعادة التمرير
    }

    menuToggleBtn.addEventListener('click', openSidebar);
    closeSidebarBtn.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);


    // ================= 3. برمجة تقليب الأخبار (Pagination) =================
    const newsItems = document.querySelectorAll('.news-item');
    const prevBtn = document.getElementById('prevPageBtn');
    const nextBtn = document.getElementById('nextPageBtn');
    const pageNumberDisplay = document.getElementById('pageNumberDisplay');
    
    const itemsPerPage = 4; // عدد الأخبار في كل صفحة (زي الصورة)
    const totalPages = Math.ceil(newsItems.length / itemsPerPage);
    let currentPage = 1;

    function showPage(page) {
        // حساب البداية والنهاية للأخبار المطلوبة
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;

        // إخفاء كل الأخبار أولاً
        newsItems.forEach(item => {
            item.style.display = 'none';
        });

        // إظهار الأخبار الخاصة بالصفحة الحالية فقط
        for(let i = startIndex; i < endIndex; i++) {
            if(newsItems[i]) {
                newsItems[i].style.display = 'flex';
            }
        }

        pageNumberDisplay.textContent = page;
    }

    // أزرار التقليب
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            showPage(currentPage);
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
        }
    });

    // تشغيل الصفحة الأولى مبدئياً
    showPage(1);

});