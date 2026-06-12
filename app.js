document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. NAVIGATION & SCROLL HANDLERS
       ========================================================================== */
    const header = document.getElementById('main-header');
    const backToTopBtn = document.getElementById('back-to-top');

    // Header scroll background toggle & Back to Top visibility
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Back to top scroll action
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       2. MOBILE NAVIGATION MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu visibility
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       3. HERO TYPING ANIMATION
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const words = ["Frontend Developer", "React Specialist", "UI/UX Enthusiast", "JavaScript Engineer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Deleting text
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Delete faster
        } else {
            // Typing text
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Normal typing speed
        }

        // Handle word transitions
        if (!isDeleting && charIndex === currentWord.length) {
            // Hold the word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Delay before typing next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Initialize typing effect
    if (typingText) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       4. SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       5. SKILLS PROGRESS ANIMATION
       ========================================================================== */
    const skillsSection = document.getElementById('skills');
    const skillProgresses = document.querySelectorAll('.skill-progress');

    // Store target widths in a data attribute and reset actual width to 0
    skillProgresses.forEach(progress => {
        const targetWidth = progress.style.width;
        progress.setAttribute('data-target-width', targetWidth);
        progress.style.width = '0%';
    });

    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillProgresses.forEach(progress => {
                    const target = progress.getAttribute('data-target-width');
                    progress.style.width = target;
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       6. ACTIVE NAVIGATION LINK ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const navObserverOptions = {
        root: null,
        threshold: 0.3,
        rootMargin: '-80px 0px -40% 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));

    /* ==========================================================================
       7. PROJECTS FILTER GALLERY
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                // Reset animation classes
                card.classList.remove('fade-in', 'fade-out');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow to restart animation
                    void card.offsetWidth;
                    card.classList.add('fade-in');
                } else {
                    card.classList.add('fade-out');
                    // Delay display:none to let fade-out animation play
                    setTimeout(() => {
                        if (card.classList.contains('fade-out')) {
                            card.style.display = 'none';
                        }
                    }, 400);
                }
            });
        });
    });

    /* ==========================================================================
       8. CONTACT FORM VALIDATION & SUBMISSION WITH TOASTS
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('btn-submit-form');
    const toastContainer = document.getElementById('toast-container');

    // Create toast notification helper
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type} glass-panel`;
        
        toast.innerHTML = `
            <div class="toast-icon"><i class="fa-solid fa-circle-check"></i></div>
            <div class="toast-text">${message}</div>
            <div class="toast-close"><i class="fa-solid fa-xmark"></i></div>
        `;
        
        toastContainer.appendChild(toast);

        // Close button click
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            toast.style.animation = 'slideInLeft 0.3s reverse forwards';
            setTimeout(() => toast.remove(), 300);
        });

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideInLeft 0.3s reverse forwards';
                setTimeout(() => toast.remove(), 300);
            }
        }, 4000);
    }

    // Form inputs and errors
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email.toLowerCase());
    }

    function checkInputValidity(input, errorElement, validationFn = (val) => val.trim() !== '') {
        const value = input.value;
        const isValid = validationFn(value);
        const formGroup = input.parentElement;

        if (!isValid) {
            formGroup.classList.add('invalid');
            return false;
        } else {
            formGroup.classList.remove('invalid');
            return true;
        }
    }

    // Remove invalid class on input typing
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        input.addEventListener('input', () => {
            input.parentElement.classList.remove('invalid');
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate all inputs
            const isNameValid = checkInputValidity(nameInput);
            const isEmailValid = checkInputValidity(emailInput, null, validateEmail);
            const isSubjectValid = checkInputValidity(subjectInput);
            const isMessageValid = checkInputValidity(messageInput);

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                // Disable button and show loading state
                submitBtn.disabled = true;
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

                // Simulate form submission to backend (API call)
                setTimeout(() => {
                    showToast('Thank you! Your message has been sent successfully.', 'success');
                    
                    // Reset fields
                    contactForm.reset();
                    
                    // Reset button state
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 1500);
            } else {
                showToast('Please correct the validation errors in the form.', 'error');
            }
        });
    }

});
