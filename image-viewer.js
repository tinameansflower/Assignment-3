const viewableImages = Array.from(document.querySelectorAll(
    'img:not(.homepage-illustration):not([data-carousel-trigger]):not([data-image-viewer-ignore])'
)).filter(image => !image.closest('#artwork-grid'));

if (viewableImages.length > 0) {
    const imageViewer = document.createElement('dialog');
    imageViewer.className = 'image-viewer';
    imageViewer.setAttribute('aria-label', 'Full-screen image viewer');

    const closeButton = document.createElement('button');
    closeButton.className = 'image-viewer-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close image viewer');
    closeButton.textContent = 'X';

    const layout = document.createElement('div');
    layout.className = 'image-viewer-layout';

    const imageStage = document.createElement('div');
    imageStage.className = 'image-viewer-stage';

    const viewerImage = document.createElement('img');
    viewerImage.className = 'image-viewer-image';

    const descriptionPanel = document.createElement('aside');
    descriptionPanel.className = 'image-viewer-description';

    const imageTitle = document.createElement('h2');
    const imageDescription = document.createElement('p');

    descriptionPanel.append(imageTitle, imageDescription);
    imageStage.append(viewerImage);
    layout.append(imageStage, descriptionPanel);
    imageViewer.append(closeButton, layout);
    document.body.append(imageViewer);

    function openImageViewer(image) {
        viewerImage.src = image.currentSrc || image.src;
        viewerImage.alt = image.alt;
        imageTitle.textContent = image.dataset.title || image.alt || 'Image';
        imageDescription.textContent = image.dataset.description || '';
        imageDescription.hidden = !imageDescription.textContent;
        imageViewer.showModal();
        closeButton.focus();
    }

    viewableImages.forEach(image => {
        image.classList.add('image-viewer-trigger');
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-haspopup', 'dialog');
        image.setAttribute('aria-label', `Open full-screen image: ${image.alt || 'image'}`);
        image.addEventListener('click', () => openImageViewer(image));
        image.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openImageViewer(image);
            }
        });
    });

    closeButton.addEventListener('click', () => imageViewer.close());
    imageViewer.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            imageViewer.close();
        }
    });
    imageViewer.addEventListener('click', event => {
        if (event.target === imageViewer) {
            imageViewer.close();
        }
    });
}
