/**
 * Shortcuts for finding page elements by id.
 * GetInput, GetSelect and GetButton only search that kind of element.
 */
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
