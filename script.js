document.addEventListener('DOMContentLoaded', () => {
  // ১. কপি টু ক্লিপবোর্ড ও টোস্ট নোটিফিকেশন
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (navigator.clipboard && value) {
        navigator.clipboard.writeText(value).then(() => {
          showToast('কপি করা হয়েছে: ' + value);
        });
      }
    });
  });

  // ২. PDF হিসেবে সেভ / প্রিন্ট বাটন
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // ৩. স্ক্রল রিভিল অ্যানিমেশন
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
});
