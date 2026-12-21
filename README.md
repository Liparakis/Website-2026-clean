# Mini e-shop — Εργασία 1, Θέμα B

Εφαρμογή μίας σελίδας (single page) σε HTML, CSS και JavaScript χωρίς βιβλιοθήκες. Διαχειρίζεται προϊόντα (προσθήκη, προβολή, επεξεργασία, διαγραφή) χωρίς ανανέωση της σελίδας και περιέχει φόρμα εγγραφής πελάτη με έλεγχο κάθε πεδίου την ώρα που πληκτρολογείτε.

| Φοιτητής | ΑΜ |
|---|---|
| Παναγιώτης Στυλιανόπουλος | 322016 |

## Περιεχόμενα

1. [Εκτέλεση](#εκτέλεση)
2. [Λειτουργίες](#λειτουργίες)
3. [Δομή αρχείων](#δομή-αρχείων)
4. [Αρχιτεκτονική](#αρχιτεκτονική)
5. [Ροές της εφαρμογής](#ροές-της-εφαρμογής)
6. [Αποθήκευση δεδομένων](#αποθήκευση-δεδομένων)
7. [Κανόνες εγγραφής](#κανόνες-εγγραφής)
8. [Στιγμιότυπα](#στιγμιότυπα)

## Εκτέλεση

1. Κρατήστε το `index.html` δίπλα στον φάκελο `src/`.
2. Ανοίξτε το `index.html` σε έναν σύγχρονο browser (Chrome, Edge, Firefox).

Δεν χρειάζεται εγκατάσταση, server ή σύνδεση στο διαδίκτυο. Για να ξεκινήσετε από την αρχή, διαγράψτε τα κλειδιά της εφαρμογής από το localStorage (F12 → Application → Local Storage).

## Λειτουργίες

### Προϊόντα

| Λειτουργία | Περιγραφή |
|---|---|
| Αρχικά δεδομένα | Στην πρώτη επίσκεψη φορτώνονται δέκα παραδείγματα. Αν διαγράψετε όλα τα προϊόντα, η λίστα μένει άδεια και δεν ξαναγεμίζει. |
| Προσθήκη | Το κουμπί «＋ Προσθήκη» ανοίγει φόρμα με όνομα, κατηγορία, τιμή και διαθεσιμότητα. |
| Επεξεργασία | Η ίδια φόρμα ανοίγει με τις τρέχουσες τιμές. Το προϊόν κρατά το ίδιο `id`. |
| Διαγραφή | Ζητά επιβεβαίωση. Για έξι δευτερόλεπτα το κουμπί «Αναίρεση» επιστρέφει το προϊόν στην αρχική του θέση. |
| Επαναφορά όλων | Επιστρέφει όλα τα διαγραμμένα προϊόντα, ακόμη και μετά από ανανέωση της σελίδας. |
| Αναζήτηση | Ψάχνει στο όνομα και στην κατηγορία, χωρίς διάκριση πεζών και κεφαλαίων. |
| Φίλτρο κατηγορίας | Η λίστα κατηγοριών χτίζεται από τα προϊόντα που υπάρχουν. |
| Ταξινόμηση | Κλικ σε επικεφαλίδα για αύξουσα σειρά, δεύτερο κλικ για φθίνουσα. Το κείμενο ταξινομείται με ελληνική αλφαβητική σειρά. |
| Σελιδοποίηση | Οκτώ προϊόντα ανά σελίδα, μετά το φίλτρο και την ταξινόμηση. |
| Κενό αποτέλεσμα | Εμφανίζεται «Δεν βρέθηκαν προϊόντα». |
| Κινητό | Σε στενή οθόνη κάθε γραμμή του πίνακα γίνεται κάρτα. |

### Εγγραφή πελάτη

Η καρτέλα «Εγγραφή πελάτη» ζητά όνομα, επώνυμο, email, ρόλο, ημερομηνία εγγραφής, κωδικό και επιβεβαίωση κωδικού. Κάθε πεδίο δείχνει αμέσως «Έγκυρο» ή το λάθος του. Η εγγραφή αποθηκεύεται τοπικά. Ο ρόλος είναι απλό στοιχείο της φόρμας και δεν δίνει δικαιώματα.

## Δομή αρχείων

```text
index.html                 Δομή της σελίδας, οι δύο καρτέλες και οι φόρμες
src/
  assets/products/         Εικονίδια SVG των προϊόντων
  css/
    style.css              Παλέτα, διάταξη, καρτέλες (εισάγει τα άλλα δύο)
    forms.css              Φόρμες, κουμπιά, μηνύματα ελέγχου
    table.css              Πίνακας, σελιδοποίηση, προβολή σε κινητό
  js/
    dom.js                 Page: εύρεση στοιχείων με βάση το id
    logic.js               ShopApp: εκκίνηση και εναλλαγή καρτελών
    products/
      samples.js           Τα δέκα αρχικά προϊόντα
      images.js            ProductImages: εικονίδιο κάθε προϊόντος
      product.js           Product: ένα προϊόν
      store.js             ProductStore: λίστα προϊόντων και localStorage
      filter.js            ProductFilter: αναζήτηση, φίλτρο, ταξινόμηση
      row.js               ProductRow: μία γραμμή του πίνακα
      table.js             ProductTable: πίνακας και σελίδες
      notice.js            ProductNotice: προσωρινό μήνυμα με αναίρεση
      editor.js            ProductEditor: προσθήκη, αλλαγή, διαγραφή, επαναφορά
    registration/
      customers.js         CustomerStore: αποθηκευμένοι πελάτες
      rules.js             RegistrationRules: κανόνες κάθε πεδίου
      registration.js      RegistrationForm: έλεγχος και υποβολή φόρμας
screenshots.pdf            Στιγμιότυπα χρήσης
```

Κάθε κλάση έχει δικό της αρχείο. Το `index.html` φορτώνει τα scripts με `defer` με τη σειρά που εξαρτώνται το ένα από το άλλο. Τελευταίο φορτώνεται το `logic.js`, που ξεκινά την εφαρμογή.

## Αρχιτεκτονική

Το `ShopApp` δημιουργεί κάθε μέρος μία φορά. Όλα τα μέρη των προϊόντων μοιράζονται το ίδιο `ProductStore`.

```mermaid
classDiagram
    direction LR
    class ShopApp {
        Start()
        ShowRegistration(visible)
    }
    class ProductStore {
        Products
        Removed
        Add(product)
        Update(product)
        Remove(product)
        UndoDelete()
        RestoreAll()
        GetCategories()
    }
    class ProductTable {
        CurrentPage
        Start(editor)
        Refresh(page, category)
        ShowPage(page)
        ClearFilters()
    }
    class ProductEditor {
        Open(product)
        Save(event)
        Delete(product)
        RestoreAll()
    }
    class ProductFilter {
        SortColumn
        Ascending
        SortBy(column)
        GetMatchingProducts()
    }
    class ProductRow {
        Create(product, editor)$
    }
    class ProductNotice {
        Show(message, undo)
    }
    class Product {
        id
        name
        category
        price
        stock
        FromRecord(record)$
    }
    class ProductImages {
        GetImagePath(name)$
    }
    class RegistrationForm {
        Start()
        Validate(field)
        Submit(event)
    }
    class RegistrationRules {
        GetError(field, password)
        GetPasswordChecks(password)$
    }
    class CustomerStore {
        Customers
        ContainsEmail(email)
        Add(form)
    }

    ShopApp --> ProductStore
    ShopApp --> ProductTable
    ShopApp --> ProductEditor
    ShopApp --> RegistrationForm
    ProductTable --> ProductFilter
    ProductTable --> ProductRow : μία ανά γραμμή
    ProductTable --> ProductStore
    ProductEditor --> ProductStore
    ProductEditor --> ProductTable : Refresh
    ProductEditor --> ProductNotice
    ProductRow --> ProductEditor : Επεξεργασία / Διαγραφή
    ProductRow --> ProductImages
    ProductStore --> Product
    RegistrationForm --> RegistrationRules
    RegistrationForm --> CustomerStore
    RegistrationRules --> CustomerStore : μοναδικό email
```

## Ροές της εφαρμογής

### Εκκίνηση

```mermaid
sequenceDiagram
    participant B as Browser
    participant A as ShopApp
    participant S as ProductStore
    participant T as ProductTable
    participant R as RegistrationForm
    participant L as localStorage

    B->>A: φόρτωση logic.js
    A->>S: new ProductStore()
    S->>L: getItem products, removedProducts
    alt πρώτη επίσκεψη
        S->>S: φόρτωση των δέκα παραδειγμάτων
        S->>L: setItem products
    end
    A->>T: Start(editor)
    T->>T: σύνδεση αναζήτησης, φίλτρου, ταξινόμησης, σελίδων
    T->>T: Refresh() → ShowPage(1)
    A->>R: Start()
    R->>R: Reset(): σημερινή ημερομηνία, λίστα κανόνων κωδικού
```

### Εμφάνιση του πίνακα

Κάθε αλλαγή στην αναζήτηση, στο φίλτρο, στην ταξινόμηση ή στη σελίδα περνά από το `ShowPage`.

```mermaid
flowchart LR
    E["Αναζήτηση / κατηγορία / κλικ σε στήλη / ← →"] --> SP["ProductTable.ShowPage"]
    SP --> F["ProductFilter.GetMatchingProducts"]
    F --> F1["Κρατά όσα ταιριάζουν σε κατηγορία και κείμενο"]
    F1 --> F2["Ταξινομεί το αντίγραφο, η αποθηκευμένη σειρά μένει ίδια"]
    F2 --> P["Υπολογίζει πλήθος σελίδων και κρατά τη σελίδα μέσα στα όρια"]
    P --> D["DrawRows: έως 8 ProductRow"]
    P --> C["Κουμπιά σελίδων, μήνυμα κενού, βέλη ταξινόμησης"]
```

### Προσθήκη και επεξεργασία

```mermaid
flowchart TD
    A["＋ Προσθήκη"] --> O["ProductEditor.Open()"]
    B["Επεξεργασία σε μια γραμμή"] --> O2["ProductEditor.Open(product)"]
    O --> D["Κενή φόρμα, τίτλος «Νέο προϊόν»"]
    O2 --> D2["Φόρμα με τις τρέχουσες τιμές, τίτλος «Επεξεργασία»"]
    D --> V{"Η φόρμα είναι έγκυρη;"}
    D2 --> V
    V -- όχι --> M["Ο browser δείχνει το λάθος"]
    V -- ναι --> S["Save → ReadProduct"]
    S --> N{"Νέο προϊόν;"}
    N -- ναι --> SA["ProductStore.Add"]
    N -- όχι --> SU["ProductStore.Update με το ίδιο id"]
    SA --> L["Αποθήκευση στο localStorage"]
    SU --> L
    L --> R["Κλείσιμο διαλόγου, μήνυμα, ProductTable.Refresh"]
```

### Διαγραφή, αναίρεση και επαναφορά

```mermaid
sequenceDiagram
    actor U as Χρήστης
    participant E as ProductEditor
    participant S as ProductStore
    participant T as ProductTable
    participant N as ProductNotice

    U->>E: Διαγραφή
    E->>U: confirm("Διαγραφή «...»;")
    U-->>E: OK
    E->>E: κρατά τρέχουσα σελίδα και κατηγορία
    E->>S: Remove(product)
    S->>S: Removed.push({product, index})
    E->>T: Refresh()
    E->>N: Show("Το προϊόν διαγράφηκε.", undo)
    alt Αναίρεση μέσα σε 6 δευτερόλεπτα
        U->>N: Αναίρεση
        N->>S: UndoDelete(): επιστροφή στην ίδια θέση
        N->>T: Refresh(σελίδα, κατηγορία)
    else Επαναφορά όλων, οποτεδήποτε
        U->>E: Επαναφορά όλων
        E->>S: RestoreAll()
        E->>T: ClearFilters() και Refresh()
    end
```

### Εγγραφή πελάτη

```mermaid
flowchart TD
    I["Ο χρήστης γράφει σε ένα πεδίο"] --> V["RegistrationForm.Validate(field)"]
    V --> G["RegistrationRules.GetError"]
    G --> G1{"Ταιριάζει το pattern;"}
    G1 -- όχι --> X["Κεφαλαία ελληνικά χωρίς τόνους"]
    G1 -- ναι --> G2{"Ποιο πεδίο;"}
    G2 -- email --> EM["Μορφή και μοναδικότητα στο CustomerStore"]
    G2 -- κωδικός --> PW["Όλοι οι κανόνες κωδικού"]
    G2 -- επιβεβαίωση --> CF["Ίδιος με τον κωδικό"]
    X --> C["setCustomValidity και checkValidity"]
    EM --> C
    PW --> C
    CF --> C
    C --> H["Κάτω από το πεδίο: «Έγκυρο» ή το λάθος"]
    I -. κωδικός .-> CL["Ενημέρωση λίστας ✓/✗ και νέος έλεγχος επιβεβαίωσης"]

    SB["Εγγραφή"] --> ALL["Validate σε όλα τα πεδία"]
    ALL --> RV{"reportValidity()"}
    RV -- λάθη --> F["Εστίαση στο πρώτο λάθος"]
    RV -- έγκυρη --> SV["CustomerStore.Add χωρίς τους κωδικούς"]
    SV --> W["«Καλώς ήρθες, ...!» και καθαρισμός φόρμας"]
```

## Αποθήκευση δεδομένων

Όλα τα δεδομένα μένουν στο localStorage του browser ως JSON.

| Κλειδί | Περιεχόμενο |
|---|---|
| `products` | Πίνακας προϊόντων: `id`, `name`, `category`, `price`, `stock` |
| `removedProducts` | Διαγραμμένα προϊόντα με τη θέση τους: `{ product, index }` |
| `customers` | Πελάτες: `firstName`, `lastName`, `email`, `role`, `registeredAt` |

Οι κωδικοί δεν αποθηκεύονται ποτέ. Το `CustomerStore.Add` διαλέγει ένα ένα τα πεδία που κρατά. Το email αποθηκεύεται με πεζά, ώστε ο έλεγχος μοναδικότητας να μη διακρίνει πεζά και κεφαλαία.

## Κανόνες εγγραφής

| Πεδίο | Κανόνας | Πώς ελέγχεται |
|---|---|---|
| Όνομα, Επώνυμο | Κεφαλαία ελληνικά χωρίς τόνους, επιτρέπεται κενό ή παύλα ανάμεσα (π.χ. ΜΑΡΙΑ, ΠΑΠΑΔΟΠΟΥΛΟΥ) | `required`, `pattern` |
| Email | Έγκυρη μορφή και να μην έχει ήδη χρησιμοποιηθεί | `type="email"`, `RegistrationRules.CheckEmail` |
| Ρόλος | User ή Admin | `required` |
| Ημερομηνία εγγραφής | Η σημερινή, μόνο για ανάγνωση | `readonly`, συμπληρώνεται από το `Reset` |
| Κωδικός | Τουλάχιστον 8 χαρακτήρες, ένας αριθμός, ένα γράμμα, ένα σύμβολο από `!@#$%^&*` | `minlength`, `RegistrationRules.GetPasswordChecks` |
| Επιβεβαίωση | Ίδια με τον κωδικό | `RegistrationRules.GetError` |

Οι κανόνες της JavaScript περνούν στον browser με το Constraint Validation API (`setCustomValidity`, `checkValidity`, `reportValidity`). Έτσι το μήνυμα κάτω από το πεδίο και ο έλεγχος κατά την υποβολή συμφωνούν πάντα.

## Στιγμιότυπα

Το [`screenshots.pdf`](screenshots.pdf) δείχνει, σε οκτώ σελίδες:

1. Την πρώτη σελίδα προϊόντων.
2. Ταξινόμηση κατά τιμή.
3. Αναζήτηση «ακου» στην κατηγορία Ήχος.
4. Τη φόρμα επεξεργασίας.
5. Το μήνυμα αναίρεσης μετά από διαγραφή.
6. Τη φόρμα εγγραφής με έγκυρα και λάθος πεδία.
7. Την προβολή σε κινητό (375 px).
8. Το κλειδί `products` στο localStorage.
