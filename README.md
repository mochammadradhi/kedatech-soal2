# KedaTech ERP Test

Name : Mochammad Radhi Akbar
ERP App sederhana untuk kebutuhan bisnis, dibuat dengan React, Tailwind (shadcn), Chart.js, dan xlsx.

## Fitur

- **Tier 1 / Basic**:

  - Mencatat barang masuk dan keluar
  - Mencatat hasil keuntungan
  - Log aktivitas

- **Tier 2 / Business**:

  - Semua fitur Basic
  - Analisa penjualan dengan chart
  - Support 7x24 Jam

- **Tier 3 / Entrepreneur**:

  - Semua fitur Business
  - Export data ke Excel
  - AI Prediksi penghasilan sederhana (contoh: rata-rata keuntungan x 1.2)

- **Login Page**:
  - Dummy login (email: admin@example.com, password: password)

## Route

- /login ( Login Page )
- / ( Homepage )
- /basic (Basic Tier)
- /business (Business Tier)
- /entrepreneur (Entrepreneur Tier)

## Instalasi

1. Clone repo ini
2. Install dependencies:
   ```
   npm install
   ```
3. Install tambahan untuk chart dan export Excel:
   ```
   npm install react-chartjs-2 chart.js xlsx
   ```
4. Jalankan aplikasi:
   ```
   npm run dev
   ```

## Struktur Folder

- `src/components/pages/tier/Basic.tsx`
- `src/components/pages/tier/Business.tsx`
- `src/components/pages/tier/Entrepreneur.tsx`
- `src/components/pages/Login.tsx`
- `src/components/BasicFeature.tsx`
- `src/components/BusinessFeature.tsx`
- `src/components/EntrepreneurFeature.tsx`
- `src/components/Layout.tsx`
- `src/components/navbar.tsx`

## Teknologi

- React
- Tailwind CSS (shadcn)
- Chart.js & react-chartjs-2
- xlsx
