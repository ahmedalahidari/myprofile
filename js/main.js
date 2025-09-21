// //add in header on scroll
let header=document.querySelector("header") 
window.onscroll =function(){
    if(this.scrollY>=50){
        header.classList.add("active")
    }else{
        header.classList.remove("active")
    }
}

 
// navbar 
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');

    // تبديل الأيقونة
    if(navbar.classList.contains('active')){
        menuToggle.innerHTML = '&times;'; // × عند الفتح
    } else {
        menuToggle.innerHTML = '&#9776;'; // ☰ عند الإغلاق
    }
});
 

// عند الضفط على الصوره
const imgContainers = document.querySelectorAll('.img_container');

imgContainers.forEach(container => {
    const img = container.querySelector('img');
    const popup = container.querySelector('.popup');
    const closeBtn = popup.querySelector('.close-popup');

    // عند الضغط على الصورة
    img.addEventListener('click', () => {
        popup.classList.add('active');
    });

    // عند الضغط على زر الإغلاق
    closeBtn.addEventListener('click', () => {
        popup.classList.remove('active');
    });
});


//  اعاده تشغيل الدائره
const circles = document.querySelectorAll('.skill-circle');

function animateCircle(circle) {
  const progress = circle.getAttribute('data-progress');
  const level = circle.getAttribute('data-level');
  const innerCircle = circle.querySelector('.progress-circle');
  const percentEl = circle.querySelector('.skill-percent');
  const levelEl = circle.querySelector('.skill-level');

  // إعادة ضبط قبل الحركة
  innerCircle.style.transition = 'none';
  innerCircle.style.strokeDashoffset = 377;
  percentEl.textContent = '';
  levelEl.textContent = '';

  // تأخير قليل لإعادة تشغيل الأنيميشن
  setTimeout(() => {
    innerCircle.style.transition = 'stroke-dashoffset 1.5s ease';
    const offset = 377 - (377 * progress) / 100;
    innerCircle.style.strokeDashoffset = offset;
    percentEl.textContent = progress + '%';
    levelEl.textContent = level;
  }, 50);
}

// تشغيل عند الوصول لقسم skills
let skillsSection = document.getElementById('skills');
let observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      circles.forEach(circle => animateCircle(circle));
    }
  });
},{threshold: 0.5});

observer.observe(skillsSection);

// عند مرور الماوس يشغل من جديد
circles.forEach(circle => {
  circle.addEventListener('mouseenter', () => {
    animateCircle(circle);
  });
});


//testimonials   الاراء حق العملاء
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

document.querySelector('.next').addEventListener('click', () => {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
});

document.querySelector('.prev').addEventListener('click', () => {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
});




 

 