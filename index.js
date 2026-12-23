
        // Hero Slider logic
        const sliderTrack = document.getElementById('hero-slider-track');
        const slides = Array.from(sliderTrack.children);
        const prevBtn = document.getElementById('prev-slide-btn');
        const nextBtn = document.getElementById('next-slide-btn');
        const indicators = Array.from(document.querySelectorAll('.indicator-dot'));
        const heroCarousel = document.getElementById('hero-carousel');
        
        let currentSlideIndex = 0;
        let autoSlideInterval;
        
        function updateSlider() {
            // Translate the track
            sliderTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
            
            // Update active state class on slides for text animation
            slides.forEach((slide, index) => {
                if (index === currentSlideIndex) {
                    slide.classList.add('active-slide');
                } else {
                    slide.classList.remove('active-slide');
                }
            });
            
            // Update indicator dots styling
            indicators.forEach((indicator, index) => {
                if (index === currentSlideIndex) {
                    indicator.classList.remove('bg-white/40', 'w-3');
                    indicator.classList.add('bg-white', 'w-8');
                } else {
                    indicator.classList.remove('bg-white', 'w-8');
                    indicator.classList.add('bg-white/40', 'w-3');
                }
            });
        }
        
        function nextSlide() {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlider();
        }
        
        function prevSlide() {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            updateSlider();
        }
        
        function startAutoSlide() {
            stopAutoSlide();
            autoSlideInterval = setInterval(nextSlide, 5000);
        }
        
        function stopAutoSlide() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }
        }
        
        // Manual sliding listeners
        nextBtn.addEventListener('click', () => {
            nextSlide();
            startAutoSlide(); // reset timer on manual click
        });
        
        prevBtn.addEventListener('click', () => {
            prevSlide();
            startAutoSlide(); // reset timer on manual click
        });
        
        // Indicators jump
        indicators.forEach(indicator => {
            indicator.addEventListener('click', (e) => {
                const targetIndex = parseInt(e.currentTarget.getAttribute('data-slide'), 10);
                if (targetIndex !== currentSlideIndex) {
                    currentSlideIndex = targetIndex;
                    updateSlider();
                    startAutoSlide(); // reset timer on manual click
                }
            });
        });
        
        // Autoplay play/pause on hover
        heroCarousel.addEventListener('mouseenter', stopAutoSlide);
        heroCarousel.addEventListener('mouseleave', startAutoSlide);

        // Micro-interactions for all hero CTA buttons
        const heroButtons = document.querySelectorAll('.hero-cta-btn');
        heroButtons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                btn.style.transform = 'translateY(-4px) scale(1.02)';
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Initialize
        updateSlider();
        startAutoSlide();

        // FAQ Accordion logic
        function toggleFaq(button) {
            const currentItem = button.closest('.faq-item');
            const answer = currentItem.querySelector('.faq-answer');
            const allItems = document.querySelectorAll('.faq-item');
            
            // Close other items if opened
            allItems.forEach(item => {
                if (item !== currentItem && item.classList.contains('active')) {
                    item.classList.remove('active');
                    const otherAnswer = item.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                }
            });

            // Toggle current item
            const isActive = currentItem.classList.toggle('active');
            if (isActive) {
                answer.style.maxHeight = answer.scrollHeight + "10px";
            } else {
                answer.style.maxHeight = null;
            }
        }

       // Mobile nav drawer
        const menuToggle = document.getElementById('menuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
        const mobileMenuClose = document.getElementById('mobileMenuClose');

        function openMobileMenu() {
            mobileMenu.classList.remove('hidden');
            requestAnimationFrame(() => mobileMenu.classList.add('open'));
            if (mobileMenuOverlay) mobileMenuOverlay.classList.add('open');
            document.body.classList.add('menu-open');
        }

        function closeMobileMenu() {
            mobileMenu.classList.remove('open');
            if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('open');
            document.body.classList.remove('menu-open');
            setTimeout(() => {
                if (!mobileMenu.classList.contains('open')) mobileMenu.classList.add('hidden');
            }, 300);
        }

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                if (mobileMenu.classList.contains('open')) {
                    closeMobileMenu();
                } else {
                    openMobileMenu();
                }
            });
        }
        
        // Sticky Nav logic - slight shadow on scroll
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 20) {
                nav.classList.add('shadow-md');
            } else {
                nav.classList.remove('shadow-md');
            }
        });

                // Smooth reveal on scroll interaction
        document.addEventListener('DOMContentLoaded', () => {
            const sections = document.querySelectorAll('section');
            const observerOptions = {
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('opacity-100');
                        entry.target.classList.remove('opacity-0', 'translate-y-10');
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                section.classList.add('transition-all', 'duration-700', 'ease-out', 'opacity-0', 'translate-y-10');
                observer.observe(section);
            });
        });
    