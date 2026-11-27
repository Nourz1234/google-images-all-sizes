import pkg from '~/package.json';
import styles from './css/styles.css';
import { addMainButtons, showImagesModal, showNewVersionMessage } from './ui';
import { logError, logInfo } from './util';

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

    const prevVersion = await GM.getValue<string | undefined>('version');
    if (pkg.version != prevVersion) {
        await GM.setValue('version', pkg.version);
        showNewVersionMessage();
    }
}

void main();

export { showImagesModal };
