/* 
   UNIQUE POWER SOLUTIONS - MASTER JAVASCRIPT
   Features: Hero Slider, Mobile Menu, Scroll Reveal, Number Counter, Testimonial Carousel, Contact Form Validation, WhatsApp Popup Form, Back to Top
*/

document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------
       0. MINDAXIS CRM SCRIPTS & ASSETS AUTO-LOADER
    ------------------------------------------------------------- */
    if (typeof window !== 'undefined' && !window.MindAxisCRM) {
        if (!document.querySelector('script[src*="crm-config.js"]')) {
            const scConfig = document.createElement('script');
            scConfig.src = 'assets/js/crm-config.js';
            document.head.appendChild(scConfig);
        }
        if (!document.querySelector('script[src*="crm-api.js"]')) {
            const scApi = document.createElement('script');
            scApi.src = 'assets/js/crm-api.js';
            document.head.appendChild(scApi);
        }
    }

    /* -------------------------------------------------------------
       1. STICKY HEADER & MOBILE NAVIGATION DRAWER
    ------------------------------------------------------------- */
    const header = document.getElementById('header');
    const topBar = document.querySelector('.top-bar');
    const hamburgerBtn = document.getElementById('mobileToggle') || document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    // Combine top-bar and header into a single sticky wrapper
    if (topBar && header && !document.querySelector('.global-header-wrapper')) {
        const wrapper = document.createElement('div');
        wrapper.className = 'global-header-wrapper';
        wrapper.style.position = 'sticky';
        wrapper.style.top = '0';
        wrapper.style.zIndex = '99999';
        
        topBar.parentNode.insertBefore(wrapper, topBar);
        wrapper.appendChild(topBar);
        wrapper.appendChild(header);

        // Reset the header's sticky property since the wrapper handles it now
        header.style.position = 'relative';
        header.style.zIndex = 'auto';
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile nav toggle (Keep ONLY the 3 lines hamburger icon)
    if (hamburgerBtn && !hamburgerBtn.dataset.boundToggle) {
        hamburgerBtn.dataset.boundToggle = 'true';
        hamburgerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            hamburgerBtn.classList.toggle('open');
            navMenu?.classList.toggle('active');
            navMenu?.classList.toggle('open');
        });
    }

    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && (navMenu.classList.contains('active') || navMenu.classList.contains('open')) && !navMenu.contains(e.target) && !hamburgerBtn?.contains(e.target)) {
            navMenu.classList.remove('active');
            navMenu.classList.remove('open');
            hamburgerBtn?.classList.remove('open');
            document.querySelectorAll('.has-dropdown.open').forEach(item => item.classList.remove('open'));
        }
    });

    // In mobile view, insert a prominent "All Products" button inside mega dropdown if not already present
    document.querySelectorAll('.mega-dropdown').forEach(dropdown => {
        if (!dropdown.querySelector('.mega-all-products-bar')) {
            const bar = document.createElement('div');
            bar.className = 'mega-all-products-bar';
            bar.innerHTML = '<a href="products.html" class="mega-all-products-btn"><span><i class="fa-solid fa-boxes-stacked" style="margin-right:8px;"></i> All Products</span> <i class="fa-solid fa-arrow-right"></i></a>';
            dropdown.insertBefore(bar, dropdown.firstChild);
        }
    });

    // Dropdown toggle on mobile (when clicking dropdown icon)
    const dropdownIcons = document.querySelectorAll('.has-dropdown .drop-icon');
    dropdownIcons.forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const parentDropdown = icon.closest('.has-dropdown');
            if (parentDropdown) {
                parentDropdown.classList.toggle('open');
            }
        });
    });

    // Close mobile nav when clicking navigation links or quote button
    document.querySelectorAll('.nav-link, .mobile-nav-quote a, .mega-links a, .mega-all-products-btn').forEach(link => {
        link.addEventListener('click', (e) => {
            // Do not close nav drawer if clicking on the dropdown icon directly
            if (e.target.closest('.drop-icon')) {
                return;
            }

            // If it's the main dropdown trigger link (e.g., "Products") on mobile
            const parentDropdown = link.closest('.has-dropdown');
            if (parentDropdown && link.classList.contains('nav-link') && window.innerWidth <= 991) {
                // If dropdown is NOT open yet, first tap opens the dropdown
                if (!parentDropdown.classList.contains('open')) {
                    e.preventDefault();
                    e.stopPropagation();
                    parentDropdown.classList.add('open');
                    return;
                }

                // If dropdown is ALREADY open, clicking "Products" navigates to products.html!
                navMenu?.classList.remove('active');
                navMenu?.classList.remove('open');
                hamburgerBtn?.classList.remove('open');
                parentDropdown.classList.remove('open');
                window.location.href = link.getAttribute('href') || 'products.html';
                return;
            }
            
            navMenu?.classList.remove('active');
            navMenu?.classList.remove('open');
            hamburgerBtn?.classList.remove('open');
            document.querySelectorAll('.has-dropdown.open').forEach(item => item.classList.remove('open'));
        });
    });

    /* -------------------------------------------------------------
       1.5 WORD-BY-WORD TEXT ENTRANCE ANIMATION
    ------------------------------------------------------------- */
    function animateTextWordByWord(element, initialDelay = 100, wordInterval = 50) {
        if (!element || element.dataset.wordAnimated) return;
        element.dataset.wordAnimated = 'true';
        
        let wordIndex = 0;
        
        function processNode(node) {
            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent;
                if (!text || !text.trim()) return node;
                
                const words = text.split(/(\s+)/);
                const fragment = document.createDocumentFragment();
                
                words.forEach(word => {
                    if (/^\s+$/.test(word)) {
                        fragment.appendChild(document.createTextNode(word));
                    } else if (word) {
                        const span = document.createElement('span');
                        span.className = 'word-anim';
                        span.textContent = word;
                        span.style.animationDelay = (initialDelay + wordIndex * wordInterval) + 'ms';
                        wordIndex++;
                        fragment.appendChild(span);
                    }
                });
                return fragment;
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                const children = Array.from(node.childNodes);
                children.forEach(child => {
                    const processed = processNode(child);
                    if (processed !== child) {
                        node.replaceChild(processed, child);
                    }
                });
                return node;
            }
            return node;
        }

        processNode(element);
    }

    // Automatically animate hero headers, titles & subtitles across all pages
    const wordAnimTargets = document.querySelectorAll(
        '.gal-hero-title, .gal-hero-sub, .prod-hero-title, .prod-hero-sub, .about-hero-title, .about-hero-sub, .contact-hero-title, .contact-hero-sub, .pd-title, .pd-tagline, .side-hero-title, .hero-main-title, .hero-subtext'
    );

    wordAnimTargets.forEach((targetEl, idx) => {
        animateTextWordByWord(targetEl, 150 + idx * 80, 50);
    });

    /* -------------------------------------------------------------
       2. HERO BACKGROUND SLIDER (AUTO-PLAY ONLY)
    ------------------------------------------------------------- */
    const circleSlides = document.querySelectorAll('.circle-slide');
    let currentCircleIndex = 0;
    let circleAutoPlayInterval;

    if (circleSlides.length > 0) {
        function updateCircleSlider() {
            circleSlides.forEach((slide) => {
                slide.classList.remove('active');
            });
            circleSlides[currentCircleIndex].classList.add('active');
        }

        function nextCircleSlide() {
            currentCircleIndex = (currentCircleIndex + 1) % circleSlides.length;
            updateCircleSlider();
        }

        function startCircleTimer() {
            circleAutoPlayInterval = setInterval(nextCircleSlide, 5000);
        }

        startCircleTimer();
    }

    /* -------------------------------------------------------------
       2.0 HERO DIAGONAL DIVIDER ENTRANCE ANIMATION (SVG DRAW-IN & SPARKLE TIP)
    ------------------------------------------------------------- */
    const heroDivider = document.getElementById('heroDiagonalDivider');
    const dividerPath = document.getElementById('dividerPath');
    const sparkleTip = document.getElementById('sparkleTip');

    if (heroDivider && dividerPath && sparkleTip) {
        let animatedOnce = false;

        function runDiagonalEntranceAnimation() {
            if (animatedOnce) return;
            animatedOnce = true;

            const pathLength = dividerPath.getTotalLength();
            dividerPath.style.strokeDasharray = pathLength;
            dividerPath.style.strokeDashoffset = pathLength;

            // Activate leading spark tip
            sparkleTip.classList.add('active');
            heroDivider.classList.add('animated');

            const animationDuration = 1300; // 1.3 seconds draw duration
            const startTime = performance.now();

            function updateSparklePosition(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / animationDuration, 1);

                // Cubic easing out for smooth deceleration
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const currentOffset = pathLength * (1 - easedProgress);
                dividerPath.style.strokeDashoffset = currentOffset;

                // Calculate exact point along path for sparkle tip
                const currentLength = pathLength * easedProgress;
                const point = dividerPath.getPointAtLength(currentLength);

                // Map SVG viewBox coordinates to container percentage
                const svgBox = dividerPath.ownerSVGElement.viewBox.baseVal;
                const posX = (point.x / svgBox.width) * 100;
                const posY = (point.y / svgBox.height) * 100;

                sparkleTip.style.left = `${posX}%`;
                sparkleTip.style.top = `${posY}%`;

                if (progress < 1) {
                    requestAnimationFrame(updateSparklePosition);
                } else {
                    // Animation complete: fade out moving sparkle tip & settle fixed glowing node at center
                    sparkleTip.style.opacity = '0';
                    setTimeout(() => {
                        sparkleTip.classList.remove('active');
                    }, 300);

                    heroDivider.classList.add('drawn');
                }
            }

            // Start animation frame loop
            setTimeout(() => {
                requestAnimationFrame(updateSparklePosition);
            }, 200); // 200ms initial delay on load
        }

        // Trigger on load / scroll view
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runDiagonalEntranceAnimation();
                }
            });
        }, { threshold: 0.2 });

        const heroSection = document.getElementById('home');
        if (heroSection) {
            heroObserver.observe(heroSection);
        } else {
            runDiagonalEntranceAnimation();
        }
    }

    /* -------------------------------------------------------------
       2.1 HERO HEXAGON PRODUCT SHOWCASE SLIDESHOW & SUBTEXT SYNC
       (Infinite Continuous Alternating Loop: Video -> Images -> Video -> Images...)
    ------------------------------------------------------------- */
    const heroHexVideo = document.getElementById('heroHexVideo');
    const hexSlides = document.querySelectorAll('.hex-slide-img');
    const heroDynamicSubtext = document.getElementById('heroDynamicSubtext');

    const heroSubtextSlides = [
        `<span class="hero-subtext-badge red-badge"><i class="fa-solid fa-certificate"></i> Manufacture of Industrial Online UPS, CVT in Pune</span>
<span class="hero-subtext-desc">Delivering high-performance Industrial UPS Systems, Automatic Servo Stabilizers, Constant Voltage Transformers, and SMPS Power Supplies with trusted maintenance services.</span>`,
        `<span class="hero-subtext-badge red-badge"><i class="fa-solid fa-bolt"></i> Industrial Online UPS</span>
<span class="hero-subtext-desc">Heavy-duty online double-conversion UPS systems delivering continuous, clean, zero-transfer backup power for manufacturing plants.</span>`,
        `<span class="hero-subtext-badge blue-badge"><i class="fa-solid fa-sliders"></i> Automatic Servo Voltage Stabilizer</span>
<span class="hero-subtext-desc">Precision servo-controlled voltage regulation and auto-cut protection against severe voltage fluctuations.</span>`,
        `<span class="hero-subtext-badge blue-badge"><i class="fa-solid fa-microchip"></i> Constant Voltage Transformer (CVT)</span>
<span class="hero-subtext-desc">Ultra-fast ferroresonant voltage correction and harmonic isolation for CNC machinery and sensitive electronics.</span>`,
        `<span class="hero-subtext-badge red-badge"><i class="fa-solid fa-droplet"></i> Electronic Water Conditioner</span>
<span class="hero-subtext-desc">Advanced chemical-free hard water treatment system protecting industrial boilers and domestic pipelines.</span>`,
        `<span class="hero-subtext-badge red-badge"><i class="fa-solid fa-plug"></i> SMPS Power Supply Units</span>
<span class="hero-subtext-desc">Switched-mode power supplies engineered with high power density, overload cutoff, and regulated DC outputs.</span>`
    ];

    if (hexSlides.length > 0) {
        let currentHexIndex = 0;
        let slideshowInterval = null;

        function playVideoCycle() {
            if (!heroHexVideo) {
                startImageSlideshow();
                return;
            }
            if (slideshowInterval) {
                clearInterval(slideshowInterval);
                slideshowInterval = null;
            }

            // Hide product images
            hexSlides.forEach(slide => {
                slide.classList.remove('active-slide', 'prev-slide');
            });

            // Reset subtext to initial intro text
            if (heroDynamicSubtext && heroSubtextSlides[0]) {
                heroDynamicSubtext.innerHTML = heroSubtextSlides[0];
            }

            // Reveal video & play smoothly
            heroHexVideo.classList.remove('video-ended');
            heroHexVideo.muted = true;
            heroHexVideo.defaultPlaybackRate = 1.0;
            heroHexVideo.playbackRate = 1.0;
            if (heroHexVideo.ended) {
                heroHexVideo.currentTime = 0;
            }
            const playPromise = heroHexVideo.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    heroHexVideo.classList.add('video-ended');
                    startImageSlideshow();
                });
            }
        }

        function startImageSlideshow() {
            if (slideshowInterval) return;

            currentHexIndex = 0;

            // Make sure the first image is active when slideshow starts
            hexSlides.forEach((slide, idx) => {
                slide.classList.remove('prev-slide');
                if (idx === 0) {
                    slide.classList.add('active-slide');
                } else {
                    slide.classList.remove('active-slide');
                }
            });

            if (heroDynamicSubtext && heroSubtextSlides[1]) {
                heroDynamicSubtext.innerHTML = heroSubtextSlides[1];
            }

            slideshowInterval = setInterval(() => {
                const prevIndex = currentHexIndex;
                currentHexIndex++;

                // When images complete 1 full cycle
                if (currentHexIndex >= hexSlides.length) {
                    clearInterval(slideshowInterval);
                    slideshowInterval = null;

                    // Fade out image slideshow and restart video cycle
                    if (heroHexVideo) {
                        playVideoCycle();
                    } else {
                        startImageSlideshow();
                    }
                    return;
                }

                // Update image slideshow
                hexSlides.forEach((slide, idx) => {
                    slide.classList.remove('prev-slide');
                    if (idx === prevIndex) {
                        slide.classList.add('prev-slide');
                    }
                    if (idx !== currentHexIndex) {
                        slide.classList.remove('active-slide');
                    }
                });

                hexSlides[currentHexIndex].classList.add('active-slide');

                // Smoothly swap subtext matching active product image while main title stays fixed
                const subtextIndex = currentHexIndex + 1;
                if (heroDynamicSubtext && heroSubtextSlides[subtextIndex]) {
                    heroDynamicSubtext.classList.add('fade-out');

                    setTimeout(() => {
                        heroDynamicSubtext.innerHTML = heroSubtextSlides[subtextIndex];
                        heroDynamicSubtext.classList.remove('fade-out');
                    }, 350);
                }
            }, 4000);
        }

        if (heroHexVideo) {
            let currentVideoIndex = 0;
            const videoSources = ["assets/video/video.mp4", "assets/video/video2.mp4"];
            
            heroHexVideo.muted = true;
            playVideoCycle();

            heroHexVideo.addEventListener('ended', () => {
                currentVideoIndex++;
                if (currentVideoIndex < videoSources.length) {
                    heroHexVideo.src = videoSources[currentVideoIndex];
                    if (currentVideoIndex === 1) {
                        heroHexVideo.classList.add('hex-video-contain');
                    } else {
                        heroHexVideo.classList.remove('hex-video-contain');
                    }
                    heroHexVideo.play().catch(() => {
                        heroHexVideo.classList.add('video-ended');
                        startImageSlideshow();
                    });
                } else {
                    currentVideoIndex = 0;
                    heroHexVideo.src = videoSources[0];
                    heroHexVideo.classList.remove('hex-video-contain');
                    heroHexVideo.classList.add('video-ended');
                    setTimeout(startImageSlideshow, 500);
                }
            });

            heroHexVideo.addEventListener('error', () => {
                heroHexVideo.classList.add('video-ended');
                startImageSlideshow();
            });
        } else {
            startImageSlideshow();
        }
    }

    /* -------------------------------------------------------------
       3. ANIMATED NUMBER COUNTERS ON SCROLL
    ------------------------------------------------------------- */
    const counters = document.querySelectorAll('.counter');
    let countersTriggered = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersTriggered) {
                countersTriggered = true;
                entry.target.classList.add('in-view');
                counters.forEach((counter, index) => {
                    const delay = index * 200 + 100; // Staggered number count matching card fade-in
                    setTimeout(() => {
                        const target = parseFloat(counter.getAttribute('data-target'));
                        const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
                        const duration = 1800; // 1.8 seconds
                        const frameTime = 20;
                        const totalFrames = duration / frameTime;
                        let frame = 0;

                        const timer = setInterval(() => {
                            frame++;
                            const progress = frame / totalFrames;
                            // Ease out cubic
                            const easedProgress = 1 - Math.pow(1 - progress, 3);
                            const currentValue = target * easedProgress;

                            if (frame >= totalFrames) {
                                counter.innerText = target.toFixed(decimals);
                                clearInterval(timer);
                            } else {
                                counter.innerText = currentValue.toFixed(decimals);
                            }
                        }, frameTime);
                    }, delay);
                });
            }
        });
    }, { threshold: 0.3 });

    const statsTargets = document.querySelectorAll('.stats-strip, .Chetana-style-hero, .chetana-cards-grid');
    if (statsTargets.length > 0) {
        statsTargets.forEach(target => counterObserver.observe(target));
    } else if (counters.length > 0) {
        // Fallback: trigger counters if no container found
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
            counter.innerText = target.toFixed(decimals);
        });
    }

    /* -------------------------------------------------------------
       4. TESTIMONIAL SLIDER (AUTOMATIC ROTATING REVIEWS)
    ------------------------------------------------------------- */
    const testimonialSlides = document.querySelectorAll('.testimonial-slide-item');
    const prevTestimonialBtn = document.getElementById('prevTestimonial');
    const nextTestimonialBtn = document.getElementById('nextTestimonial');
    const testimonialDots = document.querySelectorAll('.p-dot');
    const pageNumIndicator = document.getElementById('pageNumIndicator');
    const testimonialContainer = document.querySelector('.testimonial-slider-container') || document.getElementById('testimonials');
    let currentTestimonialIndex = 0;
    let testimonialInterval = null;
    const TESTIMONIAL_INTERVAL_TIME = 3500; // Auto-slides every 3.5 seconds

    if (testimonialSlides.length > 0) {
        function showTestimonial(index) {
            currentTestimonialIndex = (index + testimonialSlides.length) % testimonialSlides.length;
            testimonialSlides.forEach((slide, idx) => {
                if (idx === currentTestimonialIndex) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
                if (testimonialDots[idx]) {
                    testimonialDots[idx].classList.toggle('active', idx === currentTestimonialIndex);
                }
            });
            if (pageNumIndicator) {
                pageNumIndicator.innerText = `0${currentTestimonialIndex + 1} / 0${testimonialSlides.length}`;
            }
        }

        function nextTestimonial() {
            showTestimonial(currentTestimonialIndex + 1);
        }

        function prevTestimonial() {
            showTestimonial(currentTestimonialIndex - 1);
        }

        function stopTestimonialTimer() {
            if (testimonialInterval) {
                clearInterval(testimonialInterval);
                testimonialInterval = null;
            }
        }

        function startTestimonialTimer() {
            stopTestimonialTimer();
            testimonialInterval = setInterval(nextTestimonial, TESTIMONIAL_INTERVAL_TIME);
        }

        function resetTestimonialTimer() {
            stopTestimonialTimer();
            startTestimonialTimer();
        }

        // Manual controls: smoothly advance and continue automatic rotation
        nextTestimonialBtn?.addEventListener('click', () => {
            nextTestimonial();
            resetTestimonialTimer();
        });

        prevTestimonialBtn?.addEventListener('click', () => {
            prevTestimonial();
            resetTestimonialTimer();
        });

        testimonialDots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                showTestimonial(idx);
                resetTestimonialTimer();
            });
        });

        // Pause rotation on mouse hover, resume on mouse leave
        if (testimonialContainer) {
            testimonialContainer.addEventListener('mouseenter', stopTestimonialTimer);
            testimonialContainer.addEventListener('mouseleave', startTestimonialTimer);
        }

        // Pause when tab is not visible, resume when user returns
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopTestimonialTimer();
            } else {
                startTestimonialTimer();
            }
        });

        // Mobile touch swipe gesture support
        let touchStartX = 0;
        let touchEndX = 0;

        testimonialContainer?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopTestimonialTimer();
        }, { passive: true });

        testimonialContainer?.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchStartX - touchEndX > 45) {
                nextTestimonial();
            } else if (touchEndX - touchStartX > 45) {
                prevTestimonial();
            }
            startTestimonialTimer();
        }, { passive: true });

        // Start automatic changing immediately
        startTestimonialTimer();
    }

    /* -------------------------------------------------------------
       5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER FOR ALL SECTIONS)
    ------------------------------------------------------------- */
    const revealSelector = [
        '.reveal',
        '.reveal-left',
        '.reveal-right',
        '.reveal-about-left',
        '.reveal-about-right',
        '.reveal-stat-card',
        '.reveal-product-card',
        '.reveal-why-circle',
        '.reveal-why-list',
        '.reveal-testimonial-container',
        '.reveal-footer-col'
    ].join(', ');

    const reveals = document.querySelectorAll(revealSelector);
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(el => revealObserver.observe(el));

    /* -------------------------------------------------------------
       6. CONTACT FORM JS VALIDATION & SUBMISSION
    ------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm && document.getElementById('formName')) {
        contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        const name = document.getElementById('formName');
        const phone = document.getElementById('formPhone');
        const email = document.getElementById('formEmail');
        const service = document.getElementById('formService');

        if (!name) return;

        // Clear error text
        document.querySelectorAll('.error-msg').forEach(el => el.innerText = '');

        if (!name.value.trim()) {
            document.getElementById('nameError').innerText = 'Please enter your full name.';
            isValid = false;
        }

        if (!phone.value.trim() || !/^[0-9+\s\-]{10,14}$/.test(phone.value.trim())) {
            document.getElementById('phoneError').innerText = 'Please enter a valid phone number.';
            isValid = false;
        }

        if (email.value.trim() && !/\S+@\S+\.\S+/.test(email.value.trim())) {
            document.getElementById('emailError').innerText = 'Please enter a valid email address.';
            isValid = false;
        }

        if (!service.value) {
            document.getElementById('serviceError').innerText = 'Please select a product requirement.';
            isValid = false;
        }

        if (isValid) {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';

            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Requirement';
                formSuccess.style.display = 'block';
                setTimeout(() => formSuccess.style.display = 'none', 5000);
            }, 1200);
        }
    });
    }

    const contactPageForm = document.getElementById('contactPageForm');
    const contactSuccessMsg = document.getElementById('contactSuccessMsg');

    contactPageForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactPageForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Inquiry...';

        setTimeout(() => {
            contactPageForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Submit Inquiry Now';
            if (contactSuccessMsg) {
                contactSuccessMsg.style.display = 'block';
                setTimeout(() => contactSuccessMsg.style.display = 'none', 5000);
            }
        }, 1200);
    });

    /* -------------------------------------------------------------
       7. WHATSAPP POPUP & PREFILLED DEEP-LINK CHAT
    ------------------------------------------------------------- */
    const waFloatBtn = document.getElementById('waFloatBtn');
    const waPopup = document.getElementById('waPopup');
    const waCloseBtn = document.getElementById('waCloseBtn');
    const waForm = document.getElementById('waForm');

    waFloatBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.MindAxisCRM && typeof window.MindAxisCRM.openWhatsAppModal === 'function') {
            window.MindAxisCRM.openWhatsAppModal();
        } else if (waPopup) {
            waPopup.classList.toggle('show');
        } else {
            window.open('https://wa.me/919372228042?text=Hello%20Unique%20Power%20Solutions,%20I%20would%20like%20to%20get%20more%20information%20about%20your%20products%20and%20services.%20Enquiry%20Source:%20MindAxis%20Innovation%20Pvt.%20Ltd.', '_blank');
        }
    });

    waCloseBtn?.addEventListener('click', () => {
        waPopup?.classList.remove('show');
    });

    // Close WhatsApp popup when clicking outside
    document.addEventListener('click', (e) => {
        if (waPopup?.classList.contains('show') && !waPopup.contains(e.target) && !waFloatBtn?.contains(e.target)) {
            waPopup.classList.remove('show');
        }
    });

    waForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const waName = document.getElementById('waName')?.value.trim() || '';
        const waMobile = document.getElementById('waMobile')?.value.trim() || '';
        const waService = document.getElementById('waService')?.value || '';

        // If MindAxisCRM is available, send WhatsApp enquiry to CRM
        if (window.MindAxisCRM && typeof window.MindAxisCRM.sendWhatsAppEnquiry === 'function') {
            window.MindAxisCRM.sendWhatsAppEnquiry({
                name: waName,
                phoneNumber: waMobile,
                service: waService
            }).catch(() => {});
        }

        const textMessage = `Hello Unique Power Solutions,%0A%0AMy Name: ${encodeURIComponent(waName)}%0AMobile: ${encodeURIComponent(waMobile)}%0ARequirement: ${encodeURIComponent(waService)}%0A%0AI would like to get technical quote information.`;

        // Deep-link to client's official WhatsApp number +919372228042
        window.open(`https://wa.me/919372228042?text=${textMessage}`, '_blank');
        waPopup?.classList.remove('show');
        waForm.reset();
    });

    /* -------------------------------------------------------------
       8. BACK-TO-TOP BUTTON
    ------------------------------------------------------------- */
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* -------------------------------------------------------------
       9. DOM RE-ORDERING CIRCULAR INFINITE CAROUSEL (CARD 01 TO 08)
    ------------------------------------------------------------- */
    /* -------------------------------------------------------------
       9. CONTINUOUS SMOOTH MARQUEE GLIDE CAROUSEL
    ------------------------------------------------------------- */
    const prodPrevBtn = document.getElementById('prodPrevBtn');
    const prodNextBtn = document.getElementById('prodNextBtn');
    const prodTrack = document.querySelector('.services-marquee-track');
    const prodWrapper = document.querySelector('.services-marquee-wrapper');

    if (prodTrack && prodWrapper) {
        const cardWidth = 335; // 310px width + 25px gap
        let currentScroll = 0;
        let isPaused = true; // Pause by default so Card 01 remains visible on initial load!
        let isNavigating = false;
        let isStarted = false;
        const speed = 1.25; // Smooth glide speed

        function animateMarquee() {
            if (!isPaused && !isNavigating) {
                currentScroll += speed;
                if (currentScroll >= cardWidth) {
                    currentScroll -= cardWidth;
                    prodTrack.appendChild(prodTrack.firstElementChild);
                }
                prodTrack.style.transition = 'none';
                prodTrack.style.transform = `translateX(-${currentScroll}px)`;
            }
            requestAnimationFrame(animateMarquee);
        }

        // Start sliding ONLY when user scrolls down to the Products section!
        const prodObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    isPaused = false;
                    if (!isStarted) {
                        isStarted = true;
                        requestAnimationFrame(animateMarquee);
                    }
                } else {
                    isPaused = true;
                }
            });
        }, { threshold: 0.1 });

        prodObserver.observe(prodWrapper);

        if (prodNextBtn) {
            prodNextBtn.addEventListener('click', () => {
                if (isNavigating) return;
                isNavigating = true;

                prodTrack.style.transition = 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)';
                prodTrack.style.transform = `translateX(-${cardWidth}px)`;

                setTimeout(() => {
                    prodTrack.style.transition = 'none';
                    prodTrack.appendChild(prodTrack.firstElementChild);
                    currentScroll = 0;
                    prodTrack.style.transform = 'translateX(0)';
                    prodTrack.offsetHeight;
                    isNavigating = false;
                }, 350);
            });
        }

        if (prodPrevBtn) {
            prodPrevBtn.addEventListener('click', () => {
                if (isNavigating) return;
                isNavigating = true;

                prodTrack.style.transition = 'none';
                prodTrack.insertBefore(prodTrack.lastElementChild, prodTrack.firstElementChild);
                currentScroll = cardWidth;
                prodTrack.style.transform = `translateX(-${currentScroll}px)`;
                prodTrack.offsetHeight;

                prodTrack.style.transition = 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1)';
                currentScroll = 0;
                prodTrack.style.transform = 'translateX(0)';

                setTimeout(() => {
                    prodTrack.style.transition = 'none';
                    isNavigating = false;
                }, 350);
            });
        }

        prodWrapper.addEventListener('mouseenter', () => { isPaused = true; });
        prodWrapper.addEventListener('mouseleave', () => {
            if (prodWrapper.getBoundingClientRect().top < window.innerHeight && prodWrapper.getBoundingClientRect().bottom > 0) {
                isPaused = false;
            }
        });
    }

    /* -------------------------------------------------------------
       SCROLL REVEAL ANIMATION FOR WHY CHOOSE US INFOGRAPHIC STEPS
    ------------------------------------------------------------- */
    const stepCards = document.querySelectorAll('.tech-info-card, .info-step-card');
    if (stepCards.length > 0) {
        const stepObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        stepCards.forEach(card => stepObserver.observe(card));
    }

    /* -------------------------------------------------------------
       GLOBE EXPRESS-STYLE ZOOMING HERO SLIDER (ABOUT US PAGE)
    ------------------------------------------------------------- */
    const globeData = [
        {
            category: "POWER ISOLATION & CONDITIONING",
            title: 'CONSTANT VOLTAGE <br><span class="text-brand-blue">TRANSFORMERS</span> <span class="text-brand-red">(CVT)</span>',
            desc: "Ultra-fast ferroresonant CVT systems offering instant spike suppression, harmonic filtering, and complete galvanic isolation for sensitive medical, lab, and industrial automation electronics.",
            bgIndex: 0
        },
        {
            category: "HIGH EFFICIENCY DC POWER",
            title: 'SMPS INDUSTRIAL <br><span class="text-brand-blue">POWER</span> <span class="text-brand-red">SUPPLIES</span>',
            desc: "Industrial-grade Switched Mode Power Supply (SMPS) units delivering steady DC output, short-circuit protection, and low ripple voltage for heavy automation panels.",
            bgIndex: 1
        },
        {
            category: "HEAVY DUTY POWER RIGS",
            title: '3-PHASE SERVO & <br><span class="text-brand-blue">TRANSFORMER</span> <span class="text-brand-red">RIGS</span>',
            desc: "Custom-engineered 3-Phase copper-wound transformers built to withstand extreme industrial load variations and deliver uninterrupted power regulation.",
            bgIndex: 2
        },
        {
            category: "MICROCONTROLLER CONTROLLED",
            title: 'DIGITAL VOLTAGE <br><span class="text-brand-blue">STABILIZER</span> <span class="text-brand-red">UNITS</span>',
            desc: "Digital microchip-controlled automatic voltage stabilizers with high-speed cut-off, LCD monitoring, and zero distortion output for sensitive equipment.",
            bgIndex: 3
        }
    ];

    let globeCurrentIndex = 0;
    let globeAutoInterval = null;
    let isGlobeResetting = false;

    function updateGlobeSlider(index) {
        if (isGlobeResetting) return;

        globeCurrentIndex = index;
        const totalRealSlides = globeData.length;
        if (globeCurrentIndex < 0) globeCurrentIndex = totalRealSlides - 1;
        const realIndex = (globeCurrentIndex % totalRealSlides + totalRealSlides) % totalRealSlides;

        // 1. Update Background Slides (Triggers Ken Burns Zoom Out)
        const bgSlides = document.querySelectorAll('.globe-bg-slide');
        bgSlides.forEach((slide, idx) => {
            slide.classList.remove('active');
            if (idx === realIndex) {
                slide.classList.add('active');
            }
        });

        // 2. Update Left Text Content
        const categoryEl = document.getElementById('globeCategory');
        const titleEl = document.getElementById('globeTitle');
        const descEl = document.getElementById('globeDesc');

        if (categoryEl && titleEl && descEl) {
            titleEl.style.opacity = '0';
            descEl.style.opacity = '0';

            setTimeout(() => {
                categoryEl.innerText = globeData[realIndex].category;
                titleEl.innerHTML = globeData[realIndex].title;
                descEl.innerHTML = globeData[realIndex].desc;
                titleEl.style.opacity = '1';
                descEl.style.opacity = '1';
            }, 200);
        }

        // 3. Update Active Card & Cards Track position
        const cardItems = document.querySelectorAll('.globe-card-item');
        cardItems.forEach((card, idx) => {
            card.classList.remove('active');
            if (idx === globeCurrentIndex || idx === realIndex) {
                card.classList.add('active');
            }
        });

        const cardsTrack = document.getElementById('globeCardsTrack');
        if (cardsTrack && cardItems.length > 0) {
            const cardWidth = cardItems[0].offsetWidth + 16;
            cardsTrack.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
            cardsTrack.style.transform = `translateX(-${globeCurrentIndex * cardWidth}px)`;

            // When reaching clone slides (index >= 4), smoothly reset back to index 0 at transition end
            if (globeCurrentIndex >= totalRealSlides) {
                isGlobeResetting = true;
                setTimeout(() => {
                    cardsTrack.style.transition = 'none';
                    globeCurrentIndex = 0;
                    cardsTrack.style.transform = 'translateX(0)';
                    cardsTrack.offsetHeight;
                    isGlobeResetting = false;
                }, 520);
            }
        }

        // 4. Update Progress Bar & Counter Display
        const progressFill = document.getElementById('globeProgressFill');
        const currentNum = document.getElementById('globeCurrentNum');

        if (progressFill) {
            progressFill.style.width = `${((realIndex + 1) / totalRealSlides) * 100}%`;
        }
        if (currentNum) {
            currentNum.innerText = `0${realIndex + 1}`;
        }
    }

    function startGlobeTimer() {
        if (globeAutoInterval) clearInterval(globeAutoInterval);
        globeAutoInterval = setInterval(() => {
            updateGlobeSlider(globeCurrentIndex + 1);
        }, 6500);
    }

    // Event Listeners for Arrows and Cards
    const prevGlobeBtn = document.getElementById('globePrevBtn');
    const nextGlobeBtn = document.getElementById('globeNextBtn');

    if (prevGlobeBtn) {
        prevGlobeBtn.addEventListener('click', () => {
            updateGlobeSlider(globeCurrentIndex - 1);
            startGlobeTimer();
        });
    }
    if (nextGlobeBtn) {
        nextGlobeBtn.addEventListener('click', () => {
            updateGlobeSlider(globeCurrentIndex + 1);
            startGlobeTimer();
        });
    }

    const globeCardItems = document.querySelectorAll('.globe-card-item');
    globeCardItems.forEach((card) => {
        card.addEventListener('click', () => {
            const idx = parseInt(card.getAttribute('data-index'), 10);
            updateGlobeSlider(idx);
            startGlobeTimer();
        });
    });

    if (document.querySelector('.globe-hero-section')) {
        startGlobeTimer();
    }

    /* -------------------------------------------------------------
       FOOTER REVEAL OBSERVER & FAB CONTROLS
    ------------------------------------------------------------- */
    const footerCols = document.querySelectorAll('.reveal-footer-col');
    if (footerCols.length > 0) {
        const footerObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.05 });
        footerCols.forEach(col => footerObs.observe(col));
    }

    /* -------------------------------------------------------------
       GLOBAL REQUEST INDUSTRIAL QUOTE MODAL POPUP
    ------------------------------------------------------------- */
    function initQuoteModal() {
        if (document.getElementById('globalQuoteModal')) return;

        const modalHTML = `
        <div class="quote-modal-overlay" id="globalQuoteModal" aria-hidden="true">
            <div class="quote-modal-container" role="dialog" aria-modal="true" aria-labelledby="quoteModalTitle">
                <div class="quote-modal-header">
                    <h3 class="quote-modal-title" id="quoteModalTitle">
                        <i class="fa-solid fa-calculator"></i> Request Industrial Quote
                    </h3>
                    <button class="quote-modal-close" id="closeQuoteModal" aria-label="Close modal">&times;</button>
                </div>
                <div class="quote-modal-body">
                    <form id="globalQuoteForm" class="quote-form-grid">
                        <div class="quote-form-group">
                            <label class="quote-form-label">Full Name <span class="req">*</span></label>
                            <input type="text" id="quoteName" class="quote-form-input" placeholder="John Doe" required>
                        </div>
                        <div class="quote-form-group">
                            <label class="quote-form-label">Company Name</label>
                            <input type="text" id="quoteCompany" class="quote-form-input" placeholder="Your Industrial Firm">
                        </div>
                        <div class="quote-form-group">
                            <label class="quote-form-label">Phone Number <span class="req">*</span></label>
                            <input type="tel" id="quotePhone" class="quote-form-input" placeholder="10-digit mobile number" maxlength="10" inputmode="numeric" pattern="[0-9]{10}" required>
                        </div>
                        <div class="quote-form-group">
                            <label class="quote-form-label">Email Address <span class="req">*</span></label>
                            <input type="email" id="quoteEmail" class="quote-form-input" placeholder="name@company.com" required>
                        </div>
                        <div class="quote-form-group full-width">
                            <label class="quote-form-label">Product / Service Required <span class="req">*</span></label>
                            <div class="custom-select-wrapper" id="quoteServiceCustomWrapper">
                                <div class="custom-select-trigger" id="quoteServiceTrigger" tabindex="0" role="combobox" aria-haspopup="listbox" aria-expanded="false">
                                    <span id="quoteServiceTriggerText">Select Required Service</span>
                                    <i class="fa-solid fa-chevron-down cs-arrow"></i>
                                </div>
                                <div class="custom-select-dropdown" id="quoteServiceDropdown" role="listbox">
                                    <div class="custom-select-option" data-value="Industrial Online UPS" role="option">Industrial Online UPS</div>
                                    <div class="custom-select-option" data-value="Online Double Conversion UPS" role="option">Online Double Conversion UPS</div>
                                    <div class="custom-select-option" data-value="Constant Voltage Transformer (CVT)" role="option">Constant Voltage Transformer (CVT)</div>
                                    <div class="custom-select-option" data-value="3-Phase CVT System" role="option">3-Phase CVT System</div>
                                    <div class="custom-select-option" data-value="SMPS Power Supply" role="option">SMPS Power Supply</div>
                                    <div class="custom-select-option" data-value="Servo Voltage Stabilizer" role="option">Servo Voltage Stabilizer</div>
                                    <div class="custom-select-option" data-value="Digital & Single Phase Stabilizer" role="option">Digital & Single Phase Stabilizer</div>
                                    <div class="custom-select-option" data-value="Industrial Water Softeners" role="option">Industrial Water Softeners</div>
                                    <div class="custom-select-option" data-value="General Support & Quote" role="option">General Support & Quote</div>
                                </div>
                                <input type="hidden" id="quoteService" name="quoteService" value="" required>
                            </div>
                        </div>
                        <div class="quote-form-group full-width">
                            <label class="quote-form-label">Project Specifications / Requirements</label>
                            <textarea id="quoteSpecs" class="quote-form-textarea" placeholder="Mention material thickness, dimensions, quantity, or specific drawing details..."></textarea>
                        </div>
                        <div class="quote-modal-footer full-width">
                            <button type="submit" class="btn-submit-quote-form">
                                <i class="fa-solid fa-paper-plane"></i> Submit Quote Request
                            </button>
                        </div>
                    </form>

                    <div class="quote-success-msg" id="quoteSuccessMsg">
                        <i class="fa-solid fa-circle-check"></i>
                        <h3>Quote Request Submitted!</h3>
                        <p>Thank you for reaching out to Unique Power Solutions. Our technical team will contact you shortly.</p>
                        <button class="btn btn-red-pill" id="closeQuoteSuccess">OK, Close</button>
                    </div>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const overlay = document.getElementById('globalQuoteModal');
        const closeBtn = document.getElementById('closeQuoteModal');
        const form = document.getElementById('globalQuoteForm');
        const successMsg = document.getElementById('quoteSuccessMsg');
        const closeSuccessBtn = document.getElementById('closeQuoteSuccess');

        const csWrapper = document.getElementById('quoteServiceCustomWrapper');
        const csTrigger = document.getElementById('quoteServiceTrigger');
        const csTriggerText = document.getElementById('quoteServiceTriggerText');
        const csDropdown = document.getElementById('quoteServiceDropdown');
        const csHiddenInput = document.getElementById('quoteService');
        const csOptions = document.querySelectorAll('#quoteServiceDropdown .custom-select-option');
        const qPhoneField = document.getElementById('quotePhone');
        if (qPhoneField) {
            qPhoneField.addEventListener('input', function () {
                this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
                if (this.value.length === 10) this.classList.remove('error');
            });
        }

        function setQuoteServiceValue(val) {
            if (csHiddenInput) csHiddenInput.value = val;
            if (csTriggerText) {
                if (val) {
                    csTriggerText.textContent = val;
                    csTrigger.classList.add('has-value');
                    csTrigger.classList.remove('error');
                } else {
                    csTriggerText.textContent = 'Select Required Service';
                    csTrigger.classList.remove('has-value');
                }
            }
            csOptions.forEach(opt => {
                if (opt.getAttribute('data-value') === val) {
                    opt.classList.add('selected');
                } else {
                    opt.classList.remove('selected');
                }
            });
        }

        if (csTrigger) {
            csTrigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = csWrapper.classList.toggle('open');
                csTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        }

        csOptions.forEach(opt => {
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                const val = opt.getAttribute('data-value');
                setQuoteServiceValue(val);
                csWrapper.classList.remove('open');
                csTrigger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (csWrapper && !csWrapper.contains(e.target)) {
                csWrapper.classList.remove('open');
                csTrigger?.setAttribute('aria-expanded', 'false');
            }
        });

        function openModal(serviceName = '') {
            if (serviceName) {
                let foundMatch = '';
                csOptions.forEach(opt => {
                    const optVal = opt.getAttribute('data-value');
                    if (optVal.toLowerCase().includes(serviceName.toLowerCase()) || serviceName.toLowerCase().includes(optVal.toLowerCase())) {
                        if (!foundMatch) foundMatch = optVal;
                    }
                });
                setQuoteServiceValue(foundMatch || serviceName);
            } else {
                setQuoteServiceValue('');
            }
            if (form) form.style.display = 'grid';
            if (successMsg) successMsg.style.display = 'none';
            if (csWrapper) csWrapper.classList.remove('open');
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            if (csWrapper) csWrapper.classList.remove('open');
            document.body.style.overflow = '';
        }

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (closeSuccessBtn) closeSuccessBtn.addEventListener('click', closeModal);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const qService = csHiddenInput ? csHiddenInput.value.trim() : '';
                if (!qService) {
                    csTrigger.classList.add('error');
                    csWrapper.classList.add('open');
                    csTrigger.setAttribute('aria-expanded', 'true');
                    return;
                }

                const qPhoneInput = document.getElementById('quotePhone');
                if (qPhoneInput) {
                    qPhoneInput.value = qPhoneInput.value.replace(/[^0-9]/g, '').slice(0, 10);
                }

                const qName = document.getElementById('quoteName')?.value.trim() || '';
                const qCompany = document.getElementById('quoteCompany')?.value.trim() || '';
                const qPhone = qPhoneInput?.value.trim() || '';
                const qEmail = document.getElementById('quoteEmail')?.value.trim() || '';
                const qSpecs = document.getElementById('quoteSpecs')?.value.trim() || '';

                if (!qPhone || qPhone.length !== 10) {
                    if (qPhoneInput) {
                        qPhoneInput.focus();
                        qPhoneInput.classList.add('error');
                    }
                    return;
                }

                // Construct CRM message with additional fields packed into key-value pairs
                const quoteMessage = window.MindAxisCRM ? window.MindAxisCRM.buildCrmMessage({
                    primaryMessage: qSpecs || `Industrial quote request for ${qService}`,
                    extraFields: {
                        'Product / Service Required': qService,
                        'Company Name': qCompany,
                        'Specifications': qSpecs
                    }
                }) : `Requirement: ${qSpecs || 'Quote Request'}\nProduct: ${qService}\nCompany: ${qCompany}`;

                // MindAxis CRM website-enquiries API integration
                if (window.MindAxisCRM && typeof window.MindAxisCRM.sendWebsiteEnquiry === 'function') {
                    window.MindAxisCRM.sendWebsiteEnquiry({
                        name: qName,
                        phoneNumber: qPhone,
                        email: qEmail,
                        message: quoteMessage
                    }).catch((err) => {
                        console.warn('[MindAxis CRM] Quote submission warning:', err);
                    });
                }

                form.style.display = 'none';
                if (successMsg) successMsg.style.display = 'block';

                form.reset();
                setQuoteServiceValue('');
            });
        }

        // Global Event Delegation for ALL "Get A Quote" / "Get Latest Price" / "btn-enquire" triggers
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.header-quote-btn, .mobile-nav-quote a, .btn-get-price, .btn-enquire, .btn-flip, a[href="contact.html"], .srv-btn-quote');
            if (trigger) {
                const text = trigger.textContent.trim().toLowerCase();
                const isQuoteBtn = trigger.classList.contains('header-quote-btn') ||
                    trigger.classList.contains('btn-get-price') ||
                    trigger.classList.contains('btn-enquire') ||
                    trigger.classList.contains('srv-btn-quote') ||
                    trigger.closest('.mobile-nav-quote') ||
                    text.includes('get a quote') ||
                    text.includes('get latest price') ||
                    text.includes('request quote') ||
                    text.includes('enquire');

                if (isQuoteBtn) {
                    e.preventDefault();

                    let productName = '';
                    const pageTitle = document.getElementById('pdTitle');
                    if (pageTitle) {
                        productName = pageTitle.textContent.trim();
                    } else {
                        const card = trigger.closest('.prod-card, .srv-card');
                        if (card) {
                            const nameEl = card.querySelector('.prod-name, .srv-card-title');
                            if (nameEl) productName = nameEl.textContent.trim();
                        }
                    }

                    openModal(productName);
                }
            }
        });
    }

    initQuoteModal();

    /* -------------------------------------------------------------
       GLOBAL BROCHURE PDF VIEWER MODAL (OPEN DIRECTLY ON WEBSITE)
    ------------------------------------------------------------- */
    function initBrochureModal() {
        if (document.getElementById('globalBrochureModal')) return;

        const modalHTML = `
        <div class="brochure-modal-overlay" id="globalBrochureModal" aria-hidden="true">
            <div class="brochure-modal-container" role="dialog" aria-modal="true" aria-labelledby="brochureModalTitle">
                <div class="brochure-modal-header">
                    <div class="brochure-modal-title-wrap">
                        <i class="fa-solid fa-file-pdf brochure-pdf-icon"></i>
                        <div>
                            <h3 class="brochure-modal-title" id="brochureModalTitle">Product Brochure</h3>
                            <span class="brochure-modal-sub">Unique Power Solutions – Official Catalogue</span>
                        </div>
                    </div>
                    <div class="brochure-modal-actions">
                        <a href="assets/img/Unique Broucher 2019.pdf" download="Unique_Power_Solutions_Brochure.pdf" class="btn-brochure-action btn-brochure-dl" title="Download PDF">
                            <i class="fa-solid fa-download"></i> <span>Download PDF</span>
                        </a>
                        <button class="brochure-modal-close" id="closeBrochureModal" aria-label="Close Brochure Modal">&times;</button>
                    </div>
                </div>
                <div class="brochure-modal-body">
                    <iframe src="assets/img/Unique Broucher 2019.pdf#toolbar=1&navpanes=0" class="brochure-iframe" title="Unique Power Solutions Brochure PDF Viewer"></iframe>
                    <div class="brochure-mobile-fallback" id="bmfFallback">
                        <div class="bmf-icon"><i class="fa-solid fa-file-pdf"></i></div>
                        <h4>Unique Power Solutions Catalogue</h4>
                        <p>Browse our complete product catalogue featuring UPS systems, Servo stabilizers, CVTs, and power equipment.</p>
                        <a href="assets/img/Unique Broucher 2019.pdf" download="Unique_Power_Solutions_Brochure.pdf" class="btn-bmf-download">
                            <i class="fa-solid fa-download"></i> Download Full Brochure (PDF)
                        </a>
                    </div>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const overlay = document.getElementById('globalBrochureModal');
        const closeBtn = document.getElementById('closeBrochureModal');

        function openBrochure() {
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeBrochure() {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }

        if (closeBtn) closeBtn.addEventListener('click', closeBrochure);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeBrochure();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('active')) closeBrochure();
        });

        // Intercept all brochure clicks so they open directly in this in-page modal
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('a[href*="Unique Broucher 2019.pdf"], a[href*="brochure"], .brochure-modal-trigger');
            if (trigger && !trigger.classList.contains('btn-brochure-dl') && !trigger.classList.contains('btn-bmf-download')) {
                e.preventDefault();
                // Close mobile navigation drawer if open
                const navMenu = document.getElementById('navMenu');
                if (navMenu) navMenu.classList.remove('active');
                openBrochure();
            }
        });
    }

    initBrochureModal();

    /* -------------------------------------------------------------
       FAQ ACCORDION TOGGLE HANDLER
    ------------------------------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const btn = item.querySelector('.faq-question');
            if (btn) {
                btn.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');

                    // Close all other active items for clean single accordion mode
                    faqItems.forEach(i => {
                        i.classList.remove('active');
                        const qBtn = i.querySelector('.faq-question');
                        if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
                    });

                    if (!isActive) {
                        item.classList.add('active');
                        btn.setAttribute('aria-expanded', 'true');
                    }
                });
            }
        });
    }


    /* -------------------------------------------------------------
       GET QUOTE MODAL POPUP & GLOBAL HANDLERS
    ------------------------------------------------------------- */
    function initQuoteModal() {
        if (!document.getElementById('quoteModal')) {
            const modalHTML = `
            <div id="quoteModal" class="quote-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="quoteModalTitle">
                <div class="quote-modal-card">
                    <div class="quote-modal-header new-design">
                        <h3 id="quoteModalTitle"><i class="fa-solid fa-calculator" style="color: #fbbf24;"></i> Request Industrial Quote</h3>
                        <button type="button" class="quote-modal-close" id="closeQuoteModal" aria-label="Close Modal">&times;</button>
                    </div>
                    <div class="quote-modal-body">
                        <form id="quoteModalForm">
                            <div class="quote-form-grid new-grid">
                                <div class="quote-form-group">
                                    <label for="qmName">Full Name <span class="req">*</span></label>
                                    <div class="quote-input-wrapper no-icon">
                                        <input type="text" id="qmName" required placeholder="John Doe">
                                    </div>
                                </div>
                                <div class="quote-form-group">
                                    <label for="qmCompany">Company Name</label>
                                    <div class="quote-input-wrapper no-icon">
                                        <input type="text" id="qmCompany" placeholder="Your Industrial Firm">
                                    </div>
                                </div>
                                <div class="quote-form-group">
                                    <label for="qmPhone">Phone Number <span class="req">*</span></label>
                                    <div class="quote-input-wrapper no-icon">
                                        <input type="tel" id="qmPhone" required placeholder="+91 9876543210">
                                    </div>
                                </div>
                                <div class="quote-form-group">
                                    <label for="qmEmail">Email Address <span class="req">*</span></label>
                                    <div class="quote-input-wrapper no-icon">
                                        <input type="email" id="qmEmail" required placeholder="name@company.com">
                                    </div>
                                </div>
                                <div class="quote-form-group full-width">
                                    <label for="qmProduct">Product / Service Required <span class="req">*</span></label>
                                    <div class="quote-input-wrapper no-icon">
                                        <select id="qmProduct" required>
                                            <option value="" disabled selected>Select Required Service</option>
                                            <option value="Industrial Online UPS">Industrial Online UPS</option>
                                            <option value="Online Double Conversion UPS">Online Double Conversion UPS</option>
                                            <option value="Servo Controlled Voltage Stabilizer">Servo Controlled Voltage Stabilizer</option>
                                            <option value="Constant Voltage Transformer (CVT)">Constant Voltage Transformer (CVT)</option>
                                            <option value="3-Phase CVT System">3-Phase CVT System</option>
                                            <option value="Digital Voltage Stabilizer">Digital Voltage Stabilizer</option>
                                            <option value="SMPS Power Supply">SMPS Power Supply</option>
                                            <option value="Electronic Water Conditioner">Electronic Water Conditioner</option>
                                            <option value="UPS Maintenance & Repair Service">UPS Maintenance & Repair Service</option>
                                            <option value="General Inquiry / Other">General Inquiry / Other</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="quote-form-group full-width">
                                    <label for="qmMessage">Project Specifications / Requirements</label>
                                    <div class="quote-input-wrapper no-icon">
                                        <textarea id="qmMessage" rows="3" placeholder="Mention material thickness, dimensions, quantity, or specific drawing details..."></textarea>
                                    </div>
                                </div>
                                <div class="quote-form-group full-width form-submit-row">
                                    <button type="submit" class="btn-submit-quote new-btn">
                                        <i class="fa-solid fa-paper-plane"></i> Submit Quote Request
                                    </button>
                                </div>
                            </div>
                        </form>
                        <div class="quote-success-state" id="quoteModalSuccess">
                            <i class="fa-solid fa-circle-check success-icon"></i>
                            <h4>Quote Request Received!</h4>
                            <p>Thank you <strong id="qmSuccessName">Customer</strong>! Our team will contact you shortly.</p>
                            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:10px;">
                                <a id="qmWaDirectBtn" href="#" target="_blank" class="btn btn-wa-pill" style="background:#25D366; color:#fff; padding:8px 18px; border-radius:30px; text-decoration:none; font-weight:600; font-size:0.9rem; display:inline-flex; align-items:center; gap:6px;">
                                    <i class="fa-brands fa-whatsapp"></i> Chat on WhatsApp
                                </a>
                                <button type="button" id="qmCloseSuccess" class="btn" style="background:#0b2a4a; color:#fff; padding:8px 18px; border-radius:30px; border:none; cursor:pointer; font-weight:600; font-size:0.9rem;">Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        }

        const modal = document.getElementById('quoteModal');
        const closeBtn = document.getElementById('closeQuoteModal');
        const form = document.getElementById('quoteModalForm');
        const successState = document.getElementById('quoteModalSuccess');
        const closeSuccess = document.getElementById('qmCloseSuccess');

        function openModal(productName = '') {
            if (!modal) return;
            form.style.display = 'block';
            if (successState) successState.style.display = 'none';

            if (productName) {
                const select = document.getElementById('qmProduct');
                if (select) {
                    let matched = false;
                    for (let opt of select.options) {
                        if (opt.value.toLowerCase().includes(productName.toLowerCase()) || productName.toLowerCase().includes(opt.value.toLowerCase())) {
                            select.value = opt.value;
                            matched = true;
                            break;
                        }
                    }
                    if (!matched && productName) {
                        const newOpt = new Option(productName, productName, true, true);
                        select.add(newOpt);
                    }
                }
            }

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            if (!modal) return;
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }

        closeBtn?.addEventListener('click', closeModal);
        closeSuccess?.addEventListener('click', closeModal);

        modal?.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal?.classList.contains('active')) {
                closeModal();
            }
        });

        form?.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('qmName')?.value || 'Customer';
            const phone = document.getElementById('qmPhone')?.value || '';
            const email = document.getElementById('qmEmail')?.value || '';
            const product = document.getElementById('qmProduct')?.value || '';
            const msg = document.getElementById('qmMessage')?.value || '';

            document.getElementById('qmSuccessName').textContent = name;
            form.style.display = 'none';
            if (successState) successState.style.display = 'block';

            const waText = encodeURIComponent(`Hello Unique Power Solution,\nMy Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProduct: ${product}\nRequirements: ${msg}`);
            const waBtn = document.getElementById('qmWaDirectBtn');
            if (waBtn) waBtn.href = `https://wa.me/919372228042?text=${waText}`;

            form.reset();
        });

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.open-quote-modal-btn, .open-quote-modal, .header-quote-btn, .mobile-nav-quote a, .btn-enquire, .btn-about-quote, .btn-learn-more, a[href="contact.html"].btn-red-pill, a[href="contact.html"].btn-primary-red');
            if (btn) {
                let productName = btn.getAttribute('data-product') || btn.closest('.prod-card')?.querySelector('.prod-name')?.textContent?.trim() || '';
                if (!productName) {
                    const pageTitle = document.querySelector('h1.pd-title');
                    if (pageTitle) {
                        productName = pageTitle.textContent.trim();
                    }
                }
                e.preventDefault();
                openModal(productName);
            }
        });
    }

    initQuoteModal();
});

// Global Related Categories Accordion Toggle
window.toggleRcSection = function () {
    var b = document.getElementById('rcBody');
    var btn = document.getElementById('rcToggleBtn');
    var h = document.getElementById('rcHeader');
    if (!b) return;
    var o = b.classList.toggle('open');
    if (btn) btn.classList.toggle('open', o);
    if (h) h.classList.toggle('open', o);
};

