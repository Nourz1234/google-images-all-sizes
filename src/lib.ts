type IfEquals<X, Y, A, B = never> =
    (<T>() => T extends X ? 1 : 2) extends
    (<T>() => T extends Y ? 1 : 2) ? A : B;

type NonReadonlyNonFunctionKeys<T> = {
    [K in keyof T]: T[K] extends Function
    ? never
    : IfEquals<{ [Q in K]: T[K] }, { -readonly [Q in K]: T[K] }, K, never>;
}[keyof T];

type NonReadonlyNonFunctionProps<T> = Pick<T, NonReadonlyNonFunctionKeys<T>>;

type NonReadonlyKeys<T> = {
    [K in keyof T]: IfEquals<{ [Q in K]: T[K] }, { -readonly [Q in K]: T[K] }, K, never>;
}[keyof T];

type NonReadonlyProps<T> = Pick<T, NonReadonlyKeys<T>>;

type ReadonlyKeys<T> = {
    [K in keyof T]: IfEquals<{ [Q in K]: T[K] }, { -readonly [Q in K]: T[K] }, never, K>;
}[keyof T];

type ReadonlyProps<T> = Pick<T, ReadonlyKeys<T>>;

type NonFunctionKeys<T> = {
    [K in keyof T]: T[K] extends Function ? never : K;
}[keyof T];

type NonFunctionProps<T> = Pick<T, NonFunctionKeys<T>>;


function createDocumentFromHTML(html: string) {
    let doc = document.implementation.createHTMLDocument("");
    doc.open();
    doc.write(html);
    doc.close();
    return doc;
}

function isElementVisible(elem: HTMLElement) {
    return elem.offsetParent !== null && elem.style.visibility != "hidden";
}

function isKeyReadonly<T extends Object>(obj: T, key: keyof T): key is keyof ReadonlyProps<T> {
    let currentObj: any = obj;
    while (currentObj !== null) {
        const desc = Object.getOwnPropertyDescriptor(currentObj, key);
        if (desc) {
            return desc.writable === false || desc.set === undefined;
        }
        currentObj = Object.getPrototypeOf(currentObj);
    }
    return true;
}

function hasKey<T extends Object>(obj: T, key: PropertyKey): key is keyof T {
    return key in obj;
}