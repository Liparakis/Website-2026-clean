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

const SampleProducts = [
    {name: 'Ασύρματα ακουστικά', category: 'Ήχος', price: 59.9, stock: 25, image: 'headphones'},
    {name: 'Ηχείο Bluetooth', category: 'Ήχος', price: 34.5, stock: 40, image: 'speaker'},
    {name: 'Μηχανικό πληκτρολόγιο', category: 'Περιφερειακά', price: 89, stock: 15, image: 'keyboard'},
    {name: 'Ποντίκι gaming', category: 'Περιφερειακά', price: 39.99, stock: 30, image: 'mouse'},
    {name: 'Οθόνη 27"', category: 'Οθόνες', price: 249, stock: 8, image: 'monitor-27'},
    {name: 'Οθόνη 24"', category: 'Οθόνες', price: 159, stock: 12, image: 'monitor-24'},
    {name: 'Webcam HD', category: 'Περιφερειακά', price: 45, stock: 20, image: 'webcam'},
    {name: 'Εξωτερικός δίσκος SSD 1TB', category: 'Αποθήκευση', price: 99.9, stock: 18, image: 'ssd'},
    {name: 'Στικάκι USB 64GB', category: 'Αποθήκευση', price: 12.5, stock: 100, image: 'usb'},
    {name: 'Βάση laptop', category: 'Αξεσουάρ', price: 24.9, stock: 0, image: 'stand'},
];

/**
 * Finds the image for a product.
 * Sample products have their own icon, any other product gets the parcel.
 */
class ProductImages {
    static GetImagePath(name) {
        const sample = SampleProducts.find(item => item.name === name);
        const image = sample?.image ?? 'parcel';
        return 'src/assets/products/' + image + '.svg';
    }
}

/**
 * One product of the shop.
 * The id stays the same when the product is edited or loaded from storage.
 */
class Product {
    constructor(name, category, price, stock, id = crypto.randomUUID()) {
        this.id = id;
        this.name = name.trim();
        this.category = category.trim();
        this.price = Number(price);
        this.stock = Number(stock);
    }

    /**
     * Turns a saved record back into a Product.
     */
    static FromRecord(record) {
        return new Product(record.name, record.category, record.price, record.stock, record.id);
    }
}

/**
 * Keeps the product list and saves it to localStorage.
 * Deleted products go to a separate list so they can be restored.
 */
class ProductStore {
    /**
     * Loads the saved products, or the samples on the first visit.
     * An empty saved list stays empty; the samples do not come back.
     */
    constructor() {
        /** @type {{product: Product, index: number}[]} */
        this.Removed = JSON.parse(localStorage.getItem('removedProducts')) ?? [];
        const saved = localStorage.getItem('products');
        const records = saved === null ? SampleProducts : JSON.parse(saved);
        this.Products = records.map(Product.FromRecord);

        if (saved === null) {
            this.Save();
        }
    }

    Save() {
        localStorage.setItem('products', JSON.stringify(this.Products));
        localStorage.setItem('removedProducts', JSON.stringify(this.Removed));
    }

    Add(product) {
        this.Products.push(product);
        this.Save();
    }

    FindIndex(product) {
        return this.Products.findIndex(item => item.id === product.id);
    }

    Update(product) {
        const index = this.FindIndex(product);
        this.Products[index] = product;
        this.Save();
    }

    /**
     * Deletes a product and remembers where it was.
     * UndoDelete uses that position to put it back in the same place.
     */
    Remove(product) {
        const index = this.FindIndex(product);
        this.Removed.push({ product, index });
        this.Products.splice(index, 1);
        this.Save();
    }

    /**
     * Puts back the most recently deleted product.
     */
    UndoDelete() {
        const entry = this.Removed.pop();
        this.Products.splice(entry.index, 0, entry.product);
        this.Save();
    }

    RestoreAll() {
        for (const entry of this.Removed) {
            this.Products.push(Product.FromRecord(entry.product));
        }

        this.Removed = [];
        this.Save();
    }

    GetCategories() {
        const names = new Set(this.Products.map(product => product.category));
        return Array.from(names).sort((a, b) => a.localeCompare(b, 'el'));
    }
}

/**
 * Filters products by search text and category and sorts them by one column.
 * Choosing the same column twice flips the direction.
 */
class ProductFilter {
    constructor() {
        this.SortColumn = 'name';
        this.Ascending = true;
    }

    SortBy(column) {
        if (this.SortColumn === column) {
            this.Ascending = !this.Ascending;
            return;
        }

        this.SortColumn = column;
        this.Ascending = true;
    }

    /**
     * Compares two products by the current sort column.
     * Numbers by value and text is in Greek alphabetical order.
     * @param {Product} left
     * @param {Product} right
     */
    CompareProducts(left, right) {
        const leftValue = left[this.SortColumn];
        const rightValue = right[this.SortColumn];

        if (typeof leftValue === 'number') {
            return leftValue - rightValue;
        }

        return leftValue.localeCompare(rightValue, 'el');
    }

    /**
     * Returns the products that match the search and category (and sorted).
     * The search looks at both the name and the category.
     */
    GetMatchingProducts(products, search, category) {
        const keyword = search.trim().toLowerCase();
        const matches = products.filter(product => {
            if (category && product.category !== category) {
                return false;
            }

            const text = product.name + ' ' + product.category;
            return text.toLowerCase().includes(keyword);
        });

        // filter() made a copy so sorting it leaves the saved order alone
        const direction = this.Ascending ? 1 : -1;
        return matches.sort((left, right) => direction * this.CompareProducts(left, right));
    }
}

/**
 * Builds one table row with the image, the product data and its buttons.
 */
class ProductRow {
    static PriceFormat = new Intl.NumberFormat('el-GR', {
        style: 'currency',
        currency: 'EUR'
    });

    static Create(product, editor) {
        const row = document.createElement('tr');
        const image = new Image();

        image.src = ProductImages.GetImagePath(product.name);
        image.alt = '';

        const price = ProductRow.PriceFormat.format(product.price);
        const stock = product.stock > 0 ? product.stock + ' τεμ.' : 'Εξαντλήθηκε';

        row.insertCell().append(image, product.name);
        row.insertCell().textContent = product.category;
        row.insertCell().textContent = price;
        row.insertCell().textContent = stock;

        const editButton = ProductRow.CreateButton('Επεξεργασία', () => editor.Open(product));
        const deleteButton = ProductRow.CreateButton('Διαγραφή', () => editor.Delete(product));

        row.insertCell().append(editButton, deleteButton);

        return row;
    }

    static CreateButton(label, action) {
        const button = document.createElement('button');

        button.textContent = label;
        button.className = 'link';
        button.onclick = action;

        return button;
    }
}

/**
 * Shows the products as a table with search, filter, sorting and pages.
 * Eight products per page.
 */
class ProductTable {
    static PageSize = 8;

    constructor(store) {
        this.Store = store;
        this.Filter = new ProductFilter();
        this.CurrentPage = 1;

        this.Rows = Page.GetElement('product-rows');
        this.SearchField = Page.GetInput('search');
        this.CategoryField = Page.GetSelect('category-filter');
        this.PreviousButton = Page.GetButton('prev');
        this.NextButton = Page.GetButton('next');
        this.SortButtons = document.querySelector('thead').querySelectorAll('button');
    }

    Start(editor) {
        this.Editor = editor;

        this.SearchField.oninput    = () => this.ShowPage(1);
        this.CategoryField.onchange = () => this.ShowPage(1);
        this.PreviousButton.onclick = () => this.ShowPage(this.CurrentPage - 1);
        this.NextButton.onclick     = () => this.ShowPage(this.CurrentPage + 1);

        for (const button of this.SortButtons) {
            button.onclick = () => {
                this.Filter.SortBy(button.dataset.sort);
                this.ShowPage(1);
            };
        }

        this.Refresh();
    }

    ClearFilters() {
        this.SearchField.value = '';
        this.CategoryField.value = '';
        this.CurrentPage = 1;
    }

    /**
     * Redraws the table after the products change.
     * Rebuilds the category list and keeps the selected category if it still exists.
     */
    Refresh(page = this.CurrentPage, selected = this.CategoryField.value) {
        this.CategoryField.replaceChildren(new Option('Όλες οι κατηγορίες', ''));

        const categories = this.Store.GetCategories();
        for (const category of categories) {
            this.CategoryField.append(new Option(category, category));
        }

        if (categories.includes(selected)) {
            this.CategoryField.value = selected;
        }

        this.ShowPage(page);
    }

    /**
     * Draws one page of the filtered and sorted products.
     */
    ShowPage(pageNumber) {
        const products = this.Filter.GetMatchingProducts(
            this.Store.Products,
            this.SearchField.value,
            this.CategoryField.value
        );

        const pageCount = Math.max(1, Math.ceil(products.length / ProductTable.PageSize));

        // deleting the last row can remove a whole page, so stay inside the range
        this.CurrentPage = Math.max(1, Math.min(pageNumber, pageCount));

        this.DrawRows(products);
        this.UpdatePageControls(products.length, pageCount);
        this.UpdateSortArrows();
    }

    DrawRows(products) {
        const start = (this.CurrentPage - 1) * ProductTable.PageSize;
        const page = products.slice(start, start + ProductTable.PageSize);

        this.Rows.replaceChildren();

        for (const product of page) {
            this.Rows.append(ProductRow.Create(product, this.Editor));
        }
    }

    UpdatePageControls(productCount, pageCount) {
        Page.GetElement('empty').hidden = productCount > 0;
        Page.GetElement('pager').hidden = pageCount === 1;
        Page.GetElement('page').textContent = this.CurrentPage + ' / ' + pageCount;

        this.PreviousButton.disabled = this.CurrentPage === 1;
        this.NextButton.disabled = this.CurrentPage === pageCount;
    }

    UpdateSortArrows() {
        for (const button of this.SortButtons) {
            const column = button.getAttribute('data-sort');
            let direction = 'none';

            if (column === this.Filter.SortColumn) {
                direction = this.Filter.Ascending ? 'ascending' : 'descending';
            }

            button.closest('th').setAttribute('aria-sort', direction);
        }
    }
}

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

/**
 * Adds, edits, deletes and restores products.
 * One dialog is used for both adding and editing, only the title and button text change.
 */
class ProductEditor {
    constructor(store, table) {
        this.Store = store;
        this.Table = table;
        /** @type {Product|null} */
        this.CurrentProduct = null;

        this.Dialog = document.querySelector('dialog');
        this.Form = document.forms.namedItem('product-form');
        this.Title = Page.GetElement('editor-title');
        this.SaveButton = Page.GetButton('product-submit');
        this.Notice = new ProductNotice();
        this.RestoreButton = Page.GetButton('restore-all');
        this.RestoreButton.disabled = this.Store.Removed.length === 0;
        this.RestoreButton.onclick = () => this.RestoreAll();

        Page.GetButton('add').onclick = () => this.Open();
        Page.GetButton('product-cancel').onclick = () => this.Dialog.close();
        this.Form.onsubmit = event => this.Save(event);
    }

    Open(product = null) {
        this.CurrentProduct = product;
        this.Form.reset();

        if (product === null) {
            this.Title.textContent = 'Νέο προϊόν';
            this.SaveButton.textContent = 'Προσθήκη';
        } else {
            this.Title.textContent = 'Επεξεργασία';
            this.SaveButton.textContent = 'Αποθήκευση';

            for (const input of this.Form.querySelectorAll('input')) {
                input.value = product[input.name];
            }
        }

        this.Dialog.showModal();
    }

    /**
     * Builds a Product from the form fields.
     * When editing the old id is cached so the store can replace the right product.
     */
    ReadProduct() {
        const fields = new FormData(this.Form);
        return new Product(
            String(fields.get('name')),
            String(fields.get('category')),
            Number(fields.get('price')),
            Number(fields.get('stock')),
            this.CurrentProduct?.id
        );
    }

    Save(event) {
        event.preventDefault();

        const product = this.ReadProduct();

        if (this.CurrentProduct === null) {
            this.Store.Add(product);
            this.Notice.Show('Το προϊόν προστέθηκε.');
        } else {
            this.Store.Update(product);
            this.Notice.Show('Το προϊόν ενημερώθηκε.');
        }

        this.Dialog.close();
        this.Table.Refresh();
    }

    /**
     * Deletes a product after a confirmation and shows a message with undo.
     * The undo brings the product back on the same page and category.
     */
    Delete(product) {
        const confirmed = confirm('Διαγραφή «' + product.name + '»;');

        if (!confirmed) {
            return;
        }

        // save the current view before the row or its category disappears
        const page = this.Table.CurrentPage;
        const category = this.Table.CategoryField.value;
        this.Store.Remove(product);
        this.RestoreButton.disabled = false;

        this.Table.Refresh();
        this.Notice.Show('Το προϊόν διαγράφηκε.', () => {
            this.Store.UndoDelete();
            this.RestoreButton.disabled = this.Store.Removed.length === 0;
            this.Table.Refresh(page, category);
            this.Notice.Show('Η διαγραφή αναιρέθηκε.');
        });
    }

    /**
     * Brings back every deleted product.
     * The filters are cleared so the restored products are not hidden.
     */
    RestoreAll() {
        this.Store.RestoreAll();
        this.RestoreButton.disabled = true;

        this.Table.ClearFilters();
        this.Table.Refresh();
        this.Notice.Show('Όλα τα προϊόντα επανήλθαν.');
    }
}

/**
 * Keeps the registered customers in localStorage.
 * Used to reject an email that is already registered.
 */
class CustomerStore {
    constructor() {
        this.Customers = JSON.parse(localStorage.getItem('customers') ?? '[]');
    }

    ContainsEmail(email) {
        const address = email.toLowerCase();

        return this.Customers.some(customer => customer.email === address);
    }

    Add(form) {
        const fields = new FormData(form);
        // pick the fields by hand so the passwords stay out of storage
        const customer = {
            firstName: String(fields.get('firstName')),
            lastName: String(fields.get('lastName')),
            email: String(fields.get('email')).toLowerCase(),
            role: String(fields.get('role')),
            registeredAt: String(fields.get('registeredAt'))
        };

        this.Customers.push(customer);
        localStorage.setItem('customers', JSON.stringify(this.Customers));

        return customer;
    }
}

/**
 * The registration rules from the assignment.
 */
class RegistrationRules {
    static EmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    constructor(customers) {
        this.Customers = customers;
    }

    CheckEmail(email) {
        if (!RegistrationRules.EmailPattern.test(email)) {
            return 'Μη έγκυρη μορφή email';
        }

        if (this.Customers.ContainsEmail(email)) {
            return 'Το email χρησιμοποιείται ήδη';
        }

        return '';
    }

    /**
     * Returns each password rule and whether it passed.
     * The checklist and the submit check use this same list.
     */
    static GetPasswordChecks(password) {
        const longEnough = password.length >= 8;
        const hasDigit   = /\d/.test(password);
        const hasLetter  = /[A-Za-zΑ-Ωα-ω]/.test(password);
        const hasSymbol  = /[!@#$%^&*]/.test(password);

        return [
            { Label: 'Τουλάχιστον 8 χαρακτήρες', Passed: longEnough },
            { Label: 'Ένας αριθμός', Passed: hasDigit },
            { Label: 'Ένα γράμμα', Passed: hasLetter },
            { Label: 'Ένα σύμβολο από !@#$%^&*', Passed: hasSymbol }
        ];
    }

    static CheckPassword(password) {
        const checks = RegistrationRules.GetPasswordChecks(password);

        return checks.every(check => check.Passed) ? '' : 'Ο κωδικός δεν πληροί όλους τους κανόνες';
    }

    /**
     * Returns the error message for a field, or an empty string when it is fine.
     * Empty fields are left to the required attribute.
     */
    GetError(field, password) {
        const value = field.value;

        if (value === '') {
            return '';
        }

        if (field.validity.patternMismatch) {
            return 'Κεφαλαία ελληνικά χωρίς τόνους, π.χ. ΜΑΡΙΑ ή ΠΑΠΑΔΟΠΟΥΛΟΥ';
        }

        if (field.name === 'email') {
            return this.CheckEmail(value);
        }

        if (field.name === 'password') {
            return RegistrationRules.CheckPassword(value);
        }

        if (field.name === 'confirm' && value !== password) {
            return 'Οι κωδικοί δεν ταιριάζουν';
        }

        return '';
    }
}

/**
 * The customer registration form with live validation.
 */
class RegistrationForm {
    constructor() {
        this.Customers = new CustomerStore();
        this.Rules = new RegistrationRules(this.Customers);
        this.Form = document.forms.namedItem('register-form');
        this.Fields = this.Form.querySelectorAll('input, select');
        this.Password = Page.GetInput('customer-password');
        this.Confirmation = Page.GetInput('customer-confirm');
        this.Date = Page.GetInput('customer-registeredAt');
        this.Status = Page.GetElement('register-status');
        this.Checklist = Page.GetElement('password-rules');
    }

    Start() {
        this.Form.oninput = event => this.OnInput(event.target);
        this.Form.onsubmit = event => this.Submit(event);
        this.Reset();
    }

    /**
     * Empties the form and fills in today's date.
     */
    Reset() {
        this.Form.reset();

        for (const hint of this.Form.querySelectorAll('.hint')) {
            hint.textContent = '';
        }

        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');

        this.Date.value = `${year}-${month}-${day}`;
        this.Validate(this.Date);
        this.ShowPasswordChecks();
    }

    /**
     * Checks one field and shows Έγκυρο or the error under it.
     * Our rule is set with setCustomValidity, so the browser and the hint always agree.
     */
    Validate(field) {
        const message = this.Rules.GetError(field, this.Password.value);

        field.setCustomValidity(message);

        const valid = field.checkValidity();
        const hint = field.parentElement.querySelector('.hint');

        hint.textContent = valid ? 'Έγκυρο' : field.validationMessage;
        hint.className = valid ? 'hint valid' : 'hint invalid';
    }

    ShowPasswordChecks() {
        this.Checklist.replaceChildren();

        for (const check of RegistrationRules.GetPasswordChecks(this.Password.value)) {
            const item = document.createElement('li');
            item.className = check.Passed ? 'valid' : 'invalid';
            item.textContent = (check.Passed ? '✓ ' : '✗ ') + check.Label;
            this.Checklist.append(item);
        }
    }

    OnInput(field) {
        this.Status.textContent = '';
        this.Validate(field);

        if (field !== this.Password) {
            return;
        }

        this.ShowPasswordChecks();

        // user might have changed the first password after typing both
        if (this.Confirmation.value !== '') {
            this.Validate(this.Confirmation);
        }
    }

    /**
     * Checks every field, including the ones never touched, then saves the customer.
     */
    Submit(event) {
        event.preventDefault();

        for (const field of this.Fields) {
            this.Validate(field);
        }

        if (!this.Form.reportValidity()) {
            return;
        }

        const customer = this.Customers.Add(this.Form);
        this.Status.textContent = 'Καλώς ήρθες, ' + customer.firstName + '! Η εγγραφή ολοκληρώθηκε.';
        this.Reset();
    }
}

/**
 * Starts the shop and switches between the two tabs.
 * Every part is created once here and shares the same product store.
 */
class ShopApp {
    constructor() {
        this.Store = new ProductStore();
        this.Table = new ProductTable(this.Store);
        this.Editor = new ProductEditor(this.Store, this.Table);
        this.Registration = new RegistrationForm();

        this.InventoryButton = Page.GetButton('inventory');
        this.SignupButton = Page.GetButton('signup');
    }

    Start() {
        this.InventoryButton.onclick = () => this.ShowRegistration(false);
        this.SignupButton.onclick = () => this.ShowRegistration(true);

        this.Table.Start(this.Editor);
        this.Registration.Start();
    }

    /**
     * Shows the registration tab when visible is true, otherwise the products tab.
     */
    ShowRegistration(visible) {
        Page.GetElement('products').hidden = visible;
        Page.GetElement('register').hidden = !visible;
        this.InventoryButton.classList.toggle('active', !visible);
        this.SignupButton.classList.toggle('active', visible);
    }
}

const app = new ShopApp();
app.Start();
