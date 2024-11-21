interface ImagesModalContext {
    doNotOpenExternalWebsites: boolean;
}

function renderMainButtons() {

    function onViewFullSize(this: HTMLButtonElement) {
        let imgUrl = getPreviewImageUrl(this);
        if (imgUrl !== null)
            window.open(imgUrl, '_blank');
    }

    async function onViewAllSizes(this: HTMLButtonElement) {
        this.classList.add("loading");
        this.disabled = true;

        try {
            const images = await getAllSizesForImage(this);
            // logInfo(images);
            showImagesModal(images);

            this.disabled = false;
        }
        catch (e) {
            handleError(e);
        }
        finally {
            this.classList.remove("loading");
        }
    }

    return (
        <div style={{ display: 'flex', gap: "1em" }}>
            <button id="gias_fullSize" className="btn" onclick={onViewFullSize}>Full Size</button>
            <button id="gias_allSizes" className="btn" onclick={onViewAllSizes}>All Sizes</button>
        </div>
    );
}

function renderImagesModal(images: ImageInfo[]) {
    const context = {
        doNotOpenExternalWebsites: true,
    };

    logInfo(images);

    const modal: HTMLElement = (
        <div className="gias-modal" onclick={function (this: HTMLElement, e) { // handle click outside modal
            if (e.target == this)
                this.remove();
        }}>
            <div className="modal-content">
                <div className="modal-head">
                    <div className="title">All Sizes</div>

                    <label
                        title="If the full size image link does not lead to an actual image then open the preview image instead of opening an external website."
                        htmlFor="doNotOpenExternalWebsites">
                        <input id="doNotOpenExternalWebsites" name="doNotOpenExternalWebsites" type="checkbox"
                            checked={context.doNotOpenExternalWebsites}
                            onchange={(e) => context.doNotOpenExternalWebsites = (e.target as HTMLInputElement).checked}

                        />
                        Don't open external websites
                    </label>

                    <button className="close" type="button" onclick={function (this: HTMLElement) {
                        this.closest(".gias-modal")?.remove();
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24">
                            <path d="M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z"></path>
                        </svg>
                    </button>
                </div>
                <div className="modal-body">
                    <div className="img-panel">
                        {images.length && images.map(img => renderImage(img, context))}
                        {!images.length &&
                            <div>
                                No images found.
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
    return modal;
}

function renderImage(image: ImageInfo, context: ImagesModalContext) {

    async function onOpenImage(this: HTMLButtonElement) {
        this.classList.add("loading");
        this.disabled = true;

        try {
            await openImage(image, context.doNotOpenExternalWebsites);
        }
        catch (error) {
            logError("Error opening image", error);
            window.open(image.src, "_blank");
        }
        finally {
            this.classList.remove("loading");
            this.disabled = false;
        }
    }

    function onOpenInGoogle(this: HTMLElement) {
        const url = new URL("/imgres", window.location.href);
        // url.searchParams.set("q", "");
        // url.searchParams.set("imgurl", image.src);
        url.searchParams.set("imgrefurl", image.url);
        url.searchParams.set("docid", image.docId);
        url.searchParams.set("tbnid", image.tbnId);
        // url.searchParams.set("w", image.width);
        // url.searchParams.set("h", image.height);

        window.open(url.href, "_blank");
    }

    function openWebsite() {
        window.open(image.url, "_blank");
    }

    return (
        <div className="img-container">
            <div className="img">
                <img loading="lazy"
                    src={image.previewSrc}
                    alt={image.alt}
                />
                <div className="overlay">
                    <div className="actions-container">
                        <div className="actions">
                            <button className="btn" onclick={onOpenImage}>Open</button>
                            <button className="btn" onclick={onOpenInGoogle}>Open in Google</button>
                            <button className="btn" onclick={openWebsite}>Open Website</button>
                        </div>
                    </div>
                    <div className="img-size">{image.width}x{image.height}</div>
                </div>
            </div>
            <div className="img-info">
                <a className="site" href={image.url} target="_blank" title={image.site}>{image.site}</a>
                <span className="title" title={image.title}>{image.title}</span>
            </div>
        </div>
    );
}
