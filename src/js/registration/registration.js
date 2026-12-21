// Show validation feedback while the customer types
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

    Reset() {
        this.Form.reset();

        for (const hint of this.Form.querySelectorAll('.hint')) {
            hint.textContent = '';
        }

        // Swedish date format gives the local day in the order the input wants
        this.Date.value = new Date().toLocaleDateString('sv');
        this.Validate(this.Date);
        this.ShowPasswordChecks();
    }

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

        // they might have changed the first password after typing both
        if (this.Confirmation.value !== '') {
            this.Validate(this.Confirmation);
        }
    }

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
