// ============================================
// Mobile sidebar toggle
// ============================================
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const navToggle = document.getElementById('navToggle');

function closeSidebar(){
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}

navToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
});
overlay.addEventListener('click', closeSidebar);

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeSidebar);
});

// ============================================
// Active nav link on scroll
// ============================================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => observer.observe(sec));

// ============================================
// Terminal typing effect
// ============================================
const roles = [
  'AI/ML Engineer',
  'RAG Systems Builder',
  'Software Engineering Student',
  'Cybersecurity Alert Analyst'
];

const typedEl = document.getElementById('typedRole');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop(){
  const current = roles[roleIndex];

  if (!deleting){
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length){
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
    setTimeout(typeLoop, 55);
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0){
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 300);
      return;
    }
    setTimeout(typeLoop, 30);
  }
}

if (typedEl){
  typeLoop();
}

// ============================================
// Contact form (front-end only — replace action
// with a real backend / Formspree / EmailJS etc.)
// ============================================
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message){
      formNote.textContent = 'Please fill in every field.';
      return;
    }

    // Opens the user's mail client pre-filled with the message.
    // Swap this for Formspree / EmailJS / a backend endpoint for a fully working form.
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:trends.pvtlimited@gmail.com?subject=${subject}&body=${body}`;

    formNote.textContent = 'Opening your email client…';
    contactForm.reset();
  });
}
