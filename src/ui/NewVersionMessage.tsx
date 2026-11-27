import type { FunctionalComponent } from '@cleansimple/plain-jsx/slim';

import { ref } from '@cleansimple/plain-jsx/slim';
import pkg from '~/package.json';

interface NewVersionMessageProps {
}

const NewVersionMessage: FunctionalComponent<NewVersionMessageProps> = () => {
    const modalRef = ref<HTMLDivElement>();

    function handleClose() {
        modalRef.current?.remove();
    }

    return (
        <div
            ref={modalRef}
            class='gias-modal'
            on:click={function(e) { // handle click outside modal
                if (e.target == this) {
                    handleClose();
                }
            }}
        >
            <div class='modal-content align-self-center'>
                <div class='modal-head'>
                    <div class='title'>{pkg.displayName}</div>

                    <button
                        class='close'
                        type='button'
                        on:click={handleClose}
                    >
                        <svg:svg width='24' height='24' viewBox='0 0 24 24'>
                            <svg:path d='M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z' />
                        </svg:svg>
                    </button>
                </div>
                <div class='modal-body'>
                    <div class='d-flex flex-column gap'>
                        <span>
                            The script has been installed/updated successfully!
                        </span>
                        <span>
                            Check the script's{' '}
                            <a href={pkg.homepage} target='_blank'>Github page</a>{' '}
                            to see if anything has changed.
                        </span>
                        <span>
                            Enjoy!
                        </span>
                        <button
                            class='btn'
                            style='width: 5em'
                            on:click={handleClose}
                        >
                            Ok
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewVersionMessage;
