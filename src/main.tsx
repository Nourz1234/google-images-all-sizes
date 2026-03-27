import styles from './css/styles.css';
import { addMainButtons, showImagesModal } from './ui';
import { logError, logInfo } from './util';

logInfo('Started!');

try {
    GM_addStyle(styles);

    const observer = new MutationObserver(addMainButtons);
    observer.observe(document.body, { attributes: true, subtree: true });
}
catch (e) {
    logError(e);
}

export { showImagesModal };
