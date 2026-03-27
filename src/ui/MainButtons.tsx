import type { FunctionalComponent } from '@cleansimple/plain-jsx/slim';

import { render } from '@cleansimple/plain-jsx/slim';
import api from '../api';
import { handleError } from '../util';
import ImagesModal from './ImagesModal';

interface MainButtonsProps {
}

const MainButtons: FunctionalComponent<MainButtonsProps> = () => {
    function onViewFullSize(this: HTMLButtonElement) {
        this.classList.add('loading');
        this.disabled = true;

        try {
            const imgUrl = api.getImagePreviewUrl(this);
            window.open(imgUrl, '_blank');
            this.disabled = false;
        }
        catch (error) {
            handleError(error);
        }
        finally {
            this.classList.remove('loading');
        }
    }

    async function onViewAllSizes(this: HTMLButtonElement) {
        this.classList.add('loading');
        this.disabled = true;

        try {
            const images = await api.getImageAllSizesForCurrentImage();
            render(document.body, <ImagesModal images={images} />);
            this.disabled = false;
        }
        catch (error) {
            handleError(error);
        }
        finally {
            this.classList.remove('loading');
        }
    }

    return (
        <>
            <button id='gias_fullSize' class='btn' on:click={onViewFullSize}>Full Size</button>
            <button id='gias_allSizes' class='btn' on:click={onViewAllSizes}>All Sizes</button>
        </>
    );
};

export default MainButtons;
