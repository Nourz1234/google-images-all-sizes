// ==UserScript==
// @name               Google Images All Sizes
// @description        A Userscript that adds 'All Sizes' button to google images.
// @version            1.13.0
// @author             Nour Nasser <nours02345@gmail.com>
// @license            MIT
// @namespace          https://github.com/Nourz1234
// @connect            *
// @match              *://www.google.com/search*udm=2*
// @match              *://www.google.com/search*tbm=isch*
// @match              *://www.google.com/imgres*
// @icon               https://www.google.com/s2/favicons?sz=64&domain=google.com
// @run-at             document-end
// @grant              GM.xmlHttpRequest
// @grant              GM_addStyle
// @grant              GM_getValue
// @grant              GM_setValue
// @updateURL          https://raw.githubusercontent.com/Nourz1234/google-images-all-sizes/master/dist/google-images-all-sizes.js
// @downloadURL        https://raw.githubusercontent.com/Nourz1234/google-images-all-sizes/master/dist/google-images-all-sizes.js
// @supportURL         https://github.com/Nourz1234/google-images-all-sizes/issues
// ==/UserScript==

var GoogleImagesAllSizes = (function (exports) {
    'use strict';

    var version = "1.13.0";
    var displayName = "Google Images All Sizes";
    var homepage = "https://github.com/Nourz1234/google-images-all-sizes#readme";
    var pkg = {
      version: version,
      displayName: displayName,
      homepage: homepage};

    var styles = `/* variables */
:root {
    --clr-text-light: #e4e4e4;
    --clr-text-dark: #242424;

    /* Support for light mode? What is this? Did I really need to add this? */
    --clr-background: white;
    --clr-background2: lightgray;
    --clr-background-disabled: #424242;
    --clr-border: #cfcfcf;
    --clr-text: var(--clr-text-dark);
    --clr-text-disabled: #6e6e6e;
    --clr-gray-text: #9e9e9e;
    --clr-accent: #0060df;
    @media (prefers-color-scheme: dark) {
        --clr-background: #1f1f1f;
        --clr-background2: #292929;
        /* --clr-background-disabled: #424242; */
        --clr-border: #3f3f3f;
        --clr-text: var(--clr-text-light);
        /* --clr-text-disabled: #6e6e6e; */
        /* --clr-gray-text: #9e9e9e; */
        /* --clr-accent: #0060df; */
    }

    --img-height: 200px;
    --img-min-width: 100px;
    --img-max-width: 356px;
    --gap: 0.5em;

    /* use system accent color if available */
    @supports (color: AccentColor) {
        --clr-accent: AccentColor;
    }
}

/* The Modal (background) */
.gias-modal {
    all: revert;

    position: fixed;
    display: flex;
    flex-flow: row;
    justify-content: center;
    left: 0;
    top: 0;
    width: 100vw;
    height: 100vh;
    z-index: 10000;
    background: rgba(0, 0, 0, 0.6);

    font-family: Arial;
    font-size: medium;
    accent-color: var(--clr-accent);
    color: var(--clr-text);

    * {
        transition: all 0.3s ease-out;
    }

    a {
        color: var(--clr-gray-text);
    }

    /* Modal Content */
    .modal-content {
        background: var(--clr-background);
        border: 1px solid var(--clr-border);
        border-radius: 1em;
        margin: 3em;
        padding: var(--gap);
        display: flex;
        flex-flow: column;
    }

    /* Modal Header */
    .modal-head {
        display: flex;
        flex-flow: row;
        justify-content: space-between;
        align-items: center;
        gap: 3em;
        border: 0;
        border-bottom: 1px solid var(--clr-border);

        .title {
            font-size: large;
            margin-left: 0.3em;
        }
    }

    /* Modal Body */
    .modal-body {
        display: flex;
        justify-content: center;
        overflow: auto;
        padding-top: 1em;
    }

    .img-panel {
        display: flex;
        flex-flow: row;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--gap);
    }

    .img-container {
        display: flex;
        flex-flow: column;
        gap: var(--gap);
    }

    .img {
        min-width: var(--img-min-width);
        max-width: var(--img-max-width);
        height: var(--img-height);
        border-radius: 1em;
        overflow: hidden;
        display: flex;
        flex-flow: column;
        justify-content: center;
        background: var(--clr-background2);
        position: relative;
        filter: drop-shadow(0px 2px 5px black);

        img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
    }

    .overlay {
        position: absolute;
        width: 100%;
        height: 100%;

        display: flex;
        flex-flow: column;
    }

    .actions-container {
        display: flex;
        flex-flow: column;
        justify-content: center;
        align-items: center;

        flex-grow: 1;

        opacity: 0;
        background: rgba(0, 0, 0, 0.6);
    }

    .actions-container:hover {
        opacity: 1;
    }

    .actions {
        display: flex;
        flex-flow: column;
        width: max-content;

        gap: var(--gap);
    }

    .img-size {
        text-align: center;
        color: var(--clr-text-light);
        background: rgba(0, 0, 0, 0.6);
    }

    .img-info {
        display: flex;
        flex-flow: column;
        /* start at 0 */
        width: 0px;
        /* grow to fill available space (i don't know how it works, but it does ¯\\_(ツ)_/¯) */
        min-width: 100%;

        white-space: nowrap;

        .site,
        .title {
            overflow: hidden;
            text-overflow: ellipsis;
            font-size: small;
        }

        .site {
            text-decoration: none;
        }

        .site:hover {
            text-decoration: underline;
        }
    }

    .close {
        align-self: flex-start;
        fill: var(--clr-gray-text);
        border: none;
        background: none;
        cursor: pointer;
    }

    .close:hover {
        filter: brightness(125%);
    }

    .gap {
        gap: var(--gap);
    }

    .d-flex {
        display: flex;
        align-items: center;
    }

    .flex-column {
        flex-direction: column;
    }

    .align-self-center {
        align-self: center;
    }
}

.btn {
    text-decoration: none;
    color: var(--clr-text-light);
    background: var(--clr-accent);
    padding: 0.5em;
    box-sizing: border-box;
    border: none;
    border-radius: 1em;
    flex-grow: 1;
    cursor: pointer;
    /* overflow: hidden; */
    position: relative;
}

.btn:hover {
    filter: brightness(125%);
}

.btn:disabled {
    background: var(--clr-background-disabled);
    color: var(--clr-text-disabled);
    pointer-events: none;
}

.loading::before {
    content: "";
    position: absolute;
    pointer-events: none;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    aspect-ratio: 1;
    height: 25px;
    width: auto;

    background: var(--clr-background);
    border-radius: 50%;
}

.loading::after {
    content: "";
    position: absolute;
    pointer-events: none;
    top: 50%;
    left: 50%;
    aspect-ratio: 1;
    height: 25px;
    width: auto;

    box-sizing: border-box;
    border: 4px solid transparent;
    border-top: 4px solid var(--clr-accent);
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: translate(-50%, -50%) rotate(0deg);
    }

    100% {
        transform: translate(-50%, -50%) rotate(360deg);
    }
}
`;

    const Fragment$1 = 'Fragment';

    function jsx(type, props) {
        return { type, props };
    }

    let _LifecycleContext = null;
    function setLifecycleContext(lifecycleContext) {
        _LifecycleContext = lifecycleContext;
    }
    function defineRef(ref) {
        if (!_LifecycleContext) {
            throw new Error('defineRef can only be called inside a functional component');
        }
        _LifecycleContext.ref = ref;
    }
    function cleanupVNode(vNode) {
        let child = vNode.firstChild;
        while (child) {
            cleanupVNode(child);
            child = child.next;
        }
        vNode.cleanup();
    }

    const RefValue = Symbol('RefValue');
    class RefImpl {
        [RefValue] = null;
        get current() {
            return this[RefValue];
        }
    }
    function ref() {
        return new RefImpl();
    }

    const Fragment = 'Fragment';

    const XMLNamespaces = {
        'svg': 'http://www.w3.org/2000/svg',
        'xhtml': 'http://www.w3.org/1999/xhtml',
    };
    function splitNamespace(tagNS) {
        const [ns, tag] = tagNS.split(':', 2);
        if (ns in XMLNamespaces) {
            return [XMLNamespaces[ns], tag];
        }
        else {
            throw new Error('Invalid namespace');
        }
    }
    function isReadonlyProp(obj, key) {
        let currentObj = obj;
        while (currentObj !== null) {
            const desc = Object.getOwnPropertyDescriptor(currentObj, key);
            if (desc) {
                return desc.writable === false || desc.set === undefined;
            }
            currentObj = Object.getPrototypeOf(currentObj);
        }
        return true;
    }
    function isObject(value) {
        return typeof value === 'object'
            && value !== null
            && Object.getPrototypeOf(value) === Object.prototype;
    }

    document.createDocumentFragment();
    const _HandledEvents = new Map();
    function setProps(elem, props) {
        const subscriptions = [];
        // handle class prop early so it doesn't overwrite class:* props
        if ('class' in props) {
            elem.className = props['class'];
        }
        for (const key in props) {
            if (key === 'class' || key === 'children') {
                continue;
            }
            const value = props[key];
            if (key === 'ref') {
                if (value instanceof RefImpl) {
                    value[RefValue] = elem;
                    subscriptions.push({
                        unsubscribe: () => {
                            value[RefValue] = null;
                        },
                    });
                }
            }
            else if (key === 'style') {
                if (isObject(value)) {
                    Object.assign(elem.style, value);
                }
                else if (typeof value === 'string') {
                    elem.setAttribute('style', value);
                }
                else {
                    throw new Error("Invalid value type for 'style' prop.");
                }
            }
            else if (key === 'dataset') {
                if (!isObject(value)) {
                    throw new Error('Dataset value must be an object');
                }
                Object.assign(elem.dataset, value);
            }
            else if (key.startsWith('class:')) {
                const className = key.slice(6);
                {
                    elem.classList.toggle(className, value);
                }
            }
            else if (key.startsWith('on:')) {
                const event = key.slice(3);
                let eventKey = _HandledEvents.get(event);
                if (!eventKey) {
                    eventKey = Symbol(event);
                    _HandledEvents.set(event, eventKey);
                    document.addEventListener(event, globalEventHandler);
                }
                elem[eventKey] = value;
            }
            else if (key in elem && !isReadonlyProp(elem, key)) {
                {
                    elem[key] = value;
                }
            }
            else {
                if (key.includes(':')) {
                    elem.setAttributeNS(splitNamespace(key)[0], key, value);
                }
                else {
                    elem.setAttribute(key, value);
                }
            }
        }
        return subscriptions.length === 0 ? null : subscriptions;
    }
    function globalEventHandler(evt) {
        const key = _HandledEvents.get(evt.type);
        let node = evt.target;
        while (node) {
            const handler = node[key];
            if (handler) {
                return handler.call(node, evt);
            }
            node = node.parentNode;
        }
    }

    let _callbacks = [];
    let _scheduled = false;
    function nextTick(callback) {
        _callbacks.push(callback);
        if (_scheduled)
            return;
        _scheduled = true;
        queueMicrotask(flushNextTickCallbacks);
    }
    function flushNextTickCallbacks() {
        const callbacks = _callbacks;
        _callbacks = [];
        _scheduled = false;
        const n = callbacks.length;
        for (let i = 0; i < n; ++i) {
            runAsync(callbacks[i]);
        }
    }
    function runAsync(action) {
        try {
            const result = action();
            if (result instanceof Promise) {
                result.catch(err => console.error(err));
            }
        }
        catch (err) {
            console.error(err);
        }
    }

    const _lifecycleContext = {
        ref: null,
        subscriptions: null,
        onMountCallback: null,
        onCleanupCallback: null,
    };
    const _renderedRoots = [];
    function render(root, jsxNode) {
        const vNode = new VNodeRoot();
        const children = renderJSX(jsxNode, vNode);
        _renderedRoots.push(vNode);
        root.append(...children);
        return {
            dispose: () => {
                const index = _renderedRoots.indexOf(vNode);
                if (index === -1)
                    return;
                cleanupVNode(vNode);
                for (const child of children) {
                    root.removeChild(child);
                }
                _renderedRoots.splice(index, 1);
            },
        };
    }
    function renderJSX(jsxNode, parent, domNodes = []) {
        const nodes = [jsxNode];
        while (nodes.length > 0) {
            const node = nodes.shift();
            // skip null, undefined and boolean
            if (node == null || typeof node === 'boolean') {
                continue;
            }
            // render strings
            else if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint') {
                const textNode = document.createTextNode(String(node));
                domNodes.push(textNode);
            }
            // render signals
            else if (Array.isArray(node)) {
                nodes.unshift(...node);
            }
            else if ('type' in node) {
                // flatten fragments
                if (node.type === Fragment) {
                    if (Array.isArray(node.props.children)) {
                        nodes.unshift(...node.props.children);
                    }
                    else {
                        nodes.unshift(node.props.children);
                    }
                }
                // render DOM elements
                else if (typeof node.type === 'string') {
                    const hasNS = node.type.includes(':');
                    const domElement = hasNS
                        ? document.createElementNS(...splitNamespace(node.type))
                        : document.createElement(node.type);
                    const subscriptions = setProps(domElement, node.props);
                    if (subscriptions) {
                        parent.registerSubscriptions(subscriptions);
                    }
                    const children = renderJSX(node.props.children, parent);
                    domElement.append(...children);
                    domNodes.push(domElement);
                }
                // render components
                else {
                    {
                        // render functional components
                        setLifecycleContext(_lifecycleContext);
                        const jsxNode = node.type(node.props, { defineRef });
                        setLifecycleContext(null);
                        const vNode = new VNodeFunctionalComponent(node.props, _lifecycleContext);
                        appendVNodeChild(parent, vNode);
                        // reset the lifecycle context
                        _lifecycleContext.ref = null;
                        _lifecycleContext.subscriptions = null;
                        _lifecycleContext.onMountCallback = null;
                        _lifecycleContext.onCleanupCallback = null;
                        renderJSX(jsxNode, vNode, domNodes);
                    }
                }
            }
            else {
                throw new Error('Invalid JSX node');
            }
        }
        return domNodes;
    }
    function appendVNodeChild(parent, vNode) {
        if (parent.lastChild) {
            parent.lastChild.next = vNode;
            parent.lastChild = vNode;
        }
        else {
            parent.firstChild = parent.lastChild = vNode;
        }
    }
    class VNodeBase {
        firstChild = null;
        lastChild = null;
        next = null;
    }
    class VNodeRoot extends VNodeBase {
        _subscriptions = null;
        registerSubscriptions(subscriptions) {
            this._subscriptions ??= [];
            this._subscriptions.push(...subscriptions);
        }
        cleanup() {
            if (this._subscriptions) {
                const n = this._subscriptions.length;
                for (let i = 0; i < n; ++i) {
                    this._subscriptions[i].unsubscribe();
                }
                this._subscriptions = null;
            }
        }
    }
    class VNodeFunctionalComponent extends VNodeRoot {
        _ref;
        _refProp = null;
        _onCleanupCallback;
        constructor(props, lifecycleContext) {
            super();
            this._ref = lifecycleContext.ref;
            this._onCleanupCallback = lifecycleContext.onCleanupCallback;
            if (lifecycleContext.subscriptions) {
                this.registerSubscriptions(lifecycleContext.subscriptions);
            }
            if (props.ref instanceof RefImpl) {
                this._refProp = props.ref;
                this._refProp[RefValue] = this._ref;
            }
            if (lifecycleContext.onMountCallback) {
                nextTick(lifecycleContext.onMountCallback);
            }
        }
        cleanup() {
            super.cleanup();
            this._onCleanupCallback?.();
            if (this._refProp) {
                this._refProp[RefValue] = null;
            }
        }
    }

    const logInfo = console.info.bind(null, `[${pkg.displayName}]`);
    const logError = console.error.bind(null, `[${pkg.displayName}]`);
    function showMsg(message) {
        window.alert(`[${pkg.displayName}]:\n${message}`);
    }
    function handleError(...data) {
        logError(...data);
        showMsg('An unhandled error occurred.\nCheck the console for details.');
    }
    async function openImage(image, doNotOpenExternalWebsites) {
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
            window.open(URL.createObjectURL(response.response), '_blank');
        }
        else {
            window.open(doNotOpenExternalWebsites ? image.previewSrc : image.src, '_blank');
        }
    }

    const ImageCard = ({ image, context }) => {
        async function onOpenImage() {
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
        function onOpenInGoogle() {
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
        return (jsx("div", { class: 'img-container', children: [jsx("div", { class: 'img', children: [jsx("img", { loading: 'lazy', src: image.previewSrc, alt: image.alt }), jsx("div", { class: 'overlay', children: [jsx("div", { class: 'actions-container', children: jsx("div", { class: 'actions', children: [jsx("button", { class: 'btn', "on:click": onOpenImage, children: "Open" }), jsx("button", { class: 'btn', "on:click": onOpenInGoogle, children: "Open in Google" }), jsx("button", { class: 'btn', "on:click": onOpenWebsite, children: "Open Website" })] }) }), jsx("div", { class: 'img-size', children: [image.width, "x", image.height] })] })] }), jsx("div", { class: 'img-info', children: [jsx("a", { class: 'site', href: image.url, target: '_blank', title: image.site, children: image.site }), jsx("span", { class: 'title', title: image.title, children: image.title })] })] }));
    };

    const ImagesModal = ({ images }) => {
        const context = {
            doNotOpenExternalWebsites: true,
        };
        const modalRef = ref();
        function handleClose() {
            modalRef.current?.remove();
        }
        return (jsx("div", { ref: modalRef, class: 'gias-modal', "on:click": function (e) {
                if (e.target == this) {
                    handleClose();
                }
            }, children: jsx("div", { class: 'modal-content', children: [jsx("div", { class: 'modal-head', children: [jsx("div", { class: 'title', children: "All Sizes" }), jsx("label", { title: 'If the full size image link does not lead to an actual image then open the preview image instead of opening an external website.', htmlFor: 'doNotOpenExternalWebsites', children: [jsx("input", { id: 'doNotOpenExternalWebsites', name: 'doNotOpenExternalWebsites', type: 'checkbox', checked: context.doNotOpenExternalWebsites, "on:change": (e) => context.doNotOpenExternalWebsites =
                                            e.target.checked }), "Don't open external websites"] }), jsx("button", { class: 'close', type: 'button', "on:click": handleClose, children: jsx("svg:svg", { width: '24', height: '24', viewBox: '0 0 24 24', children: jsx("svg:path", { d: 'M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z' }) }) })] }), jsx("div", { class: 'modal-body', children: jsx("div", { class: 'img-panel', children: [images.length
                                    && images.map(img => jsx(ImageCard, { image: img, context: context })), !images.length
                                    && (jsx("div", { children: "No images found." }))] }) })] }) }));
    };

    function isElementVisible(elem) {
        if (elem.offsetParent === null || elem.ariaHidden === 'true') {
            return false;
        }
        const rect = elem.getBoundingClientRect();
        if (rect.width === 0 || rect.height == 0) {
            return false;
        }
        // advanced logic to check if the element is within the document's scrollable area.
        const docElem = document.documentElement;
        const scrollableWidth = Math.max(docElem.scrollWidth, document.body.scrollWidth);
        const scrollableHeight = Math.max(docElem.scrollHeight, document.body.scrollHeight);
        const left = rect.left + window.pageXOffset;
        const top = rect.top + window.pageYOffset;
        return !(left + rect.width < 0
            || top + rect.height < 0
            || left > scrollableWidth
            || top > scrollableHeight);
    }
    function createDocumentFromHTML(html) {
        const doc = document.implementation.createHTMLDocument('');
        doc.open();
        doc.write(html);
        doc.close();
        return doc;
    }

    function getImagePreviewUrl(source) {
        const imgs = source.closest('c-wiz')
            ?.querySelectorAll('a > img');
        const img = Array.from(imgs ?? []).find(isElementVisible);
        if (!img) {
            throw new Error('Failed to find image preview');
        }
        return img.src;
    }
    async function getImageAllSizes(query, tbnId, docId) {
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
        return Array.from(doc.querySelectorAll('[data-docid]')).map(elem => {
            const img = elem.querySelector('img');
            return {
                docId: elem.dataset['docid'],
                tbnId: elem.dataset['tbnid'],
                width: elem.dataset['ow'],
                height: elem.dataset['oh'],
                src: elem.dataset['ou'],
                previewSrc: img.dataset['src'] ?? img.src,
                alt: img.alt,
                site: elem.dataset['st'],
                url: elem.dataset['ru'],
                title: elem.dataset['pt'],
            };
        });
    }
    async function getImageAllSizesForCurrentImage() {
        const canonicalLink = document.head.querySelector('link[rel="canonical"]');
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
        const query = document.querySelector('input[name="q"]')?.value ?? null;
        // const { query, tbnId, docId } = { query: '', tbnId: '9H7C8-5tgxNa8M', docId: '' }; // for testing
        return getImageAllSizes(query, tbnId, docId);
    }
    var api = {
        getImagePreviewUrl,
        getImageAllSizes,
        getImageAllSizesForCurrentImage,
    };

    const MainButtons = () => {
        function onViewFullSize() {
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
        async function onViewAllSizes() {
            this.classList.add('loading');
            this.disabled = true;
            try {
                const images = await api.getImageAllSizesForCurrentImage();
                render(document.body, jsx(ImagesModal, { images: images }));
                this.disabled = false;
            }
            catch (error) {
                handleError(error);
            }
            finally {
                this.classList.remove('loading');
            }
        }
        return (jsx(Fragment$1, { children: [jsx("button", { id: 'gias_fullSize', class: 'btn', "on:click": onViewFullSize, children: "Full Size" }), jsx("button", { id: 'gias_allSizes', class: 'btn', "on:click": onViewAllSizes, children: "All Sizes" })] }));
    };

    const NewVersionMessage = () => {
        const modalRef = ref();
        function handleClose() {
            modalRef.current?.remove();
        }
        return (jsx("div", { ref: modalRef, class: 'gias-modal', "on:click": function (e) {
                if (e.target == this) {
                    handleClose();
                }
            }, children: jsx("div", { class: 'modal-content align-self-center', children: [jsx("div", { class: 'modal-head', children: [jsx("div", { class: 'title', children: pkg.displayName }), jsx("button", { class: 'close', type: 'button', "on:click": handleClose, children: jsx("svg:svg", { width: '24', height: '24', viewBox: '0 0 24 24', children: jsx("svg:path", { d: 'M 4.9902344 3.9902344 A 1.0001 1.0001 0 0 0 4.2929688 5.7070312 L 10.585938 12 L 4.2929688 18.292969 A 1.0001 1.0001 0 1 0 5.7070312 19.707031 L 12 13.414062 L 18.292969 19.707031 A 1.0001 1.0001 0 1 0 19.707031 18.292969 L 13.414062 12 L 19.707031 5.7070312 A 1.0001 1.0001 0 0 0 18.980469 3.9902344 A 1.0001 1.0001 0 0 0 18.292969 4.2929688 L 12 10.585938 L 5.7070312 4.2929688 A 1.0001 1.0001 0 0 0 4.9902344 3.9902344 z' }) }) })] }), jsx("div", { class: 'modal-body', children: jsx("div", { class: 'd-flex flex-column gap', children: [jsx("span", { children: "The script has been installed/updated successfully!" }), jsx("span", { children: ["Check the script's", ' ', jsx("a", { href: pkg.homepage, target: '_blank', children: "Github page" }), ' ', "to see if anything has changed."] }), jsx("span", { children: "Enjoy!" }), jsx("button", { class: 'btn', style: 'width: 5em', "on:click": handleClose, children: "Ok" })] }) })] }) }));
    };

    function addMainButtons() {
        const imgSections = document.querySelectorAll('[data-ved][data-hveid][data-tolns]');
        for (const imgSection of imgSections) {
            const btnOpenImageInFullSize = imgSection.parentElement?.querySelector('#gias_fullSize');
            const btnViewAllSizes = imgSection.parentElement?.querySelector('#gias_allSizes');
            if (btnOpenImageInFullSize !== null || btnViewAllSizes !== null) {
                return;
            }
            const container = document.createElement('div');
            container.style.display = 'flex';
            container.style.gap = '1em';
            container.style.margin = '1em 1em 0 1em';
            render(container, jsx(MainButtons, {}));
            imgSection.insertAdjacentElement('afterend', container);
        }
    }
    function showNewVersionMessage() {
        render(document.body, jsx(NewVersionMessage, {}));
    }
    function showImagesModal(images) {
        // logInfo(images);
        render(document.body, jsx(ImagesModal, { images: images }));
    }

    logInfo('Started!');
    async function main() {
        try {
            await GM.addStyle(styles);
            const observer = new MutationObserver(addMainButtons);
            observer.observe(document.body, { attributes: true, subtree: true });
        }
        catch (e) {
            logError(e);
        }
        const prevVersion = await GM.getValue('version');
        if (pkg.version != prevVersion) {
            await GM.setValue('version', pkg.version);
            showNewVersionMessage();
        }
    }
    void main();

    exports.showImagesModal = showImagesModal;

    return exports;

})({});
