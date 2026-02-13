/*
  script.js
  Small interactive behaviors:
   - Mobile nav toggle
   - Contact form handling (opens mailto)
   - Simple scrollspy for active nav links
*/

document.addEventListener('DOMContentLoaded', function(){
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    const isOpen = nav.style.display === 'flex';
    nav.style.display = isOpen ? 'none' : 'flex';
  });

  // Contact form: validate and open default mail client via mailto link
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      alert('Please fill all fields.');
      return;
    }
    // Compose mailto: link so user's mail client opens with prefilled content
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
    window.location.href = `mailto:shwetadudhe44@gmail.com?subject=${subject}&body=${body}`;
  });

  // Scrollspy: highlight nav links based on section in view
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a');

  function onScroll(){
    const scrollPos = window.scrollY + 120; // offset for header
    sections.forEach(section => {
      if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight){
        navLinks.forEach(a => a.classList.remove('active'));
        const cur = document.querySelector(`.nav a[href='#${section.id}']`);
        if(cur) cur.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
});
