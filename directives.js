document.addEventListener('DOMContentLoaded', function () {
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    const header = document.getElementById('site-header');
    function updateHeaderVisibility() {
        if (!header) return;
        if (window.scrollY <= 10) {
            header.classList.add('nav-hidden');
        } else {
            header.classList.remove('nav-hidden');
        }
    }
    window.addEventListener('scroll', updateHeaderVisibility);
    updateHeaderVisibility();

    const terminalLines = Array.from(document.querySelectorAll('#overview .terminal-line'));
    const charDelay = 7;
    const lineDelay = 120;

    function prepareTerminalLines() {
        terminalLines.forEach(line => {
            line.dataset.terminalHtml = line.innerHTML;
            line.innerHTML = '';
        });
    }

    function typeHtml(element, html, onComplete) {
        const tokens = html.match(/<\/?[^>]+>|[^<]+/g) || [];
        let tokenIndex = 0;
        let charIndex = 0;

        function processToken() {
            if (tokenIndex >= tokens.length) {
                if (typeof onComplete === 'function') onComplete();
                return;
            }

            const token = tokens[tokenIndex];
            if (token.startsWith('<')) {
                element.insertAdjacentHTML('beforeend', token);
                tokenIndex++;
                processToken();
                return;
            }

            if (charIndex < token.length) {
                element.insertAdjacentText('beforeend', token.charAt(charIndex));
                charIndex++;
                setTimeout(processToken, charDelay);
            } else {
                charIndex = 0;
                tokenIndex++;
                processToken();
            }
        }

        processToken();
    }

    function playTypewriter(index = 0) {
        if (index >= terminalLines.length) return;
        const target = terminalLines[index];
        const content = target.dataset.terminalHtml || '';
        typeHtml(target, content, () => {
            setTimeout(() => playTypewriter(index + 1), lineDelay);
        });
    }

    if (terminalLines.length) {
        prepareTerminalLines();
        playTypewriter();
    }
});

