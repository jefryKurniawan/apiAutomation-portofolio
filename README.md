````markdown
# API Automation Portfolio

> Jest + TypeScript + GitHub Actions  
> 🐧 Built on Fedora 42 | 🧪 10 Tests PASS

## 📁 Project Structure

```
api-automation-portofolio/
├── tests/
│   ├── smoke/
│   ├── functional/
│   ├── integration/
│   └── negative/
├── types/
│   └── api.types.ts
├── docs/
│   └── screenshots/
│       ├── terminal-result.png
│       └── html-report.png
├── .github/
│   └── workflows/
│       └── ci.yml
├── .gitignore
├── jest.config.js
├── package.json
├── README.md
└── tsconfig.json
```

## 🛠️ Tech Stack

- **Language:** TypeScript 5 (Node.js 22 LTS)
- **Test Framework:** Jest 29 + ts-jest
- **HTTP Client:** Axios
- **CI/CD:** GitHub Actions
- **Local Env:** Fedora 42 XFCE, Podman (opsional)
- **Reporting:** jest-html-reporters (auto-generate HTML)

## 🌐 APIs Used

| API             | Endpoint   | Purpose                                   |
| --------------- | ---------- | ----------------------------------------- |
| JSONPlaceholder | `/posts`   | Functional & Smoke test (stabil, no auth) |
| RESTful API Dev | `/objects` | Integration (CRUD) & Negative test        |

## 🔄 Testing Flow & Strategy

Urutan test saya susun mirip alur kerja QA manual sehari-hari:

1. **🔥 Smoke** => Cek API masih reachable & gak timeout.
2. **✅ Functional** => Validasi response basic: status code, tipe data, struktur JSON.
3. **🔗 Integration (SIT)** => Test flow lengkap (POST => GET => PUT => DELETE) dengan state management (`createdObjectId`).
4. **❌ Negative** => Cek error handling: 404, timeout, invalid input.
5. **📊 Reporting** => Terminal output + HTML report + CI badge.

## 📋 Test Cases & Scenarios

<em>Detail test case saya gabungin per suite biar rapi & mudah dibaca. Di real project biasanya masuk TestRail/Excel, tapi di sini saya dokumentasiin langsung biar transparan</em>

### 1. Smoke Test

| Scenario         | Step                           | Expected Result            |
| ---------------- | ------------------------------ | -------------------------- |
| API Health Check | `GET /posts` dengan timeout 5s | Status 200, response cepat |

### 2. Functional Test

| Scenario        | Step           | Expected Result                                                 |
| --------------- | -------------- | --------------------------------------------------------------- |
| GET List Posts  | `GET /posts`   | Status 200, data berupa array, minimal ada field `id` & `title` |
| GET Single Post | `GET /posts/1` | Status 200, `id === 1`, `title` bertipe string                  |

### 3. Integration Test (CRUD Flow)

| Scenario      | Step                                   | Expected Result                                  |
| ------------- | -------------------------------------- | ------------------------------------------------ |
| Create Object | `POST /objects` dengan payload valid   | Status 200, return `id`, simpan `id` ke variabel |
| Read Object   | `GET /objects/{id}` pakai ID tadi      | Status 200, `id` match, data sama                |
| Update Object | `PUT /objects/{id}` dengan nama baru   | Status 200, `name` berubah sesuai payload        |
| Delete Object | `DELETE /objects/{id}` lalu `GET` lagi | DELETE 200, GET berikutnya harus 404             |

### 4. Negative Test

| Scenario            | Step                             | Expected Result                  |
| ------------------- | -------------------------------- | -------------------------------- |
| Invalid ID          | `GET /objects/invalid-id`        | Catch error, status 404          |
| Delete Non-Existent | `DELETE /objects/does-not-exist` | Catch error, status 404          |
| Timeout Force       | `GET` dengan `timeout: 1ms`      | Catch error, code `ECONNABORTED` |

## ▶️ How to Run

```bash
# 1. Install dependencies
npm install

# 2. Cek TypeScript dulu (fast fail)
npm run type-check

# 3. Jalankan semua test
npm test

# 4. Atau per suite
npm run test:smoke
npm run test:functional
npm run test:integration
npm run test:negative
```
````

## 📊 Test Results & Reporting

### Terminal Output

```bash
Test Suites: 4 passed, 4 total
Tests:       10 passed, 10 total
Time:        ~4-7s
```

### HTML Report (Jest)

Setiap kali `npm test` jalan, folder `report/` otomatis kebentuk. Buka `report/api-test-report.html` di browser buat liat dashboard visual:

- ✅ Pass/Fail summary
- ⏱️ Execution time per suite
- 📊 Bar chart & timing ratio (auto-generated)

### 📸 Visual Output

<div align="center">
  <img src="docs/screenshots/terminal-result.png" alt="Terminal Test Result" width="800"/>
  <br><br>
  <img src="docs/screenshots/html-report.png" alt="HTML Report Dashboard" width="800"/>
  <br><br>
</div>

## 🚀 CI/CD (GitHub Actions)

Workflow otomatis jalan tiap `push` atau `pull request` ke `main`:

1. Checkout code
2. Setup Node 22 + cache npm
3. `npm ci` => install dependencies
4. `npm run type-check` => validasi TS
5. `npm test` => run semua suite

![CI Status](https://github.com/jefryKurniawan/apiAutomation-portofolio/actions/workflows/ci.yml/badge.svg)

## 💡 What I Learned

- Cara struktur API automation test yang rapi & maintainable
- Pentingnya pisahin test berdasarkan type (smoke, functional, integration, negative)
- Cara setup CI/CD sederhana pakai GitHub Actions
- Validasi response API pakai TypeScript type safety
- Error handling & timeout testing

## 📝 Notes

- Project ini masih level **beginner SDET**. Fokus saya: struktur rapi, test stabil, CI jalan, dokumentasi jelas.
- Belum pakai complex mocking, contract testing, atau parallel execution. Itu target belajar berikutnya.
- Saya terbiasa testing manual ERP (Sales Order, Inventory, UAT, client feedback) di BIIS Corp. Automation ini saya bangun buat complement skill manual QA saya.
- Open to feedback & code review. Kalau ada yang bisa di-improve, silakan PR atau DM!

---

**Jefry Kurniawan**  
Manual QA Tester | Transitioning to SDET  
📍 Magetan, Jawa Timur, Indonesia  
📱 +62 858-1637-5213 | ✉️ kjefry525@gmail.com  
🔗 [LinkedIn](https://www.linkedin.com/in/jefry-kurniawan-7443272aa)

```

```
