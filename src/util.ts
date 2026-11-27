import type { ImageInfo } from './types';

import pkg from '~/package.json';

export const logInfo: typeof console.info = console.info.bind(null, `[${pkg.displayName}]`);

export const logError: typeof console.error = console.error.bind(null, `[${pkg.displayName}]`);

export function showMsg(message?: string) {
    window.alert(`[${pkg.displayName}]:\n${message}`);
}

export function handleError(...data: unknown[]) {
    logError(...data);
    showMsg('An unhandled error occurred.\nCheck the console for details.');
}

export async function openImage(image: ImageInfo, doNotOpenExternalWebsites: boolean) {
    // logInfo('openImage', image);

    const headResponse = await GM.xmlHttpRequest({
        method: 'HEAD',
        url: image.src,
        onerror: () => {
            logInfo('An error occurred while trying to open the image.');
        },
    });

    const isImage = headResponse.responseHeaders.toLowerCase().includes('content-type: image/');
    if (isImage) {
        const response = await GM.xmlHttpRequest({
            method: 'GET',
            url: image.src,
            responseType: 'blob',
        });

        window.open(URL.createObjectURL(response.response as Blob), '_blank');
    }
    else {
        window.open(doNotOpenExternalWebsites ? image.previewSrc : image.src, '_blank');
    }
}
