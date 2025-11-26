    // Dark mode toggle
        const themeToggle = document.getElementById('themeToggle');
        const root = document.body;
        function setTheme(isDark) { root.setAttribute('data-theme', isDark ? 'dark' : 'light'); themeToggle.textContent = isDark ? '☀️' : '🌙'; localStorage.setItem('school_theme', isDark ? 'dark' : 'light'); }
        const saved = localStorage.getItem('school_theme');
        if (saved) setTheme(saved === 'dark');
        themeToggle.addEventListener('click', () => setTheme(root.getAttribute('data-theme') !== 'dark'));

        // Smooth scrolling for internal links
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', e => {
                const href = a.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const el = document.querySelector(href);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            })
        });

        // Accessibility: focus outlines for keyboard users
        function handleFirstTab(e) { if (e.key === 'Tab') document.documentElement.classList.add('user-is-tabbing'); window.removeEventListener('keydown', handleFirstTab); }
        window.addEventListener('keydown', handleFirstTab);