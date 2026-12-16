(() => {
    const header = document.querySelector('.site-header');
    const menu = header.querySelector('.menu-toggle');
    const content = document.querySelector('.post-content');
    const bar = document.querySelector('.reading-progress');
    const mobile = matchMedia('(max-width: 768px)');
    let anchor = window.scrollY;

    function updateProgress() {
        const y = Math.max(0, window.scrollY);
        const end = y + content.getBoundingClientRect().bottom - window.innerHeight;
        const fraction = end > 0 ? Math.min(1, y / end) : 1;
        bar.style.transform = 'scaleX(' + fraction + ')';
    }

    function onScroll() {
        updateProgress();
        const y = Math.max(0, window.scrollY);
        if (!mobile.matches || y <= header.offsetHeight || menu.getAttribute('aria-expanded') === 'true') {
            header.classList.remove('reading-away');
        } else if (Math.abs(y - anchor) >= 12) {
            header.classList.toggle('reading-away', y > anchor);
        } else {
            return;
        }
        anchor = y;
    }

    header.addEventListener('focusin', () => header.classList.remove('reading-away'));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pageshow', updateProgress);
    // 圖片、字型與播放器載入後，正文的高度或起點可能改變。
    new ResizeObserver(updateProgress).observe(document.body);
    updateProgress();
})();
