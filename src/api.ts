import type { ImageInfo } from './types';

import { createDocumentFromHTML, isElementVisible } from '@cleansimple/utils-js';

function getImagePreviewUrl(source: HTMLElement) {
    const imgs = source.closest('c-wiz')
        ?.querySelectorAll<HTMLImageElement>('a > img');
    const img = Array.from(imgs ?? []).find(isElementVisible);
    if (!img) {
        throw new Error('Failed to find image preview');
    }
    return img.src;
}

async function getImageAllSizes(
    query: string | null,
    tbnId: string,
    docId: string | null,
): Promise<ImageInfo[]> {
    const url = new URL('/search', window.location.href);
    url.searchParams.append('q', query ?? '');
    url.searchParams.append('tbm', 'isch');
    url.searchParams.append('docid', docId ?? '');
    url.searchParams.append('tbnid', tbnId);
    url.searchParams.append('tbs', 'simg:m00');

    // logInfo(url.href);

    const response = await GM.xmlHttpRequest({
        method: 'GET',
        url: url.href,
        headers: {
            'User-Agent': 'Mozilla/5.0 (Android 7.0; Mobile; rv:60.0) Gecko/60.0 Firefox/60.0', // important!
        },
    });

    const doc = createDocumentFromHTML(response.responseText);

    return Array.from(doc.querySelectorAll<HTMLElement>('[data-docid]')).map(
        elem => {
            const img = elem.querySelector('img')!;
            return {
                docId: elem.dataset['docid']!,
                tbnId: elem.dataset['tbnid']!,
                width: elem.dataset['ow']!,
                height: elem.dataset['oh']!,
                src: elem.dataset['ou']!,
                previewSrc: img.dataset['src'] ?? img.src,
                alt: img.alt,
                site: elem.dataset['st']!,
                url: elem.dataset['ru']!,
                title: elem.dataset['pt']!,
            };
        },
    );
}

async function getImageAllSizesForCurrentImage(): Promise<ImageInfo[]> {
    const canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
        throw new Error('Failed to find image canonical link');
    }

    const url = new URL(canonicalLink.href, window.location.href);
    url.searchParams.get('tbnid');

    const tbnId = url.searchParams.get('tbnid');
    const docId = url.searchParams.get('docid');
    if (!tbnId) {
        throw new Error('Failed to find image tbn id');
    }
    const query = document.querySelector<HTMLInputElement>('input[name="q"]')?.value ?? null;

    // const { query, tbnId, docId } = { query: '', tbnId: '9H7C8-5tgxNa8M', docId: '' }; // for testing

    return getImageAllSizes(query, tbnId, docId);
}

export default {
    getImagePreviewUrl,
    getImageAllSizes,
    getImageAllSizesForCurrentImage,
};
