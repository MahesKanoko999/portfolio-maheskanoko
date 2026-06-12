// Animasi halaman detail — pola sama dengan index.html
document.addEventListener('DOMContentLoaded', () => {
    // Navbar saat scroll: latar blur setelah turun, sembunyi saat scroll ke bawah
    const nav = document.querySelector('nav');
    let lastY = window.scrollY;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;

        nav.classList.toggle('nav-scrolled', y > 80);

        if (y > lastY && y > 300) {
            nav.classList.add('nav-hidden');
        } else {
            nav.classList.remove('nav-hidden');
        }
        lastY = y;
    }, { passive: true });

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.fade-in').forEach(elem => {
        gsap.fromTo(elem,
            { y: 40, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out"
            }
        );
    });

    gsap.utils.toArray('.case-hero img, .gallery img').forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            },
            y: 30,
            ease: "none"
        });
    });
});
