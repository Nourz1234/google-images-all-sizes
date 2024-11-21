
logInfo("Started!");
GM_addStyle(getFile("styles.css"));
const observer = new MutationObserver(addButtons);
observer.observe(document.body, { attributes: true, subtree: true });



function getPreviewImageUrl(source: HTMLElement) {
    const imgs = source.closest("[data-tbnid]")
        ?.querySelectorAll<HTMLImageElement>("a > img");
    return Array.from(imgs || []).find(isElementVisible)?.src;
}

function getImageDetails(source: HTMLElement) {
    const container = source.closest<HTMLElement>('div[data-sid]');
    if (!container) {
        throw new Error("Failed to find image container");
    }

    const query = container.dataset.query;
    const tbnId = container.dataset.sid;
    if (!tbnId) {
        throw new Error("Failed to fetch image tbn id");
    }
    const docId = document.querySelector<HTMLElement>(`[data-docid="${tbnId}"]`)?.dataset.refDocid

    return { query, docId, tbnId };
}

async function getAllSizesForImage(source: HTMLElement): Promise<ImageInfo[]> {
    const { query, docId, tbnId } = getImageDetails(source);

    const url = new URL('/search', window.location.href);
    url.searchParams.append("q", query || "");
    url.searchParams.append("tbm", "isch");
    url.searchParams.append("docid", docId || "");
    url.searchParams.append("tbnid", tbnId);
    url.searchParams.append("tbs", "simg:m00");

    // logInfo(url.href);

    const response = await GM.xmlHttpRequest({
        method: "GET",
        url: url.href,
        headers: {
            "User-Agent": "Mozilla/5.0 (Android 7.0; Mobile; rv:60.0) Gecko/60.0 Firefox/60.0", // important!
        }
    });

    const doc = createDocumentFromHTML(response.responseText);

    return Array.from(doc.querySelectorAll<HTMLElement>("[data-docid]")).map(
        elem => {
            const img = elem.querySelector("img")!;
            return {
                docId: elem.dataset.docid!,
                tbnId: elem.dataset.tbnid!,
                width: elem.dataset.ow!,
                height: elem.dataset.oh!,
                src: elem.dataset.ou!,
                previewSrc: img.dataset.src || img.src,
                alt: img.alt,
                site: elem.dataset.st!,
                url: elem.dataset.ru!,
                title: elem.dataset.pt!,
            };
        }
    );
}

function addButtons() {
    let btnBars = document.querySelectorAll<HTMLElement>('div[class="HJRshd"]');
    for (let btnBar of btnBars) {
        const btnOpenImageInFullSize = btnBar.querySelector<HTMLAnchorElement>('#gias_fullSize');
        const btnViewAllSizes = btnBar.querySelector<HTMLAnchorElement>('#gias_allSizes');
        if (btnOpenImageInFullSize !== null || btnViewAllSizes !== null)
            return;

        btnBar.insertAdjacentElement('afterbegin', renderMainButtons());
    }
}

function showImagesModal(images: ImageInfo[]) {
    document.body.appendChild(renderImagesModal(images));
}

async function openImage(image: ImageInfo, doNotOpenExternalWebsites: boolean) {
    logInfo("openImage", image);
    let response = await GM.xmlHttpRequest({
        method: 'HEAD',
        url: image.src,
    });

    const isImage = response.responseHeaders.toLowerCase().includes("content-type: image/");
    if (!isImage) {
        window.open(doNotOpenExternalWebsites ? image.previewSrc : image.src, "_blank");
        return;
    }

    response = await GM.xmlHttpRequest({
        method: 'GET',
        url: image.src,
        responseType: "blob",
    });

    window.open(URL.createObjectURL(response.response), "_blank");
}