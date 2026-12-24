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
            setTimeout(() => { if (!mobileMenu.classList.contains('open')) mobileMenu.classList.add('hidden'); }, 300);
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
        if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
        if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMobileMenu);
        document.querySelectorAll('#mobileMenu a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileMenu(); });

        // Sticky nav shadow
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (nav) nav.classList.toggle('shadow-md', window.scrollY > 20);
        });

        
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

