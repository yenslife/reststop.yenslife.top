(() => {
    const calendar = document.querySelector('.calendar');
    const [previous, title, next] = calendar.querySelectorAll('.month-picker button');
    const dates = calendar.querySelector('.calendar-dates');
    const picker = calendar.querySelector('.calendar-picker');
    const options = calendar.querySelector('.calendar-options');
    const grid = calendar.querySelector('.calendar-days');
    const months = document.querySelectorAll('.archive-list section');
    const keys = Array.from(months, section => section.dataset.month);
    const years = [...new Set(keys.map(key => key.slice(0, 4)))].reverse();
    const pageSize = 12;
    let current = 0;
    let view = 'days';
    let yearIndex = 0;
    let page = 0;

    function setHeader(mode, label, action, unit, atStart, atEnd) {
        view = mode;
        dates.hidden = mode !== 'days';
        picker.hidden = !dates.hidden;
        title.textContent = label;
        title.setAttribute('aria-label', label + '，' + action);
        title.title = action;
        previous.setAttribute('aria-label', '上一' + unit);
        next.setAttribute('aria-label', '下一' + unit);
        previous.disabled = atStart;
        next.disabled = atEnd;
    }

    function showDates() {
        const [year, month] = keys[current].split('-').map(Number);
        setHeader('days', year + '年' + month + '月', '選擇月份', '個有文章的月份',
            current === months.length - 1, current === 0);
    }

    function addOption(label, selected, disabled, choose) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.disabled = disabled;
        if (selected) button.setAttribute('aria-current', 'true');
        button.addEventListener('click', () => {
            choose();
            title.focus();
        });
        options.append(button);
    }

    function showMonths(index) {
        yearIndex = index;
        const year = years[index];
        setHeader('months', year + '年', '選擇年份', '個有文章的年份',
            index === 0, index === years.length - 1);
        options.replaceChildren();
        for (let month = 1; month <= 12; month++) {
            const key = year + '-' + String(month).padStart(2, '0');
            const position = keys.indexOf(key);
            addOption(month + '月', position === current, position < 0, () => showMonth(position));
        }
    }

    function showYears(index) {
        page = index;
        const start = page * pageSize;
        const group = years.slice(start, start + pageSize);
        const label = group.length === 1 ? group[0] : group[0] + ' – ' + group.at(-1);
        setHeader('years', label + '年', '返回月份', '頁年份',
            page === 0, start + pageSize >= years.length);
        options.replaceChildren();
        group.forEach((year, i) => {
            addOption(year, year === years[yearIndex], false, () => showMonths(start + i));
        });
    }

    function selectDay(day) {
        const section = months[current];
        const rows = section.querySelectorAll('li');
        let count = 0;
        for (const row of rows) {
            row.hidden = Boolean(day && row.querySelector('time').dateTime !== day);
            if (!row.hidden) count++;
        }
        for (const button of grid.querySelectorAll('button')) {
            button.setAttribute('aria-pressed', String(button.dataset.date === day));
        }
        const month = title.textContent;
        const label = day ? month + Number(day.slice(-2)) + '日' : month;
        section.querySelector('h2').textContent = label + ' · ' + count + ' 篇';
        section.querySelector('button').hidden = !day;
    }

    function showMonth(index) {
        current = index;
        showDates();
        months.forEach((section, i) => { section.hidden = i !== index; });
        const counts = new Map();
        for (const time of months[index].querySelectorAll('time')) {
            counts.set(time.dateTime, (counts.get(time.dateTime) || 0) + 1);
        }

        // 用文章日期排月曆，避免讀者所在的時區改變發文日。
        const [year, month] = keys[index].split('-').map(Number);
        const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
        const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
        grid.replaceChildren();
        for (let day = 1; day <= last; day++) {
            const date = keys[index] + '-' + String(day).padStart(2, '0');
            const count = counts.get(date);
            const cell = document.createElement(count ? 'button' : 'span');
            cell.textContent = day;
            if (day === 1) cell.style.gridColumnStart = first + 1;
            if (count) {
                cell.type = 'button';
                cell.dataset.date = date;
                cell.title = year + '年' + month + '月' + day + '日，' + count + ' 篇文章';
                cell.setAttribute('aria-label', cell.title);
                cell.addEventListener('click', () =>
                    selectDay(cell.getAttribute('aria-pressed') === 'true' ? null : date));
            }
            grid.append(cell);
        }
        selectDay(null);
    }

    function move(step) {
        // 文章由新到舊，年份選擇器則由小到大。
        if (view === 'days') showMonth(current - step);
        else if (view === 'months') showMonths(yearIndex + step);
        else showYears(page + step);
    }

    function cancelPicker() {
        showDates();
        title.focus();
    }

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    title.addEventListener('click', () => {
        if (view === 'days') showMonths(years.indexOf(keys[current].slice(0, 4)));
        else if (view === 'months') showYears(Math.floor(yearIndex / pageSize));
        else showMonths(yearIndex);
    });
    calendar.querySelector('.calendar-back').addEventListener('click', cancelPicker);
    calendar.addEventListener('keydown', event => {
        if (event.key === 'Escape' && view !== 'days') cancelPicker();
    });
    for (const section of months) {
        section.querySelector('button').addEventListener('click', () => {
            showDates();
            grid.querySelector('[aria-pressed="true"]')?.focus();
            selectDay(null);
        });
    }
    showMonth(0);
    calendar.hidden = false;
})();
