document.addEventListener('DOMContentLoaded', function() {
    // Typed.js initialization
    const typedElement = document.querySelector('.typed-text');
    
    if (typedElement) {
        const options = {
            strings: ['NodeJS Developer', 'React Developer', 'Full Stack Developer'],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true
        };
        
        const typed = new Typed('.typed-text', options);
    }
    
    // Add index to nav links for staggered animation
    document.querySelectorAll('.nav-links li').forEach((item, index) => {
        item.style.setProperty('--i', index);
    });

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Scroll to section when clicking on nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Add a highlight effect to the target section
                targetSection.classList.add('highlight-section');
                setTimeout(() => {
                    targetSection.classList.remove('highlight-section');
                }, 1500);
                
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transition = `all ${getComputedStyle(document.documentElement).getPropertyValue('--transition-speed')} ease`;
        });
    });

    // Header scroll effect
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Section Animation
    const sections = document.querySelectorAll('section');
    const skillItems = document.querySelectorAll('.skill-item');
    
    function checkVisibility() {
        const triggerBottom = window.innerHeight * 0.8;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            
            if (sectionTop < triggerBottom) {
                section.classList.add('visible');
            }
        });
        
        skillItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            
            if (itemTop < triggerBottom) {
                item.classList.add('visible');
            }
        });
    }
    
    // Skills Animation
    const skillsSection = document.querySelector('.skills');
    const progressBars = document.querySelectorAll('.progress');
    
    function showProgress() {
        progressBars.forEach(progress => {
            const value = progress.getAttribute('style');
            progress.setAttribute('style', 'width: 0');
            
            setTimeout(() => {
                progress.setAttribute('style', value);
            }, 200);
        });
    }
    
    if (skillsSection && progressBars.length > 0) {
        window.addEventListener('scroll', function() {
            const sectionPos = skillsSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight / 1.3;
            
            if (sectionPos < screenPos) {
                showProgress();
            }
        });
    }
    
    // Check visibility on load and scroll
    window.addEventListener('scroll', checkVisibility);
    window.addEventListener('load', checkVisibility);

    // Animate contact items
    const contactItems = document.querySelectorAll('.contact-item');
    const contactSection = document.querySelector('#contact');
    
    function animateContactItems() {
        const triggerBottom = window.innerHeight * 0.8;
        const sectionTop = contactSection.getBoundingClientRect().top;
        
        if (sectionTop < triggerBottom) {
            contactItems.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('visible');
                }, 150 * index);
            });
            
            // Animate social links
            const socialLinks = document.querySelector('.social-links');
            if (socialLinks) {
                setTimeout(() => {
                    socialLinks.classList.add('visible');
                }, 150 * contactItems.length);
            }
        }
    }
    
    if (contactSection) {
        window.addEventListener('scroll', animateContactItems);
        window.addEventListener('load', animateContactItems);
    }
    
    // Contact Form Submission with validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Add floating label effect
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    input.parentElement.classList.remove('focused');
                }
            });
            
            // Check if input has value on page load
            if (input.value.trim() !== '') {
                input.parentElement.classList.add('focused');
            }
        });
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            let isValid = true;
            let errorMessage = '';
            
            if (!name.trim()) {
                isValid = false;
                errorMessage = 'Please enter your name.';
            } else if (!email.trim() || !email.includes('@')) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            } else if (!subject.trim()) {
                isValid = false;
                errorMessage = 'Please enter a subject.';
            } else if (!message.trim()) {
                isValid = false;
                errorMessage = 'Please enter your message.';
            }
            
            if (!isValid) {
                // Create or update error message element
                let errorElement = document.getElementById('form-error');
                if (!errorElement) {
                    errorElement = document.createElement('div');
                    errorElement.id = 'form-error';
                    errorElement.style.color = 'var(--accent-color)';
                    errorElement.style.marginBottom = '15px';
                    errorElement.style.fontSize = '0.9rem';
                    contactForm.prepend(errorElement);
                }
                errorElement.textContent = errorMessage;
                return;
            }
            
            // Here you would typically send the form data to a server
            // For now, we'll just log it to the console
            console.log('Form submitted:', { name, email, subject, message });
            
            // Create success message
            const successElement = document.createElement('div');
            successElement.textContent = 'Thank you for your message! I will get back to you soon.';
            successElement.style.color = 'var(--success-color, #28a745)';
            successElement.style.padding = '15px';
            successElement.style.marginBottom = '15px';
            successElement.style.borderRadius = '5px';
            successElement.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
            successElement.style.border = '1px solid rgba(40, 167, 69, 0.2)';
            
            // Remove any existing error message
            const errorElement = document.getElementById('form-error');
            if (errorElement) {
                errorElement.remove();
            }
            
            // Add success message
            contactForm.prepend(successElement);
            
            // Reset form
            contactForm.reset();
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successElement.style.opacity = '0';
                successElement.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    successElement.remove();
                }, 500);
            }, 5000);
            
            // Reset form input states
            formInputs.forEach(input => {
                input.parentElement.classList.remove('focused');
            });
        });
    }
});