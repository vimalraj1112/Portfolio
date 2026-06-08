
(function(){

/* Cursor */
const cursor = document.getElementById('cursor');
if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .skill-tag, .project-card, .project-featured').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('expanded'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('expanded'));
  });
} else {
  cursor.style.display = 'none';
}

/* Nav scroll */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* Mobile menu */
const menuBtn = document.getElementById('menuBtn');
const menuClose = document.getElementById('menuClose');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');
const openMenu = () => { mobileMenu.classList.add('open'); overlay.style.display = 'block'; };
const closeMenu = () => { mobileMenu.classList.remove('open'); overlay.style.display = 'none'; };
menuBtn.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);
document.querySelectorAll('.mobile-nav-link').forEach(a => a.addEventListener('click', closeMenu));

/* ── UNIQUE ANIMATION 1: Floating particles ── */
const particleContainer = document.getElementById('heroParticles');
if (particleContainer && window.innerWidth > 480) {
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${60 + Math.random() * 40}%;
      --dur: ${7 + Math.random() * 10}s;
      --delay: ${-Math.random() * 12}s;
      --dx: ${(Math.random() - 0.5) * 80}px;
      width: ${1 + Math.random() * 2}px;
      height: ${1 + Math.random() * 2}px;
      opacity: ${0.3 + Math.random() * 0.5};
    `;
    // alternate to teal for some particles
    if (Math.random() > 0.65) p.style.background = '#00C8A0';
    particleContainer.appendChild(p);
  }
}

(function setupMobileNavigation() {
    console.log("hello")
    const menuBtn = document.getElementById('menuBtn');
    const menuClose = document.getElementById('menuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function openMenu() {
    mobileMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);

    // Close menu when a nav link is clicked
    mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
    });
})();


/* ── UNIQUE ANIMATION 2: Hero name char-by-char ── */
(function splitHeroName() {
  const nameEl = document.querySelector('.hero-name');
  if (!nameEl) return;
  const lines = ['Vimal','Raj'];
  nameEl.innerHTML = '';
  lines.forEach((line, li) => {
    const span = document.createElement('span');
    if (li === 1) { span.style.color = 'var(--amber)'; span.style.display = 'block'; }
    [...line].forEach((ch, ci) => {
      const c = document.createElement('span');
      c.className = 'char';
      c.textContent = ch === ' ' ? '\u00a0' : ch;
      c.style.setProperty('--cd', (0.3 + li * 0.25 + ci * 0.06) + 's');
      span.appendChild(c);
    });
    nameEl.appendChild(span);
  });
})();

/* ── UNIQUE ANIMATION 3: Magnetic card tilt ── */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.project-featured, .project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ── UNIQUE ANIMATION 4: Section heading word split ── */
document.querySelectorAll('.section-heading').forEach(h => {
  const text = h.innerHTML;
  // Only split if it's plain text (no child elements)
  if (h.children.length === 0) {
    h.innerHTML = text.split(' ').map(w =>
      `<span class="word"><span class="word-inner">${w}</span></span>`
    ).join(' ');
  }
});

/* Typing animation */
const words = ['Full-Stack Developer', 'Python Developer', 'React Developer', 'Flask & Django'];
let wi = 0, ci = 0, deleting = false;
const typingEl = document.getElementById('typingEl');

function type() {
  const word = words[wi];
  if (!deleting) {
    typingEl.textContent = word.slice(0, ci + 1);
    ci++;
    if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    setTimeout(type, 80);
  } else {
    typingEl.textContent = word.slice(0, ci - 1);
    ci--;
    if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
    setTimeout(type, 45);
  }
}
setTimeout(type, 1200);

/* Intersection observer for reveals */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal, .project-featured, .project-card, .timeline-item, .section-heading').forEach(el => io.observe(el));

/* Staggered skill tags */
const skillIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-tag').forEach((tag, i) => {
        setTimeout(() => tag.classList.add('visible'), i * 55);
      });
      skillIO.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.skills-tags').forEach(g => skillIO.observe(g));

/* Staggered project grid */
const grid = document.querySelector('.projects-grid');
if (grid) {
  const cardIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        grid.querySelectorAll('.project-card').forEach((c, i) => {
          setTimeout(() => c.classList.add('visible'), i * 100);
        });
        cardIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });
  cardIO.observe(grid);
}

/* ── UNIQUE ANIMATION 5: Counter for stat numbers on scroll ── */
/* (hero scroll indicator pulse already handled by CSS) */

/* Form */
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
const sendBtn = document.getElementById('sendBtn');
if (form) {
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  try {
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending..."
    const result = await emailjs.send(
      "service_jutuoen",
      "template_uasqu2l",
      {
        from_name: name,
        from_email: email,
        message: message
      }
    );

    console.log(result);

    formMsg.style.display = 'block';
    sendBtn.disabled = false
    sendBtn.textContent = 'Sent ✓';

      setTimeout(() => {
        form.reset();
        formMsg.style.display = 'none';
        sendBtn.textContent = 'Send →';
        sendBtn.disabled = false;
      }, 3000);

    } catch (error) {
      console.error("EmailJS Error:", error);

      formMsg.textContent = 'Failed to send message.';
      formMsg.style.display = 'block';

      sendBtn.textContent = 'Send →';
      sendBtn.disabled = false;
    }

});
}
})();
