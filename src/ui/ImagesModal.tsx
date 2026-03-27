import type { FunctionalComponent } from '@cleansimple/plain-jsx/slim';
import type { ImageInfo } from '../types';

import { ref } from '@cleansimple/plain-jsx/slim';
import ImageCard from './ImageCard';

interface ImagesModalProps {
    images: ImageInfo[];
}

const ImagesModal: FunctionalComponent<ImagesModalProps> = ({ images }) => {
    const context = {
        doNotOpenExternalWebsites: true,
    };

    const modalRef = ref<HTMLDivElement>();

    return (
        <div
            ref={modalRef}
            class='gias-modal'
            on:click={function(e) { // handle click outside modal
                if (e.target == this) {
                    modalRef.current?.remove();
                }
            }}
        >
            <div class='modal-content'>
                <div class='modal-head'>
                    <div class='title'>All Sizes</div>

                    <label
                        title='If the full size image link does not lead to an actual image then open the preview image instead of opening an external website.'
                        htmlFor='doNotOpenExternalWebsites'
                    >
                        <input
                            id='doNotOpenExternalWebsites'
                            name='doNotOpenExternalWebsites'
                            type='checkbox'
                            checked={context.doNotOpenExternalWebsites}
                            on:change={(e) =>
                                context.doNotOpenExternalWebsites =
                                    (e.target as HTMLInputElement).checked}
                        />
                        Don't open external websites
                    </label>

                    <button
                        class='close'
                        type='button'
                        on:click={function(this: HTMLElement) {
                            modalRef.current?.remove();
                        }}
                    >
                        <svg:svg width='24' height='24' viewBox='0 0 24 24'>
                            <svg:path d='M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z' />
                        </svg:svg>
                    </button>
                </div>
                <div class='modal-body'>
                    <div class='img-panel'>
                        {images.length
                            && images.map(img => <ImageCard image={img} context={context} />)}
                        {!images.length
                            && (
                                <div>
                                    No images found.
                                </div>
                            )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImagesModal;
