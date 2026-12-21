// Connect the product table and registration form to the navigation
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

    ShowRegistration(visible) {
        Page.GetElement('products').hidden = visible;
        Page.GetElement('register').hidden = !visible;
        this.InventoryButton.classList.toggle('active', !visible);
        this.SignupButton.classList.toggle('active', visible);
    }
}

const app = new ShopApp();
app.Start();
