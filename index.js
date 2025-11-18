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
    const body = document.body;
    const sequenceWrapper = document.getElementById('about-sequence');
    const sequenceText = document.getElementById('about-sequence-text');
    const aboutContent = document.getElementById('about-content');
    const terminalLines = Array.from(document.querySelectorAll('#about-content .terminal-line'));
    if (!sequenceWrapper || !sequenceText || !aboutContent) return;

    body.classList.add('js-animation');

    const charDelay = 7;
    const lineDelay = 7;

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
    }

    const steps = [
` ┏┓┏┓┳┓┏┓┓┓
 ┃┓┃┃┃┃┣┫┣┫
 ┗┛┗┛┻┛┛┗┛┗ `,
        '// BOOTING GODAH-LABS OPERATIONS UNIT'
    ];
    let index = 0;
    const stepDelay = 1600;
    let hasStarted = false;

    function playSequence() {
        if (index < steps.length) {
            const currentText = steps[index];
            sequenceText.setAttribute('data-text', currentText);
            sequenceText.textContent = currentText;
            index++;
            setTimeout(playSequence, stepDelay);
        } else {
            sequenceWrapper.classList.add('sequence-hidden');
            setTimeout(function () {
                sequenceWrapper.style.display = 'none';
                aboutContent.classList.add('active');
                if (terminalLines.length) {
                    playTypewriter();
                }
            }, 500);
        }
    }

    // Use Intersection Observer to trigger animation when section comes into view
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasStarted) {
                    hasStarted = true;
                    // Make sequence visible when animation starts
                    sequenceWrapper.style.display = 'inline-flex';
                    playSequence();
                    observer.disconnect(); // Only trigger once
                }
            });
        }, {
            threshold: 0.2, // Trigger when 20% of the section is visible
            rootMargin: '0px'
        });
        observer.observe(aboutSection);
    }
});

