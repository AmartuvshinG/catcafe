document.addEventListener('DOMContentLoaded', () => {

    // ── 1. AOS Animation Library ─────────────────────────────────────────────
    AOS.init({ duration: 900, once: true, offset: 60 });


    // ── 2. Fancybox Gallery ───────────────────────────────────────────────────
    $('[data-fancybox="gallery"]').fancybox({
        buttons: ["slideShow", "thumbs", "zoom", "fullScreen", "share", "close"],
        animationEffect: "zoom-in-out",
        transitionEffect: "fade",
        loop: true,
        protect: true
    });

    
    // ── 3. Navbar: scroll class + smooth active-link highlighting ────────────
    const header = document.querySelector('#master-header');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
        highlightNavLink();
    }, { passive: true });

    // Highlight whichever section is currently in view
    const sections   = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    function highlightNavLink() {
        let currentId = '';
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 100) currentId = sec.id;
        });
        navAnchors.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${currentId}`
                ? 'var(--terracotta)'
                : '';
        });
    }


    // ── 4. Mobile hamburger toggle ───────────────────────────────────────────
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks  = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });
    }


    // ── 5. Testimonials Slider ───────────────────────────────────────────────
    const reviews = document.querySelectorAll('.review');
    let currentItem = 0;

    function showReview(index) {
        reviews.forEach(r => r.classList.remove('active'));
        if (reviews[index]) reviews[index].classList.add('active');
    }

    const testSection = document.querySelector('#testimonials-section');
    if (testSection) {
        testSection.addEventListener('click', e => {
            if (e.target.closest('.next-btn')) {
                currentItem = (currentItem + 1) % reviews.length;
                showReview(currentItem);
            }
            if (e.target.closest('.prev-btn')) {
                currentItem = (currentItem - 1 + reviews.length) % reviews.length;
                showReview(currentItem);
            }
            if (e.target.closest('.random-btn')) {
                let next;
                do { next = Math.floor(Math.random() * reviews.length); }
                while (next === currentItem && reviews.length > 1);
                currentItem = next;
                showReview(currentItem);
            }
        });
    }


    // ── 6. Contact form feedback ─────────────────────────────────────────────
    const form = document.querySelector('#contact-section form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const original = btn.textContent;
            btn.textContent = 'SENT! ✔';
            btn.style.background = 'var(--terracotta)';
            setTimeout(() => {
                btn.textContent = original;
                btn.style.background = '';
                form.reset();
            }, 2500);
        });
    }

});
