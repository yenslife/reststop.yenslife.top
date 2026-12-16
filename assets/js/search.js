(() => {
    const dialog = document.querySelector('#post-search');
    if (!dialog?.showModal) return;
    const open = document.querySelector('#open-search');
    const input = dialog.querySelector('input');
    const list = dialog.querySelector('ul');
    const status = dialog.querySelector('[role="status"]');
    const retry = dialog.querySelector('#retry-search');
    const recent = status.textContent;
    let posts;
    let loading = false;

    function line(tag, text, pattern) {
        const element = document.createElement(tag);
        let offset = 0;
        if (pattern) {
            for (const match of text.matchAll(pattern)) {
                const mark = document.createElement('mark');
                mark.textContent = match[0];
                element.append(text.slice(offset, match.index), mark);
                offset = match.index + match[0].length;
            }
        }
        element.append(text.slice(offset));
        return element;
    }

    function render() {
        if (!posts) return;
        const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        const titleHits = post => terms.filter(term => post.title.toLowerCase().includes(term)).length;
        const results = terms.length ? posts.filter(post =>
            terms.every(term => post.searchable.includes(term))
        ).sort((a, b) => titleHits(b) - titleHits(a)) : posts.slice(0, 5);

        const escaped = terms.map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const pattern = terms.length ? new RegExp(escaped.join('|'), 'gi') : null;
        status.textContent = !terms.length ? recent :
            results.length ? status.dataset.count.replace('#', results.length) : status.dataset.empty;
        list.replaceChildren();
        list.scrollTop = 0;
        for (const post of results) {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = post.url;
            const meta = [post.date, post.topic, post.song && '♫ ' + post.song].filter(Boolean);
            link.append(line('strong', post.title, pattern), line('small', meta.join(' · '), pattern));
            const hit = pattern ? post.body.search(pattern) : -1;
            if (hit >= 0) {
                const start = Math.max(0, hit - 24);
                const end = hit + Math.max(54, ...terms.map(term => term.length));
                const text = (start ? '…' : '') + post.body.slice(start, end) +
                    (end < post.body.length ? '…' : '');
                link.append(line('span', text, pattern));
            }
            item.append(link);
            list.append(item);
        }
    }

    async function load() {
        if (loading || posts) return;
        loading = true;
        retry.hidden = true;
        status.textContent = status.dataset.loading;
        try {
            const response = await fetch(dialog.dataset.index);
            if (!response.ok) throw new Error(response.status);
            posts = await response.json();
            for (const post of posts) {
                post.searchable = [post.title, post.topic, post.song, post.body].join('\n').toLowerCase();
            }
        } catch {
            status.textContent = '';
            retry.hidden = false;
            return;
        } finally {
            loading = false;
        }
        render();
    }

    const apple = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
    open.querySelector('kbd').textContent = apple ? '⌘' : 'Ctrl';
    open.setAttribute('aria-keyshortcuts', apple ? 'Meta+K' : 'Control+K');
    open.addEventListener('pointerenter', () => open.classList.remove('hint-dismissed'));
    open.addEventListener('focus', () => open.classList.remove('hint-dismissed'));
    dialog.addEventListener('close', () => open.classList.add('hint-dismissed'));
    open.hidden = false;
    open.addEventListener('click', () => {
        open.classList.add('hint-dismissed');
        dialog.showModal();
        input.select();
        load();
    });
    retry.addEventListener('click', load);
    input.addEventListener('input', render);
    input.addEventListener('keydown', event => {
        if (event.isComposing) return;
        if (event.key === 'Enter') list.querySelector('a')?.click();
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && open.matches(':hover, :focus')) {
            open.classList.add('hint-dismissed');
        }
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            open.click();
        }
    });
})();
