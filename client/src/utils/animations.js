import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const animateHero = (headlineRef, ctaRef) => {
    const tl = gsap.timeline();
    tl.fromTo(headlineRef,
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power4.out' }
    ).fromTo(ctaRef,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'back.out(1.7)' },
        "-=0.5"
    );
};

export const animateFloatingBlobs = (blobClass) => {
    gsap.to(blobClass, {
        x: "random(-20, 20)",
        y: "random(-20, 20)",
        duration: "random(3, 5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
            amount: 2,
            from: "random"
        }
    });
};

export const scrollReveal = (elements) => {
    elements.forEach((el) => {
        gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });
};

export const animateStats = (statRefs) => {
    statRefs.forEach((ref) => {
        const target = parseInt(ref.innerText);
        gsap.from(ref, {
            innerText: 0,
            duration: 2,
            snap: { innerText: 1 },
            ease: "power2.out",
            scrollTrigger: {
                trigger: ref,
                start: "top 90%"
            }
        });
    });
};
