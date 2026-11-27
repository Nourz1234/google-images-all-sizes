import type { ImageInfo } from '@/types';

import { render } from '@cleansimple/plain-jsx/slim';
import ImagesModal from './ImagesModal';
import MainButtons from './MainButtons';
import NewVersionMessage from './NewVersionMessage';

export function addMainButtons() {
    const imgSections = document.querySelectorAll('[data-ved][data-hveid][data-tolns]');
    for (const imgSection of imgSections) {
        const btnOpenImageInFullSize = imgSection.parentElement?.querySelector('#gias_fullSize');
        const btnViewAllSizes = imgSection.parentElement?.querySelector('#gias_allSizes');
        if (btnOpenImageInFullSize !== null || btnViewAllSizes !== null) {
            return;
        }

        const container = document.createElement('div');
        container.style.display = 'flex';
        container.style.gap = '1em';
        container.style.margin = '1em 1em 0 1em';

        render(container, <MainButtons />);

        imgSection.insertAdjacentElement('afterend', container);
    }
}

export function showNewVersionMessage() {
    render(document.body, <NewVersionMessage />);
}

export function showImagesModal(images: ImageInfo[]) {
    // logInfo(images);
    render(document.body, <ImagesModal images={images} />);
}
