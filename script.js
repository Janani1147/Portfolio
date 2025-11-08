// Mobile Menu Toggle
const menu = document.getElementById('mobile-menu');
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');

function toggleMenu() {
  menu.classList.toggle('translate-x-full');
  menu.classList.toggle('opacity-0');
}

menuBtn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(!name || !email || !message){
    alert("Please fill all fields.");
    return;
  }

  if(!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)){
    alert("Enter valid email.");
    return;
  }

  alert(`Thank you, ${name}! Your message has been sent.`);
  this.reset();
});
