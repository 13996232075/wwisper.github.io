(function () {
    const headers = Array.from(document.querySelectorAll('[data-subtitle-rotator]'));
    if (!headers.length) return;

    const quotes = Array.from(headers[0].querySelectorAll('[data-subtitle-quote]'), quote => quote.textContent);
    if (quotes.length < 2) return;

    const outputs = headers.map(header => header.querySelector('[data-subtitle-output]'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null;
    const typeDelay = 75;
    const holdDelay = 4400;
    const eraseDelay = 35;
    const nextQuoteDelay = 220;

    let quoteIndex = -1;
    let timer;

    function render(text) {
        outputs.forEach(output => { output.textContent = text; });
    }

    function startQuote() {
        // Select from all indices except the currently displayed quote.
        const choices = quoteIndex < 0 ? quotes.length : quotes.length - 1;
        let nextIndex = Math.floor(Math.random() * choices);
        if (quoteIndex >= 0 && nextIndex >= quoteIndex) nextIndex++;
        quoteIndex = nextIndex;

        const quote = quotes[quoteIndex];
        const characters = segmenter
            ? Array.from(segmenter.segment(quote), part => part.segment)
            : Array.from(quote);
        let visibleCount = 0;

        function typeCharacter() {
            visibleCount++;
            render(characters.slice(0, visibleCount).join(''));
            timer = visibleCount < characters.length
                ? window.setTimeout(typeCharacter, typeDelay)
                : window.setTimeout(eraseCharacter, holdDelay);
        }

        function eraseCharacter() {
            visibleCount--;
            render(characters.slice(0, visibleCount).join(''));
            timer = visibleCount > 0
                ? window.setTimeout(eraseCharacter, eraseDelay)
                : window.setTimeout(startQuote, nextQuoteDelay);
        }

        typeCharacter();
    }

    function syncMotionPreference() {
        window.clearTimeout(timer);
        const shouldType = !reducedMotion.matches;
        headers.forEach(header => header.classList.toggle('is-typing', shouldType));

        if (shouldType) {
            startQuote();
        } else {
            quoteIndex = 0;
        }
    }

    if (typeof reducedMotion.addEventListener === 'function') {
        reducedMotion.addEventListener('change', syncMotionPreference);
    } else {
        reducedMotion.addListener(syncMotionPreference);
    }
    syncMotionPreference();
})();
