const toggleBtn = document.getElementById('themeToggle');
        const body = document.body;
        const burgerBtn = document.getElementById('burgerMenu');
        const navLinks = document.getElementById('navLinks');

        // Переключение темы
        toggleBtn.addEventListener('click', () => {
            if (body.getAttribute('data-theme') === 'light') {
                body.setAttribute('data-theme', 'dark');
                toggleBtn.textContent = '☀️';
            } else {
                body.setAttribute('data-theme', 'light');
                toggleBtn.textContent = '🌙';
            }
        });

        // Бургер-меню управление
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Навигация между страницами
        function showPage(pageId) {
            const sections = document.querySelectorAll('section');
            sections.forEach(s => s.classList.remove('active'));

            const targetPage = document.getElementById(pageId);
            if (targetPage) targetPage.classList.add('active');

            // Закрываем меню на мобильных после выбора страницы
            burgerBtn.classList.remove('open');
            navLinks.classList.remove('open');

            window.scrollTo(0, 0);
        }