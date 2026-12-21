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
