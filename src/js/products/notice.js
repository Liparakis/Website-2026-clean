// Show one message at a time with an optional undo button
class ProductNotice {
    constructor() {
        this.Container = Page.GetElement('notice');
        this.Message = Page.GetElement('notice-message');
        this.UndoButton = Page.GetButton('undo');
        this.Timer = 0;
    }

    Show(message, undo = null) {
        // Stop the previous timer from hiding a newer message
        clearTimeout(this.Timer);
        this.Message.textContent = message;
        this.UndoButton.hidden = !undo;
        this.UndoButton.onclick = undo;
        this.Container.hidden = false;

        this.Timer = window.setTimeout(() => {
            this.Container.hidden = true;
            this.UndoButton.onclick = null;
        }, undo ? 6000 : 2500);
    }
}
