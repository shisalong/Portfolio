document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Scroll Animations (Intersection Observer)
    // ----------------------------------------------------
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                // Optional: Stop observing once revealed for one-time animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-text');
    revealElements.forEach(el => observer.observe(el));

    // Trigger hero animations immediately on load
    setTimeout(() => {
        const heroElements = document.querySelectorAll('#hero .reveal-text');
        heroElements.forEach(el => el.classList.add('is-revealed'));
    }, 100);

    // ----------------------------------------------------
    // 2. Hero Subtitle Typewriter
    // ----------------------------------------------------
    const phrases = ["Dream", "Believe", "Become", ":)"];
    const typewriterText = document.getElementById('typewriter-text');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    if (typewriterText) {
        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typewriterText.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typewriterText.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typingSpeed = isDeleting ? 25 : 50; // 25ms delete, 50ms type (slightly slower for realism)
            
            // Randomize typing speed slightly for realism
            if (!isDeleting) typingSpeed += Math.random() * 25;
            
            if (!isDeleting && charIndex === currentPhrase.length) {
                typingSpeed = 1500; // Hold for 1.5 seconds at the end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 300; // Brief pause before typing next word
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start typing after initial reveal delay
        setTimeout(type, 1000);
    }

    // ----------------------------------------------------
    // 3. Cursor Reflection (Subtle Follow)
    // ----------------------------------------------------
    const cursorReflection = document.querySelector('.cursor-reflection');
    
    if (cursorReflection && window.matchMedia("(pointer: fine)").matches) {
        // Show reflection only on devices with a mouse
        
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Fade in on first move
            if (cursorReflection.style.opacity === '') {
                cursorReflection.style.opacity = '1';
            }
        });

        // Smooth follow animation
        const updateCursor = () => {
            // Easing factor (lower is smoother/slower)
            const ease = 0.1;
            
            currentX += (mouseX - currentX) * ease;
            currentY += (mouseY - currentY) * ease;
            
            cursorReflection.style.left = `${currentX}px`;
            cursorReflection.style.top = `${currentY}px`;
            
            requestAnimationFrame(updateCursor);
        };
        
        updateCursor();
    }

    // ----------------------------------------------------
    // 4. Mock GitHub Contribution Graph
    // ----------------------------------------------------
    const graphGrid = document.getElementById('graph-grid');
    if (graphGrid) {
        const numCells = 52 * 7; // 52 weeks * 7 days
        for (let i = 0; i < numCells; i++) {
            const cell = document.createElement('div');
            cell.classList.add('graph-cell');
            
            // Randomly assign a contribution level (0 to 4)
            // Weight it so 0 (no contribution) is most common
            const rand = Math.random();
            let level = 0;
            if (rand > 0.6) level = 1;
            if (rand > 0.8) level = 2;
            if (rand > 0.9) level = 3;
            if (rand > 0.95) level = 4;
            
            if (level > 0) {
                cell.setAttribute('data-level', level);
            }
            
            graphGrid.appendChild(cell);
        }
    }

    // ----------------------------------------------------
    // 5. Magnetic Buttons (Subtle Hover Effect)
    // ----------------------------------------------------
    const magneticElements = document.querySelectorAll('.magnetic');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const h = rect.width / 2;
            const v = rect.height / 2;
            
            const x = e.clientX - rect.left - h;
            const y = e.clientY - rect.top - v;
            
            // Adjust the divisor to control the intensity of the magnetic effect
            const pullX = x / 15;
            const pullY = y / 15;
            
            el.style.transform = `translate(${pullX}px, ${pullY}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0px, 0px)`;
            // Ensure transition applies when leaving (longer relaxation time)
            el.style.transition = `transform 600ms cubic-bezier(0.16, 1, 0.3, 1)`;
        });
        
        el.addEventListener('mouseenter', () => {
            // Apply a subtle transition for smoother tracking
            el.style.transition = `transform 150ms cubic-bezier(0.16, 1, 0.3, 1)`;
        });
    });

    // ----------------------------------------------------
    // 6. Liquid Glass Dynamic Lighting
    // ----------------------------------------------------
    const liquidGlassCards = document.querySelectorAll('.liquid-glass');
    
    liquidGlassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ----------------------------------------------------
    // 7. SPA Router Logic
    // ----------------------------------------------------
    const navLinksList = document.querySelectorAll('.nav-links a, .nav-logo');
    const pages = document.querySelectorAll('.page-section');
    
    function navigateTo(pageId) {
        const activePage = document.querySelector('.page-section.active');
        if (activePage && activePage.id === pageId) return; // Already on page
        
        if (activePage) {
            activePage.style.opacity = 0;
            setTimeout(() => {
                activePage.classList.remove('active');
                activePage.style.display = 'none';
                
                const newPage = document.getElementById(pageId);
                if (newPage) {
                    newPage.style.display = 'block';
                    // trigger reflow
                    void newPage.offsetWidth;
                    newPage.classList.add('active');
                    newPage.style.opacity = 1;
                    
                    // Re-trigger reveal animations for new page
                    const revealElements = newPage.querySelectorAll('.reveal-up, .reveal-text');
                    revealElements.forEach(el => {
                        el.classList.remove('is-revealed');
                        setTimeout(() => el.classList.add('is-revealed'), 50);
                    });
                }
            }, 500); // Wait for fade out
        } else {
            const newPage = document.getElementById(pageId);
            if (newPage) {
                newPage.style.display = 'block';
                void newPage.offsetWidth;
                newPage.classList.add('active');
                newPage.style.opacity = 1;
            }
        }
        
        // Update URL hash
        window.history.pushState(null, '', '#' + pageId.replace('page-', ''));
        
        // Scroll to top safely
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    navLinksList.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                let targetId = href.substring(1);
                
                // Map section IDs to page IDs
                if (targetId === 'hero') targetId = 'home';
                if (targetId === 'projects') targetId = 'work';
                if (targetId === 'skills') targetId = 'expertise';
                if (targetId === 'experience') targetId = 'expertise';
                
                navigateTo('page-' + targetId);
            }
        });
    });
    
    // Initial load logic based on hash
    let initialHash = window.location.hash.substring(1);
    if (!initialHash) initialHash = 'home';
    if (initialHash === 'hero') initialHash = 'home';
    if (initialHash === 'projects') initialHash = 'work';
    if (initialHash === 'skills' || initialHash === 'experience') initialHash = 'expertise';
    
    // Hide all initially
    pages.forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
        p.style.opacity = 0;
    });
    
    const targetPage = document.getElementById('page-' + initialHash) || document.getElementById('page-home');
    targetPage.style.display = 'block';
    targetPage.classList.add('active');
    targetPage.style.opacity = 1;

});
