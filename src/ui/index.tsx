import type { ImageInfo } from '../types';

import { render } from '@cleansimple/plain-jsx/slim';
import ImagesModal from './ImagesModal';
import MainButtons from './MainButtons';

export function addMainButtons() {
    const btnBars = document.querySelectorAll<HTMLElement>('div[class="HJRshd"]');
    for (const btnBar of btnBars) {
        const btnOpenImageInFullSize = btnBar.querySelector<HTMLAnchorElement>('#gias_fullSize');
        const btnViewAllSizes = btnBar.querySelector<HTMLAnchorElement>('#gias_allSizes');
        if (btnOpenImageInFullSize !== null || btnViewAllSizes !== null) {
            return;
        }

        const container = document.createElement('div');
        container.style.display = 'flex';
        container.style.gap = '1em';

        render(container, <MainButtons />);

        btnBar.insertAdjacentElement('afterbegin', container);
    }
}

export function showImagesModal(images: ImageInfo[]) {
    // logInfo(images);
    render(document.body, <ImagesModal images={images} />);
}
