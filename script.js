// Magnetic Cursor
const cursor = document.querySelector('.magnetic-cursor');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

if (cursor) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate update for better responsiveness
        cursorX = mouseX;
        cursorY = mouseY;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
    });

    function animateCursor() {
        // Smoother interpolation
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
}

// Cursor hover effects
if (cursor) {
    const hoverElements = document.querySelectorAll('a, button, .work-item, .contact-link, .skill-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (cursor) {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.borderColor = 'transparent';
            }
        });
        
        el.addEventListener('mouseleave', () => {
            if (cursor) {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.borderColor = 'var(--primary-color)';
            }
        });
    });
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Logo Character Animation
const logoChars = document.querySelectorAll('.logo-char');
logoChars.forEach((char, index) => {
    char.addEventListener('mouseenter', () => {
        char.style.transform = 'translateY(-5px) rotate(5deg)';
    });
    
    char.addEventListener('mouseleave', () => {
        char.style.transform = 'translateY(0) rotate(0)';
    });
});

// Hero Title Character Animation
const titleChars = document.querySelectorAll('.title-char');
titleChars.forEach((char, index) => {
    setTimeout(() => {
        char.classList.add('visible');
    }, index * 80);
});

// Floating Elements Animation
const floatElements = document.querySelectorAll('.float-element');
floatElements.forEach((element, index) => {
    const speed = parseFloat(element.getAttribute('data-speed')) || 2;
    let x = 0;
    let y = 0;
    const amplitude = 20;
    
    function float() {
        x += 0.01 * speed;
        y += 0.01 * speed;
        
        const offsetX = Math.sin(x) * amplitude;
        const offsetY = Math.cos(y) * amplitude;
        
        element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        
        requestAnimationFrame(float);
    }
    
    setTimeout(() => {
        float();
    }, index * 200);
    
    // Hover effect
    element.addEventListener('mouseenter', () => {
        element.style.transform = 'scale(1.2)';
        element.style.borderColor = 'var(--primary-color)';
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = '';
        element.style.borderColor = 'var(--border-color)';
    });
});

// CTA Button Animation
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        document.querySelector('#work').scrollIntoView({ behavior: 'smooth' });
    });
}

// Work Items Animation
const workItems = document.querySelectorAll('.work-item');
const workObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 150);
        }
    });
}, { threshold: 0.2 });

workItems.forEach(item => {
    workObserver.observe(item);
});

// Work Item Magnetic Effect
workItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) / 10;
        const moveY = (y - centerY) / 10;
        
        item.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translate(0, 0)';
    });
});

// Number Counter Animation
const statValues = document.querySelectorAll('.stat-value');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    entry.target.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    entry.target.textContent = target;
                    entry.target.classList.add('counted');
                }
            };
            
            updateCounter();
        }
    });
}, { threshold: 0.5 });

statValues.forEach(stat => {
    statsObserver.observe(stat);
});

// Skills Animation
const skillCards = document.querySelectorAll('.skill-card');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
                
                const skillLevel = entry.target.querySelector('.skill-level');
                const level = skillLevel.getAttribute('data-level');
                skillLevel.textContent = level + '%';
            }, index * 100);
        }
    });
}, { threshold: 0.3 });

skillCards.forEach(card => {
    skillsObserver.observe(card);
});

// Skill Card Rotation Effect
skillCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Text Reveal Animation
const revealElements = document.querySelectorAll('.hero-description, .about-text p, .contact-text');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// Current Year
document.getElementById('current-year').textContent = new Date().getFullYear();

// Section Title Animation
const sectionTitles = document.querySelectorAll('.section-title');
sectionTitles.forEach(title => {
    title.style.opacity = '0';
    title.style.transform = 'translateY(20px)';
    
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            }
        });
    }, { threshold: 0.3 });
    
    titleObserver.observe(title);
});

// Contact Link Hover Effect
const contactLinks = document.querySelectorAll('.contact-link');
contactLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        const arrow = link.querySelector('.link-arrow');
        arrow.style.transform = 'translateX(5px)';
    });
    
    link.addEventListener('mouseleave', () => {
        const arrow = link.querySelector('.link-arrow');
        arrow.style.transform = 'translateX(0)';
    });
});

// Parallax Effect for Floating Elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    floatElements.forEach((element, index) => {
        const speed = (index + 1) * 0.3;
        const currentTop = parseFloat(element.style.top) || 0;
        element.style.top = (currentTop + scrolled * speed * 0.01) + '%';
    });
});

// Random Glitch Effect on Title
const heroTitle = document.querySelector('.hero-title');
let glitchTimeout;

function glitchEffect() {
    const chars = heroTitle.querySelectorAll('.title-char');
    const randomChar = chars[Math.floor(Math.random() * chars.length)];
    
    if (randomChar && randomChar.classList.contains('visible')) {
        randomChar.style.transform = `translateY(${Math.random() * 10 - 5}px) rotateX(${Math.random() * 20 - 10}deg)`;
        randomChar.style.opacity = '0.7';
        
        setTimeout(() => {
            randomChar.style.transform = '';
            randomChar.style.opacity = '';
        }, 150);
    }
    
    glitchTimeout = setTimeout(glitchEffect, 4000 + Math.random() * 2000);
}

// Start glitch effect after title animation
setTimeout(() => {
    glitchEffect();
}, 3000);

// Work Link Click Effect
const workLinks = document.querySelectorAll('.work-link');
workLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        link.style.transform = 'translateX(20px)';
        setTimeout(() => {
            link.style.transform = '';
        }, 300);
    });
});

// Scroll Progress Indicator
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const scrollPercent = (scrolled / (docHeight - windowHeight)) * 100;
    
    if (scrollIndicator) {
        scrollIndicator.style.opacity = scrollPercent > 5 ? '0.3' : '1';
    }
});
