import type { FunctionalComponent } from '@cleansimple/plain-jsx/slim';
import type { ImageInfo } from '../types';

import { handleError, openImage } from '../util';

interface ImageCardProps {
    image: ImageInfo;
    context: {
        doNotOpenExternalWebsites: boolean;
    };
}

const ImageCard: FunctionalComponent<ImageCardProps> = (
    { image, context },
) => {
    async function onOpenImage(this: HTMLButtonElement) {
        this.classList.add('loading');
        this.disabled = true;

        try {
            await openImage(image, context.doNotOpenExternalWebsites);
        }
        catch (error) {
            handleError(error);
        }
        finally {
            this.classList.remove('loading');
            this.disabled = false;
        }
    }

    function onOpenInGoogle(this: HTMLElement) {
        const url = new URL('/imgres', window.location.href);
        // url.searchParams.set("q", "");
        // url.searchParams.set("imgurl", image.src);
        url.searchParams.set('imgrefurl', image.url);
        url.searchParams.set('docid', image.docId);
        url.searchParams.set('tbnid', image.tbnId);
        // url.searchParams.set("w", image.width);
        // url.searchParams.set("h", image.height);

        window.open(url.href, '_blank');
    }

    function onOpenWebsite() {
        window.open(image.url, '_blank');
    }

    return (
        <div class='img-container'>
            <div class='img'>
                <img loading='lazy' src={image.previewSrc} alt={image.alt} />
                <div class='overlay'>
                    <div class='actions-container'>
                        <div class='actions'>
                            <button class='btn' on:click={onOpenImage}>Open</button>
                            <button class='btn' on:click={onOpenInGoogle}>Open in Google</button>
                            <button class='btn' on:click={onOpenWebsite}>Open Website</button>
                        </div>
                    </div>
                    <div class='img-size'>{image.width}x{image.height}</div>
                </div>
            </div>
            <div class='img-info'>
                <a class='site' href={image.url} target='_blank' title={image.site}>
                    {image.site}
                </a>
                <span class='title' title={image.title}>{image.title}</span>
            </div>
        </div>
    );
};

export default ImageCard;
