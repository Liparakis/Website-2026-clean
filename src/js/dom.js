// Find the controls used by each screen
class Page {
    static GetElement(id) {
        return document.getElementById(id);
    }

    static GetInput(id) {
        return document.getElementsByTagName('input').namedItem(id);
    }

    static GetSelect(id) {
        return document.getElementsByTagName('select').namedItem(id);
    }

    static GetButton(id) {
        return document.getElementsByTagName('button').namedItem(id);
    }
}
