// =========================================================
// DevPath - Full Interactive Script (Dark Mode, FAQ & Hamburger)
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // 1. تفعيل الأسئلة الشائعة (FAQ Accordion Interactivity)
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(el => el.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 2. التنقل السلس بين الأقسام (Smooth Scroll)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
            if (targetId === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 3. تفعيل زرار الوضع الداكن (Dark Mode Toggle)
  const darkModeToggle = document.getElementById('dark-mode-toggle');

  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');

      if (document.body.classList.contains('dark-mode')) {
        darkModeToggle.innerHTML = '<i class="fa-solid fa-sun"></i> Light';
      } else {
        darkModeToggle.innerHTML = '<i class="fa-solid fa-moon"></i> Dark';
      }
    });
  }

  // 4. تفعيل قائمة الموبايل (Hamburger Menu Interactivity)
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');

      // التبديل بين أيقونة القائمة وأيقونة الإغلاق X
      const icon = hamburgerBtn.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });
  }

});
