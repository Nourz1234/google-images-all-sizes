declare interface ImageInfo {
    docId: string;
    tbnId: string;
    width: string;
    height: string;
    src: string;
    alt: string;
    previewSrc: string;
    site: string;
    url: string;
    title: string;
}

declare function getFile(name: string): string;
