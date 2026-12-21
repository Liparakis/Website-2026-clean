/**
 * The short message at the bottom of the screen.
 */
class ProductNotice {
    constructor() {
        this.Container = Page.GetElement('notice');
        this.Message = Page.GetElement('notice-message');
        this.UndoButton = Page.GetButton('undo');
        this.Timer = 0;
    }

    /**
     * Shows a message for 2.5 seconds.
     * With an undo action it also shows the undo button and stays for 6 seconds.
     */
    Show(message, undo = null) {
        // a new message cancels the old timer so it is not hidden early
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
