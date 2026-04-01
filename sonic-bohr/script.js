// script.js
// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Synchronize Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time)=>{
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Cursor logic
const cursor = document.querySelector('.cursor');
const hoverTargets = document.querySelectorAll('.hover-target, a, button, input, textarea');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
        cursor.classList.add('hovering');
    });
    target.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovering');
    });
});

// Scroll Progress Bar
gsap.to('.scroll-progress', {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
    }
});

// Navbar Background
ScrollTrigger.create({
    start: 'top -50',
    end: 99999,
    toggleClass: {className: 'scrolled', targets: '.navbar'}
});

// Preloader & Hero Animations
const heroTl = gsap.timeline({ paused: true });
heroTl.fromTo('.hero-title', { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: "back.out(1.5)" })
      .fromTo('.hero-subtitle', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "back.out(1.2)" }, "-=1.0")
      .fromTo('.hero-content .btn', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "back.out(1.5)" }, "-=0.8");

const loaderTl = gsap.timeline();
loaderTl.fromTo('.loader-text', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'expo.out' })
        .to('.loader-text', { opacity: 0, duration: 0.5, delay: 0.8 })
        .to('.preloader', { yPercent: -100, duration: 1, ease: 'expo.inOut' })
        .call(() => heroTl.play(), null, "-=0.5");

// Split Text Animation for Section Titles
document.querySelectorAll('.section-title').forEach(title => {
    const text = title.innerText;
    title.innerHTML = text.split('').map(char => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
    gsap.fromTo(title.querySelectorAll('.char'), 
        { y: 50, opacity: 0, rotationX: -90 },
        { y: 0, opacity: 1, rotationX: 0, stagger: 0.02, duration: 0.8, ease: 'back.out(1.5)', 
          scrollTrigger: { trigger: title, start: 'top 85%' } 
        }
    );
});

// Hero Parallax
gsap.to('.hero-bg', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    }
});

// About Section Reveal & Parallax
gsap.fromTo('.about-text > *', 
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.1, duration: 1.2, ease: "back.out(1.2)",
      scrollTrigger: {
          trigger: '.about',
          start: 'top 70%'
      }
    }
);

gsap.fromTo('.about-image-wrap',
    { clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)' },
    { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.8, ease: 'expo.inOut',
      scrollTrigger: {
          trigger: '.about',
          start: 'top 70%'
      }
    }
);

gsap.to('.about-image-inner', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

// Initial reveal for menu items with cutout effect
gsap.fromTo('.menu-item',
    { clipPath: 'inset(100% 0 0 0)', y: 50 },
    { clipPath: 'inset(0% 0 0 0)', y: 0, stagger: 0.15, duration: 1.5, ease: "back.out(1.2)",
      scrollTrigger: {
          trigger: '.menu',
          start: 'top 60%'
      }
    }
);

// Menu Horizontal Scroll
const menuTrack = document.querySelector('.menu-track');
const getScrollAmount = () => -(menuTrack.scrollWidth - window.innerWidth + 100);

const tween = gsap.to(menuTrack, {
  x: getScrollAmount,
  ease: "none"
});

ScrollTrigger.create({
  trigger: ".menu-scroll-container",
  start: "top 20%",
  end: () => `+=${getScrollAmount() * -1}`,
  pin: true,
  animation: tween,
  scrub: 1,
  invalidateOnRefresh: true,
});

// Experience Sticky Scroll (Storytelling)
const expSteps = document.querySelectorAll('.exp-step');
const expImgs = document.querySelectorAll('.exp-img');

if (window.innerWidth > 1024) {
    ScrollTrigger.create({
        trigger: ".experience",
        start: "top top",
        end: "+=2000",
        pin: ".experience-sticky",
        scrub: true,
        onUpdate: (self) => {
            const progress = self.progress;
            let activeIndex = 0;
            if (progress > 0.33 && progress < 0.66) activeIndex = 1;
            else if (progress >= 0.66) activeIndex = 2;

            // Change Active Classes
            expSteps.forEach((step, index) => {
                if (index === activeIndex) {
                    step.classList.add('active');
                    gsap.to(step, {opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.2)"});
                } else {
                    step.classList.remove('active');
                    gsap.to(step, {opacity: 0, y: index < activeIndex ? -30 : 30, duration: 0.6, ease: "power3.inOut"});
                }
            });

            // Images
            expImgs.forEach((img, index) => {
                if(index === activeIndex) {
                    img.classList.add('active');
                } else {
                    img.classList.remove('active');
                }
            });
        }
    });

    // Initialize state
    gsap.set(expSteps[0], {opacity: 1, y: 0});
    expSteps.forEach((s,i) => { if(i>0) gsap.set(s, {opacity:0, y:30})});

} else {
    // Basic reveal for mobile
    gsap.set('.exp-step', {opacity: 1, position: 'relative', y: 0, marginBottom: '2rem'});
    gsap.set('.exp-img', {opacity: 1, position: 'absolute', y: 0});
    expImgs.forEach((img, i) => {
        if (i===0) img.classList.add('active');
    });
}

// Fade in Testimonials
gsap.fromTo('.test-card',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "back.out(1.2)",
      scrollTrigger: {
          trigger: '.testimonials',
          start: 'top 80%'
      }
    }
);

// Fade in Contact
gsap.fromTo('.contact-grid > *',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "back.out(1.2)",
      scrollTrigger: {
          trigger: '.contact',
          start: 'top 80%'
      }
    }
);

// Smooth anchor scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            lenis.scrollTo(target);
        }
    });
});

// Magnetic Buttons
document.querySelectorAll('.btn, .nav-btn, .nav-links a').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    });
});
