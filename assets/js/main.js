document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement; // 使用 document.documentElement 來設定 data-theme

    // 檢查用戶的偏好設置或本地存儲
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        htmlElement.setAttribute('data-theme', currentTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // 如果沒有設置，且系統偏好是暗色模式，則預設為暗色
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        // 否則預設為亮色
        htmlElement.setAttribute('data-theme', 'light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let theme = htmlElement.getAttribute('data-theme');
            if (theme === 'dark') {
                htmlElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            } else {
                htmlElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }
});

const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');
menu.hidden = false;

menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});

function closeMenuOutside(event) {
    if (!menu.contains(event.target) && !links.contains(event.target)) {
        menu.setAttribute('aria-expanded', 'false');
    }
}

document.addEventListener('click', closeMenuOutside);
document.addEventListener('focusin', closeMenuOutside);
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
    }
});

const music = document.querySelector('.post-music');
if (music) {
    const toggle = music.querySelector('.music-toggle');
    const play = music.querySelector('.music-play');
    const template = music.querySelector('template');
    toggle.hidden = false;
    play.hidden = false;

    function setExpanded(expanded) {
        toggle.setAttribute('aria-expanded', String(expanded));
        if (!expanded) {
            music.querySelector('iframe')?.remove();
            play.hidden = false;
            toggle.focus({ preventScroll: true });
        }
    }

    toggle.addEventListener('click', () => {
        setExpanded(toggle.getAttribute('aria-expanded') !== 'true');
    });

    music.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getClientRects().length) {
            setExpanded(false);
        }
    });

    play.addEventListener('click', () => {
        // 從窄螢幕切回桌機時，保持正在播放的影片可見。
        setExpanded(true);
        const player = template.content.querySelector('iframe').cloneNode(true);
        template.before(player);
        play.hidden = true;
        player.focus({ preventScroll: true });
    });
}
