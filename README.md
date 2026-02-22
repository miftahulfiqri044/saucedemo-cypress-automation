# SauceDemo Automation Project

Projek ini adalah automation testing framework menggunakan **Cypress** dengan pola desain **Page Object Model (POM)** dan standar **Best Practices** untuk memastikan kualitas dan kecepatan eksekusi.

## 🚀 Fitur & Konsep Advance
- **Page Object Model**: Pemisahan selektor dan aksi halaman dari script tes untuk kemudahan pemeliharaan.
- **Session Caching (`cy.session`)**: Mengoptimasikan login dengan menyimpan session state, sehingga login UI hanya dilakukan sekali per suite.
- **Data Driven Testing (Fixtures)**: Memisahkan data test (kredensial, pesan error) ke dalam file `cypress/fixtures/userData.json`.
- **TypeScript Support**: Konfigurasi `tsconfig.json` untuk dukungan pengecekan tipe data dan autocompletion (IntelliSense).
- **Custom Commands**: Abstraksi logika berulang menggunakan perintah kustom Cypress.
- **Clean Structure**: Folder tertata rapi mengikuti standar industri QA Automation.

## 🛠️ Prasyarat
- Node.js installed (v14+)
- npm installed

## 📦 Instalasi
1. Clone repository ini.
2. Jalankan perintah instalasi:
   ```bash
   npm install
   ```

## 🧪 Menjalankan Tes
Untuk menjalankan tes di mode **headless**:
```bash
npx cypress run
```

Untuk membuka **Cypress Test Runner** (Interactive):
```bash
npx cypress open
```

## 📂 Struktur Folder Utama
- `cypress/e2e/`: Script tes utama (Auth, Products, Checkout).
- `cypress/support/pages/`: Page Objects dengan pola `BasePage` inheritance.
- `cypress/support/components/`: Komponen UI reusable (Sidebar).
- `cypress/fixtures/`: Data test statis (JSON).
- `cypress/support/commands.js`: Custom commands yang dioptimasi.
- `tsconfig.json`: Konfigurasi dukungan TypeScript.
- `cypress.config.js`: Konfigurasi global Cypress.
