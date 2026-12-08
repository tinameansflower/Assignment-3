const buttonHoverSound = new Audio('Audio/47313572-ui-sounds-pack-5-19-359747.mp3');
const buttonClickSound = new Audio('Audio/chisper-8-bit-menu-select-634748.mp3');

buttonHoverSound.volume = 0.2;
buttonClickSound.volume = 0.5;

document.addEventListener('mouseover', event => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const button = event.target.closest('button, [role="button"], .side-nav a');
    if (!button || (event.relatedTarget instanceof Node && button.contains(event.relatedTarget))) {
        return;
    }

    buttonHoverSound.currentTime = 0;
    buttonHoverSound.play().catch(error => console.warn('UI hover sound could not play:', error));
});

document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const control = event.target.closest('button, [role="button"], a[href]');
    if (!control) {
        return;
    }

    const link = control.closest('a[href]');
    const sameOriginLink = link &&
        link.protocol === window.location.protocol &&
        (link.protocol === 'file:' || link.origin === window.location.origin);
    const shouldWaitForSound = sameOriginLink &&
        link.target.toLowerCase() !== '_blank' &&
        !link.hasAttribute('download') &&
        event.button === 0 &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.shiftKey &&
        !event.altKey &&
        !event.defaultPrevented;

    if (shouldWaitForSound) {
        event.preventDefault();

        let navigating = false;
        let navigationTimeout;
        const navigate = () => {
            if (navigating) {
                return;
            }

            navigating = true;
            clearTimeout(navigationTimeout);
            buttonClickSound.removeEventListener('ended', navigate);
            window.location.assign(link.href);
        };

        navigationTimeout = setTimeout(navigate, 1500);
        buttonClickSound.addEventListener('ended', navigate, { once: true });
        buttonClickSound.currentTime = 0;
        buttonClickSound.play().catch(error => {
            console.warn('UI click sound could not play:', error);
            navigate();
        });
        return;
    }

    buttonClickSound.currentTime = 0;
    buttonClickSound.play().catch(error => console.warn('UI click sound could not play:', error));
});
