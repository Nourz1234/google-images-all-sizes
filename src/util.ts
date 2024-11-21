
function logInfo(...data: any[]) {
    console.info("[Google Images All Sizes]", ...data);
}

function logError(...data: any[]) {
    console.error("[Google Images All Sizes]", ...data);
}

function showMsg(message?: string) {
    window.alert(`[Google Images All Sizes]:\n${message}`);
}

function handleError(...data: any[]) {
    logError(...data);
    showMsg("An unhandled error occurred.\nCheck console for details.");
}
