(() => {
    const view = document.getElementById('post-demo-view');
    if (!view) return;

    const expand = view.querySelector('[data-post-demo-expand]');

    const tablist = view.querySelector('[data-post-demo-tabs]');
    if (!tablist) return;

    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panes = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const frames = panes.map(pane => pane.querySelector('iframe'));
    let selected = 0;

    function selectTab(index) {
        if (index === selected) return;

        // Use the existing same-origin pause controls and leave each frame mounted.
        const demoDocument = frames[selected].contentDocument;
        const pauseButton = demoDocument?.getElementById('pauseBtn');
        const playToggle = demoDocument?.getElementById('play');
        if (pauseButton) pauseButton.click();
        else if (playToggle?.textContent.trim() === '暂停') playToggle.click();

        tabs[selected].setAttribute('aria-selected', 'false');
        panes[selected].hidden = true;
        selected = index;
        tabs[selected].setAttribute('aria-selected', 'true');
        panes[selected].hidden = false;

        const frame = frames[selected];
        if (frame.dataset.src) {
            frame.src = frame.dataset.src;
            delete frame.dataset.src;
        }
        expand.href = frame.src;
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('focus', () => {
            tabs.forEach((candidate, i) => { candidate.tabIndex = i === index ? 0 : -1; });
        });
        tab.addEventListener('click', () => {
            tab.focus();
            selectTab(index);
        });
        tab.addEventListener('keydown', event => {
            let next;
            switch (event.key) {
                case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
                case 'ArrowRight': next = (index + 1) % tabs.length; break;
                case 'Home': next = 0; break;
                case 'End': next = tabs.length - 1; break;
                default: return;
            }
            event.preventDefault();
            tabs[next].focus();
        });
    });

    tablist.addEventListener('focusout', event => {
        if (tablist.contains(event.relatedTarget)) return;
        tabs.forEach((tab, index) => { tab.tabIndex = index === selected ? 0 : -1; });
    });
    tablist.hidden = false;
})();
