// Check the registration fields and password rules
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

    // The checklist and the submit button use the same rules
    static GetPasswordChecks(password) {
        const longEnough = password.length >= 8;
        const hasDigit = /\d/.test(password);
        const hasLetter = /[A-Za-zΑ-Ωα-ω]/.test(password);
        const hasSymbol = /[!@#$%^&*]/.test(password);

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

    GetError(field, password) {
        const value = field.value;

        if (value === '') {
            return '';
        }

        if (field.validity.patternMismatch) {
            return 'Κεφαλαία ελληνικά χωρίς τόνους, π.χ. ΓΙΩΡΓΟΣ ή ΑΝΝΑ-ΜΑΡΙΑ';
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
