// ===== HEADER DATE & TIME =====
function updateHeaderDateTime(){
  const now = new Date();
  const options = { 
    weekday:'short',
    year:'numeric',
    month:'short',
    day:'numeric',
    hour:'2-digit',
    minute:'2-digit',
    second:'2-digit'
  };
  const formatted = now.toLocaleDateString('en-US', options);
  const el = document.getElementById('header-datetime');
  if(el) el.textContent = formatted;
}
updateHeaderDateTime();
setInterval(updateHeaderDateTime, 1000);


// ===== TYPING EFFECT =====
function typeEffect(selector){
  const el = document.querySelector(selector);
  if(!el) return;

  const text = el.getAttribute('data-text');
  el.innerHTML = '';
  let i = 0;

  function type(){
    if(i < text.length){
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 40);
    }
  }
  type();
}
typeEffect('.about-typing');


// ===== REVIEWS AUTO SCROLL =====
const reviewsWrapper = document.querySelector('.reviews-wrapper');

function autoScrollReviews(){
  if(!reviewsWrapper) return;

  reviewsWrapper.scrollLeft += 0.3;

  if(
    reviewsWrapper.scrollLeft + reviewsWrapper.clientWidth
    >= reviewsWrapper.scrollWidth - 5
  ){
    reviewsWrapper.scrollLeft = 0;
  }
  requestAnimationFrame(autoScrollReviews);
}
autoScrollReviews();


// ===== CONTACT FORM SUCCESS =====
const contactForm = document.querySelector('.contact-form');

if(contactForm){
  contactForm.addEventListener('submit', e=>{
    e.preventDefault();

    contactForm.classList.add('success');

    setTimeout(()=>{
      contactForm.reset();
      contactForm.classList.remove('success');
    },3000);
  });
}


// ===== BACK TO TOP =====
document.addEventListener("DOMContentLoaded", () => {
  const backToTop = document.getElementById("backToTop");
  if(!backToTop) return;

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
