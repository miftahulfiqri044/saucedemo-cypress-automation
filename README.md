# SauceDemo Automation Project

Projek ini adalah automation testing framework menggunakan **Cypress** dengan pola desain **Page Object Model (POM)** dan standar **Best Practices**.

## 🚀 Fitur Utama
- **Page Object Model**: Memisahkan selektor dan aksi halaman dari script tes.
- **Custom Commands**: Penggunaan `cy.login()` untuk aksi yang berulang.
- **Sorting & Filtering**: Pengujian fitur pengurutan produk berdasarkan nama dan harga.
- **Sidebar Navigation**: Pengujian Logout dan Reset App State.
- **Clean Structure**: Folder yang tertata rapi untuk kemudahan maintain.

## 🛠️ Prasyarat
- Node.js installed (v14+)
- npm installed

## 📦 Instalasi
1. Clone atau download folder ini.
2. Jalankan perintah berikut di terminal:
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

## 📂 Struktur Folder
- `cypress/e2e/`: Script tes utama (Auth, Products, Checkout).
- `cypress/support/pages/`: Page Objects dengan pola `BasePage` inheritance.
- `cypress/support/components/`: UI Komponen yang reusable (Sidebar).
- `cypress/support/commands.js`: Custom commands.
- `cypress.config.js`: Konfigurasi Cypress.
