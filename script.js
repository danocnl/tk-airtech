/* ============================================================
   TK AIRTECH — JavaScript
   Sections:
     1. Nav
     2. Mobile Menu
     3. Scroll Reveal
     4. Scroll-to-top
     5. Smooth Scroll
     6. Quote Form
     7. Project Modal
   ============================================================ */


/* ─── 1. Nav ─────────────────────────────────────────────── */

const nav     = document.getElementById('mainNav');
const logoTxt = document.querySelector('.logo-tk-text');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 60;
    nav.classList.toggle('scrolled', scrolled);
    if (logoTxt) logoTxt.setAttribute('fill', scrolled ? '#1a2744' : '#ffffff');
}, { passive: true });


/* ─── 2. Mobile Menu ─────────────────────────────────────── */

const burger = document.getElementById('burger');
const mob    = document.getElementById('mobMenu');

burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mob.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

function closeMenu() {
    burger.classList.remove('open');
    mob.classList.remove('open');
    document.body.style.overflow = '';
}


/* ─── 3. Scroll Reveal ───────────────────────────────────── */

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            revealObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ─── 4. Scroll-to-top ───────────────────────────────────── */

const stBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    stBtn.classList.toggle('vis', window.scrollY > 600);
}, { passive: true });

stBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ─── 5. Smooth Scroll ───────────────────────────────────── */

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});


/* ─── 6. Quote Form ──────────────────────────────────────── */

const form    = document.getElementById('quoteForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
    const name  = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !phone || !email) {
        e.preventDefault();
        alert('Please fill in your name, phone number and email address.');
        return;
    }

    /* Fall back to mailto if Formspree is not yet configured */
    if (form.action.includes('YOUR_FORM_ID')) {
        e.preventDefault();
        const job  = document.getElementById('jobType').value;
        const msg  = document.getElementById('message').value;
        const subj = encodeURIComponent('Quote Request — TK Airtech Website');
        const body = encodeURIComponent(
            `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nJob Type: ${job || 'Not specified'}\n\nMessage:\n${msg || '—'}`
        );
        window.location.href = `mailto:info@tkairtech.co.uk?subject=${subj}&body=${body}`;
        form.style.display    = 'none';
        success.style.display = 'block';
    }
});

/* Show success state after Formspree redirects back */
if (window.location.search.includes('success')) {
    if (form)    form.style.display    = 'none';
    if (success) success.style.display = 'block';
}


/* ─── 7. Project Modal ───────────────────────────────────── */

/*
 * To add or edit projects, update the array below.
 * Each project needs a title and an images array of URLs.
 * Replace picsum.photos URLs with real photo URLs when ready.
 */
const projects = [
    {
        title: 'Split System Installation — Residential Home, Bromley',
        images: [
            'https://picsum.photos/seed/42/1200/900',
            'https://picsum.photos/seed/57/1200/900',
            'https://picsum.photos/seed/63/1200/900',
            'https://picsum.photos/seed/78/1200/900',
            'https://picsum.photos/seed/91/1200/900',
            'https://picsum.photos/seed/105/1200/900',
        ],
    },
    {
        title: 'Multi-Room Commercial System — Office Suite, Canary Wharf',
        images: [
            'https://picsum.photos/seed/112/1200/900',
            'https://picsum.photos/seed/127/1200/900',
            'https://picsum.photos/seed/134/1200/900',
            'https://picsum.photos/seed/149/1200/900',
            'https://picsum.photos/seed/158/1200/900',
            'https://picsum.photos/seed/171/1200/900',
            'https://picsum.photos/seed/183/1200/900',
            'https://picsum.photos/seed/196/1200/900',
            'https://picsum.photos/seed/204/1200/900',
            'https://picsum.photos/seed/217/1200/900',
            'https://picsum.photos/seed/229/1200/900',
        ],
    },
    {
        title: 'Annual Service & Deep Clean — Restaurant, Greenwich',
        images: [
            'https://picsum.photos/seed/318/1200/900',
            'https://picsum.photos/seed/327/1200/900',
            'https://picsum.photos/seed/336/1200/900',
            'https://picsum.photos/seed/345/1200/900',
        ],
    },
];

let activeProject = null;
let activeIdx     = 0;

function openProject(idx) {
    activeProject = projects[idx];
    activeIdx     = 0;

    document.getElementById('modalTitle').innerHTML =
        `<strong>${activeProject.title}</strong> &nbsp;·&nbsp; ${activeProject.images.length} photos`;
    document.getElementById('modalTotal').textContent = activeProject.images.length;

    const thumbsEl = document.getElementById('modalThumbs');
    thumbsEl.innerHTML = activeProject.images.map((src, i) =>
        `<div class="modal-thumb${i === 0 ? ' active' : ''}" onclick="goToImg(${i})">
            <img src="${src}" alt="Photo ${i + 1}" loading="lazy">
        </div>`
    ).join('');

    updateModalImg(false);
    document.getElementById('projectModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('projectModal').classList.remove('open');
    document.body.style.overflow = '';
}

function changeImg(dir) {
    activeIdx = (activeIdx + dir + activeProject.images.length) % activeProject.images.length;
    updateModalImg(true);
}

function goToImg(idx) {
    activeIdx = idx;
    updateModalImg(true);
}

function updateModalImg(animate) {
    const img = document.getElementById('modalImg');
    if (animate) img.style.opacity = '0';
    img.src    = activeProject.images[activeIdx];
    img.onload = () => { img.style.opacity = '1'; };

    document.getElementById('modalCur').textContent = activeIdx + 1;

    document.querySelectorAll('.modal-thumb').forEach((t, i) => {
        t.classList.toggle('active', i === activeIdx);
    });

    const activeThumb = document.querySelector('.modal-thumb.active');
    if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

/* Close on backdrop click */
document.getElementById('projectModal').addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});

/* Keyboard navigation */
document.addEventListener('keydown', function (e) {
    if (!document.getElementById('projectModal').classList.contains('open')) return;
    if (e.key === 'Escape')     closeModal();
    if (e.key === 'ArrowLeft')  changeImg(-1);
    if (e.key === 'ArrowRight') changeImg(1);
});

/* Touch swipe */
let touchX = 0;
document.getElementById('projectModal').addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
}, { passive: true });
document.getElementById('projectModal').addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) changeImg(diff > 0 ? 1 : -1);
}, { passive: true });
