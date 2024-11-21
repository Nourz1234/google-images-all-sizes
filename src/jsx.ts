interface SpecialProps {
    style?: Partial<CSSStyleDeclaration>;
    dataset?: DOMStringMap;
}

type DOMProps<T extends Element> = Partial<NonReadonlyNonFunctionProps<T>> & SpecialProps;
// no validation for svg props for now.
type SVGProps<T extends SVGElement> = Partial<NonReadonlyNonFunctionProps<T>>
    & SpecialProps
    & { [K: string]: string };

namespace JSX {
    type JSXElement<T extends HTMLElement | SVGElement> =
        T extends HTMLElement ? DOMProps<T>
        : T extends SVGElement ? SVGProps<T>
        : never;

    type HTMLElements = {
        [Key in keyof HTMLElementTagNameMap]: JSXElement<HTMLElementTagNameMap[Key]>;
    };

    type SVGElements = {
        [Key in keyof SVGElementTagNameMap]: JSXElement<SVGElementTagNameMap[Key]>;
    }

    export type IntrinsicElements = HTMLElements & SVGElements;
}

const SVGTags = {
    animate: null,
    circle: null,
    clipPath: null,
    defs: null,
    desc: null,
    ellipse: null,
    feBlend: null,
    feColorMatrix: null,
    feComponentTransfer: null,
    feComposite: null,
    feConvolveMatrix: null,
    feDiffuseLighting: null,
    feDisplacementMap: null,
    feDistantLight: null,
    feFlood: null,
    feFuncA: null,
    feFuncB: null,
    feFuncG: null,
    feFuncR: null,
    feGaussianBlur: null,
    feImage: null,
    feMerge: null,
    feMergeNode: null,
    feMorphology: null,
    feOffset: null,
    fePointLight: null,
    feSpecularLighting: null,
    feSpotLight: null,
    feTile: null,
    feTurbulence: null,
    filter: null,
    foreignObject: null,
    g: null,
    image: null,
    line: null,
    linearGradient: null,
    marker: null,
    mask: null,
    metadata: null,
    path: null,
    pattern: null,
    polygon: null,
    polyline: null,
    radialGradient: null,
    rect: null,
    stop: null,
    svg: null,
    switch: null,
    symbol: null,
    text: null,
    textPath: null,
    tspan: null,
    use: null,
    view: null,
}

function createElement<K extends keyof HTMLElementTagNameMap, T extends HTMLElementTagNameMap[K]>(
    tag: K, props?: DOMProps<T> | null, ...children: any[]
): T;
function createElement<K extends keyof SVGElementTagNameMap, T extends SVGElementTagNameMap[K]>(
    tag: K, props?: SVGProps<T> | null, ...children: any[]
): T;
function createElement(tag: string, props?: object | null, ...children: any[]) {
    // console.info(tag, props, children);

    let elem: HTMLElement | SVGElement;
    if (tag in SVGTags) {
        elem = document.createElementNS("http://www.w3.org/2000/svg", tag);
    }
    else {
        elem = document.createElement(tag);
    }
    setProps(elem, props || {});
    appendChildren(elem, children);
    return elem;
}

function setProps<T extends HTMLElement | SVGElement>(elem: T, props: object) {
    Object.entries(props).forEach(([key, value]) => {
        if (key === "style" && value instanceof Object) {
            Object.assign(elem.style, value);
        }
        else if (key === "dataset" && value instanceof Object) {
            Object.assign(elem.dataset, value);
        }
        else if (hasKey(elem, key) && !isKeyReadonly(elem, key)) {
            elem[key] = value;
        }
        else {
            elem.setAttribute(key, String(value));
        }
    });
}

function appendChildren(elem: Element, children: any[]) {
    children.flat().forEach(child => {
        if (child instanceof Node) {
            elem.appendChild(child);
        }
        else if (child !== null && child !== false) {
            elem.appendChild(document.createTextNode(String(child)));
        }
    })
}
