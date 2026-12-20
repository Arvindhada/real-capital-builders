/* ============================================
   REAL CAPITAL BUILDERS — Complete JavaScript
   Handling interactions, animations, filters, etc.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    const header = document.getElementById('header');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
            menuToggle.classList.toggle('active');
            // Prevent body scroll when menu is open
            document.body.classList.toggle('no-scroll');
        });

        // Close menu when clicking navigation links
        const navLinks = nav.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                menuToggle.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // 2. Sticky Header & Back to Top Button on Scroll
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (backToTopBtn) {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        // Dynamic Active Navigation Link based on scroll section
        updateActiveNavLink();
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Active Navigation link handler
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav__link');

    function updateActiveNavLink() {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // 3. Scroll Reveal Animations (using Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // If this element contains counter numbers, start counting
                    const counters = entry.target.querySelectorAll('.hero__stat-number');
                    if (counters.length > 0) {
                        counters.forEach(counter => startCounter(counter));
                    }
                    
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('revealed'));
        const counters = document.querySelectorAll('.hero__stat-number');
        counters.forEach(counter => startCounter(counter));
    }

    // 4. Stat Counter Animation Function
    function startCounter(counterElement) {
        const targetCount = parseInt(counterElement.getAttribute('data-count'), 10);
        let currentCount = 0;
        const duration = 1500; // ms
        const increment = targetCount / (duration / 16); // 60 FPS rough calculation
        
        function updateCount() {
            currentCount += increment;
            if (currentCount >= targetCount) {
                counterElement.textContent = targetCount;
            } else {
                counterElement.textContent = Math.floor(currentCount);
                requestAnimationFrame(updateCount);
            }
        }
        
        requestAnimationFrame(updateCount);
    }

    // 5. Projects Gallery Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(button => button.classList.remove('active'));
            // Set active on clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 6. Contact Form Validation and Demo Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            if (!name || !phone || !service) {
                alert('Please fill in all required fields (Name, Phone, and Service).');
                return;
            }

            // Create submit button spinner state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <span class="spinner"></span>';

            // Custom style for CSS spinner
            const style = document.createElement('style');
            style.innerHTML = `
                .spinner {
                    display: inline-block;
                    width: 16px;
                    height: 16px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-radius: 50%;
                    border-top-color: #fff;
                    animation: spin 0.8s ease-in-out infinite;
                    margin-left: 8px;
                    vertical-align: middle;
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);

            // Simulate form submission to backend / Formspree/ Email
            setTimeout(() => {
                alert(`Thank you, ${name}! Your consultation request for ${service.replace('-', ' ')} has been received. Real Capital Builders will contact you shortly.`);
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1500);
        });
    }

    // 7. FAQ Accordion Toggle
    const faqQuestions = document.querySelectorAll('.faq__question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const parentItem = question.closest('.faq__item');
            
            // Toggle active class on this item
            parentItem.classList.toggle('active');
            
            // Close other items (optional, accordion style)
            const allItems = document.querySelectorAll('.faq__item');
            allItems.forEach(item => {
                if (item !== parentItem) {
                    item.classList.remove('active');
                }
            });
        });
    });

    // 8. Download Sample Invoice Simulator
    const downloadInvoiceBtn = document.getElementById('download-invoice-btn');
    if (downloadInvoiceBtn) {
        downloadInvoiceBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Downloading Real Capital Builders sample structural invoice breakdown (PDF)...');
        });
    }

    // 9. Interactive Lightbox Photo Gallery Modal
    let currentGalleryImages = [];
    let currentGalleryIndex = 0;

    // Create modal element if not exists
    let lightboxModal = document.getElementById('lightbox-modal');
    if (!lightboxModal) {
        lightboxModal = document.createElement('div');
        lightboxModal.id = 'lightbox-modal';
        lightboxModal.className = 'lightbox-modal';
        lightboxModal.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" id="lightbox-close">&times;</button>
                <button class="lightbox-prev" id="lightbox-prev">&#10094;</button>
                <img src="" alt="Project Photo" class="lightbox-image" id="lightbox-img">
                <button class="lightbox-next" id="lightbox-next">&#10095;</button>
                <div class="lightbox-counter" id="lightbox-counter">Photo 1 of 3</div>
            </div>
        `;
        document.body.appendChild(lightboxModal);
    }

    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    function updateLightbox() {
        if (currentGalleryImages.length > 0) {
            lightboxImg.src = currentGalleryImages[currentGalleryIndex];
            lightboxCounter.textContent = `Photo ${currentGalleryIndex + 1} of ${currentGalleryImages.length}`;
        }
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightboxModal.classList.remove('active');
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
            updateLightbox();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length;
            updateLightbox();
        });
    }

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
        }
    });

    // Attach click listener to all project cards with data-gallery
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const galleryAttr = card.getAttribute('data-gallery');
            if (galleryAttr) {
                currentGalleryImages = galleryAttr.split(',');
            } else {
                const img = card.querySelector('img');
                if (img) currentGalleryImages = [img.src];
            }
            if (currentGalleryImages.length > 0) {
                currentGalleryIndex = 0;
                updateLightbox();
                lightboxModal.classList.add('active');
            }
        });
    });

    // 10. Testimonial Carousel Slider Handler
    const carousel = document.querySelector('.testimonials-carousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');

    if (carousel && prevBtn && nextBtn) {
        const updateActiveDot = () => {
            const scrollLeft = carousel.scrollLeft;
            const card = carousel.querySelector('.testimonial-card');
            if (!card) return;
            const cardWidth = card.clientWidth + 24; // width + gap
            const activeIndex = Math.round(scrollLeft / cardWidth);
            
            dots.forEach((dot, index) => {
                if (index === activeIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        };

        carousel.addEventListener('scroll', updateActiveDot);

        prevBtn.addEventListener('click', () => {
            const card = carousel.querySelector('.testimonial-card');
            if (!card) return;
            const cardWidth = card.clientWidth + 24;
            carousel.scrollBy({
                left: -cardWidth,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            const card = carousel.querySelector('.testimonial-card');
            if (!card) return;
            const cardWidth = card.clientWidth + 24;
            carousel.scrollBy({
                left: cardWidth,
                behavior: 'smooth'
            });
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const card = carousel.querySelector('.testimonial-card');
                if (!card) return;
                const cardWidth = card.clientWidth + 24;
                carousel.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                });
            });
        });
    }
});


