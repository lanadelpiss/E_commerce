# PRD — E-Commerce Nexezy
## Product Requirements Document + UI/UX Design

**Versi:** 1.0  
**Platform:** Website  
**Framework:** Next.js  
**Fokus:** Frontend  
**Status:** Planning

---

# 1. Ringkasan Project

## 1.1 Apa itu Nexezy?

Nexezy adalah website e-commerce yang digunakan untuk menampilkan dan menjual produk secara online.

Pengguna dapat:
- Melihat produk.
- Mencari produk.
- Memilih kategori.
- Melihat detail produk.
- Menambahkan produk ke keranjang.
- Mengatur jumlah produk.
- Melakukan checkout.
- Melihat ringkasan pesanan.

Pada versi awal, project dibuat **frontend terlebih dahulu**. Jadi belum membutuhkan database, backend, atau payment gateway sungguhan.

---

# 2. Tujuan Project

Tujuan utama project:

1. Membuat website e-commerce menggunakan Next.js.
2. Membuat desain UI yang modern dan mudah digunakan.
3. Membuat UX yang sederhana agar pengguna tidak bingung.
4. Membuat website responsive untuk desktop, tablet, dan mobile.
5. Mempraktikkan component-based development menggunakan React/Next.js.
6. Membuat project yang dapat digunakan sebagai project sekolah atau portofolio.

---

# 3. Target Pengguna

Target pengguna:

- Pelajar atau masyarakat umum yang ingin melihat produk.
- Pengguna yang ingin mencari produk secara online.
- Pengguna yang ingin membeli produk melalui website.
- Pengguna smartphone maupun desktop.

---

# 4. Ruang Lingkup Project

## 4.1 Termasuk dalam versi pertama

- Home
- Product List
- Product Detail
- Category
- Search
- Filter
- Shopping Cart
- Checkout
- Login UI
- Register UI
- Responsive Design
- LocalStorage untuk cart

## 4.2 Belum termasuk

- Database online
- Backend API
- Payment gateway asli
- Sistem pengiriman asli
- Verifikasi email
- Sistem keamanan produksi
- Dashboard admin lengkap

Fitur tersebut dapat dibuat pada tahap pengembangan berikutnya.

---

# 5. Teknologi

| Teknologi | Penggunaan |
|---|---|
| Next.js | Framework website |
| React | Component UI |
| JSX / HTML | Struktur halaman |
| CSS | Styling |
| JavaScript | Interaksi |
| LocalStorage | Penyimpanan cart sementara |

---

# 6. Struktur Halaman

```text
Nexezy
│
├── Home
├── Products
│   └── Product Detail
├── Categories
├── Cart
├── Checkout
├── Login
└── Register
```

---

# 7. User Flow

Alur utama pengguna:

```text
                    ┌─────────┐
                    │  HOME   │
                    └────┬────┘
                         │
              ┌──────────┴──────────┐
              ↓                     ↓
        ┌──────────┐          ┌──────────┐
        │ Products │          │ Category │
        └────┬─────┘          └────┬─────┘
             │                     │
             └──────────┬──────────┘
                        ↓
                ┌──────────────┐
                │ Product Detail│
                └──────┬───────┘
                       ↓
                ┌──────────────┐
                │ Add to Cart  │
                └──────┬───────┘
                       ↓
                ┌──────────────┐
                │     Cart     │
                └──────┬───────┘
                       ↓
                ┌──────────────┐
                │   Checkout   │
                └──────┬───────┘
                       ↓
                ┌──────────────┐
                │ Order Success│
                └──────────────┘
```

---

# 8. UI/UX Design

## 8.1 Konsep Desain

Style yang digunakan:

> **Modern, Minimalis, Clean, dan Friendly**

Tujuannya agar website terlihat profesional tetapi tetap mudah dibuat dan dipahami.

---

# 9. Design System

## 9.1 Warna

Gunakan warna utama yang sederhana.

```text
Primary      : #2563EB
Primary Dark : #1D4ED8
Background   : #F8FAFC
White        : #FFFFFF
Text         : #111827
Text Gray    : #6B7280
Border       : #E5E7EB
Success      : #16A34A
Danger       : #DC2626
```

### Penggunaan

- Biru → tombol utama dan link penting.
- Putih → card dan navbar.
- Abu-abu → background dan teks sekunder.
- Hijau → status berhasil.
- Merah → hapus/error.

---

# 10. Typography

Gunakan font yang mudah dibaca.

Rekomendasi:

```text
Font: Inter
```

Ukuran:

| Elemen | Ukuran |
|---|---:|
| Heading utama | 40–48px |
| Heading section | 28–32px |
| Subheading | 20–24px |
| Body | 16px |
| Small text | 14px |
| Button | 14–16px |

Pada mobile ukuran heading dapat diperkecil.

---

# 11. Spacing

Gunakan sistem spacing yang konsisten:

```text
4px
8px
12px
16px
24px
32px
48px
64px
```

Contoh:

```text
Card padding       = 16px
Section gap        = 32px
Page horizontal    = 24px
Hero padding       = 64px
```

---

# 12. Border Radius

Gunakan radius agar desain terlihat modern.

```text
Button       = 8px
Input        = 8px
Product Card = 12px
Image        = 12px
Modal        = 16px
```

---

# 13. Navbar UI

## Desktop

```text
┌────────────────────────────────────────────────────────────┐
│ 🛍 Nexezy │ Home │ Products │ Categories │ 🔍 │ 🛒 │ Login │
└────────────────────────────────────────────────────────────┘
```

Navbar berisi:

- Logo Nexezy
- Home
- Products
- Categories
- Search
- Cart
- Login

## Mobile

```text
┌──────────────────────────┐
│ 🛍 Nexezy       ☰      │
└──────────────────────────┘
```

Menu dibuka menggunakan hamburger menu.

---

# 14. Home Page UI/UX

## 14.1 Hero Section

Tujuan:
- Menjelaskan website.
- Menarik perhatian pengguna.
- Mengarahkan pengguna ke produk.

Desain:

```text
┌────────────────────────────────────────────────┐
│                                                │
│   BELANJA MUDAH,                               │
│   CEPAT & NYAMAN                                │
│                                                │
│   Temukan produk favoritmu dengan mudah.       │
│                                                │
│   [ Belanja Sekarang ]                         │
│                                                │
│                         [ PRODUCT IMAGE ]      │
│                                                │
└────────────────────────────────────────────────┘
```

CTA utama:

```text
[ Belanja Sekarang ]
```

---

# 15. Category Section

Menampilkan kategori utama.

```text
Kategori

┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│ Fashion │ │  Shoes  │ │ Gadget  │ │ Others  │
│   👕    │ │   👟    │ │   🎧    │ │   🎒    │
└─────────┘ └─────────┘ └─────────┘ └─────────┘
```

Saat kategori diklik, pengguna diarahkan ke halaman produk dengan filter kategori tersebut.

---

# 16. Product Section

## Product Card

```text
┌─────────────────────┐
│                     │
│      PRODUCT        │
│       IMAGE         │
│                     │
├─────────────────────┤
│ Sneakers Classic    │
│ ⭐ 4.8              │
│                     │
│ Rp350.000           │
│                     │
│ [ Add to Cart ]     │
└─────────────────────┘
```

Informasi:

- Gambar
- Nama
- Rating
- Harga
- Tombol Add to Cart

UX:
- Card dapat diklik.
- Tombol Add to Cart terlihat jelas.
- Saat hover, card sedikit naik atau memiliki shadow.

---

# 17. Products Page

Layout desktop:

```text
┌─────────────────────────────────────────────────────┐
│ Products                                            │
│                                                     │
│ [ 🔍 Cari produk................ ] [ Sort ▼ ]       │
│                                                     │
├──────────────┬──────────────────────────────────────┤
│ FILTER       │                                      │
│              │ [Card] [Card] [Card]                │
│ Category     │                                      │
│ □ Fashion    │ [Card] [Card] [Card]                │
│ □ Shoes      │                                      │
│ □ Gadget     │                                      │
│              │                                      │
│ Price        │                                      │
│ Min [____]   │                                      │
│ Max [____]   │                                      │
└──────────────┴──────────────────────────────────────┘
```

Mobile:

```text
Products

[ 🔍 Search ]

[ Filter ] [ Sort ]

[ Product ]
[ Product ]
[ Product ]
```

Filter dibuat dalam drawer/modal agar tidak memenuhi layar.

---

# 18. Product Detail UI

```text
┌──────────────────────────────────────────────────────┐
│                                                      │
│  [ PRODUCT IMAGE ]    Sneakers Classic               │
│                       ⭐⭐⭐⭐⭐ 4.8                     │
│                                                      │
│                       Rp350.000                      │
│                                                      │
│                       Deskripsi:                     │
│                       Sneakers nyaman untuk...       │
│                                                      │
│                       Quantity                       │
│                       [ - ] 1 [ + ]                 │
│                                                      │
│                       [ Add to Cart ]                │
│                                                      │
└──────────────────────────────────────────────────────┘
```

UX:

- Harga harus mudah ditemukan.
- Tombol Add to Cart menjadi CTA utama.
- Quantity mudah diubah.
- Gambar produk cukup besar.

---

# 19. Shopping Cart UI

```text
Shopping Cart

┌────────────────────────────────────────────┐
│ Product        Qty       Price      Action │
├────────────────────────────────────────────┤
│ Sneakers      [- 1 +]   Rp350.000    🗑   │
│ Hoodie        [- 2 +]   Rp500.000    🗑   │
└────────────────────────────────────────────┘

Subtotal              Rp850.000
Shipping               Rp20.000
──────────────────────────────────
Total                  Rp870.000

[ Continue Shopping ]    [ Checkout ]
```

UX:

- Total selalu mudah terlihat.
- Tombol checkout dibuat paling menonjol.
- Jika cart kosong:

```text
🛒

Keranjang masih kosong.

[ Mulai Belanja ]
```

---

# 20. Checkout UI

Checkout dibuat sederhana.

```text
Checkout

1. Informasi Pengiriman

Nama
[________________________]

Nomor HP
[________________________]

Alamat
[________________________]

2. Metode Pembayaran

○ Transfer Bank
○ E-Wallet
○ COD

3. Ringkasan Pesanan

Sneakers       Rp350.000
Hoodie         Rp250.000

Total          Rp600.000

[ Buat Pesanan ]
```

UX:

- Form menggunakan label.
- Input mudah dibaca.
- Error ditampilkan di bawah input.
- Total ditampilkan sebelum tombol konfirmasi.

---

# 21. Order Success

Setelah checkout:

```text
┌──────────────────────────────┐
│             ✓                │
│                              │
│     Pesanan Berhasil!        │
│                              │
│  Terima kasih sudah membeli. │
│                              │
│  Order ID: #ORD-001          │
│                              │
│  [ Kembali ke Home ]         │
└──────────────────────────────┘
```

Pada versi frontend, Order ID dapat dibuat secara simulasi.

---

# 22. Login UI

```text
┌────────────────────────────┐
│        Welcome Back        │
│                            │
│ Email                      │
│ [______________________]   │
│                            │
│ Password                   │
│ [______________________]   │
│                            │
│ [ Login ]                  │
│                            │
│ Belum punya akun?          │
│ Register                   │
└────────────────────────────┘
```

---

# 23. Register UI

```text
┌────────────────────────────┐
│       Create Account       │
│                            │
│ Nama                       │
│ [______________________]   │
│                            │
│ Email                      │
│ [______________________]   │
│                            │
│ Password                   │
│ [______________________]   │
│                            │
│ Confirm Password           │
│ [______________________]   │
│                            │
│ [ Register ]               │
└────────────────────────────┘
```

---

# 24. UX Rules

Agar website mudah digunakan:

### Rule 1 — CTA jelas

Gunakan tombol utama yang mudah dilihat.

Contoh:

```text
[ Add to Cart ]
[ Checkout ]
[ Belanja Sekarang ]
```

### Rule 2 — Feedback

Saat pengguna melakukan aksi, berikan feedback.

Contoh:

```text
✓ Produk berhasil ditambahkan ke keranjang
```

### Rule 3 — Empty State

Jika belum ada data, tampilkan pesan yang jelas.

```text
Belum ada produk.
```

### Rule 4 — Loading

Saat data sedang dimuat:

```text
[ Skeleton Card ]
[ Skeleton Card ]
[ Skeleton Card ]
```

### Rule 5 — Error

Jika terjadi error:

```text
Maaf, terjadi kesalahan.

[ Coba Lagi ]
```

---

# 25. Responsive Design

## Desktop

```text
≥ 1024px

Product Grid:
4 columns
```

## Tablet

```text
768px – 1023px

Product Grid:
2–3 columns
```

## Mobile

```text
< 768px

Product Grid:
1–2 columns
```

Semua halaman harus tetap nyaman digunakan pada layar kecil.

---

# 26. Struktur Folder Next.js

```text
nexezy/
│
├── app/
│   ├── page.jsx
│   ├── products/
│   │   └── page.jsx
│   ├── product/
│   │   └── [id]/
│   │       └── page.jsx
│   ├── categories/
│   │   └── page.jsx
│   ├── cart/
│   │   └── page.jsx
│   ├── checkout/
│   │   └── page.jsx
│   ├── login/
│   │   └── page.jsx
│   ├── register/
│   │   └── page.jsx
│   ├── success/
│   │   └── page.jsx
│   ├── layout.jsx
│   └── globals.css
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── CategoryCard.jsx
│   ├── ProductCard.jsx
│   ├── ProductGrid.jsx
│   ├── SearchBar.jsx
│   ├── Filter.jsx
│   ├── CartItem.jsx
│   └── Button.jsx
│
├── data/
│   └── products.js
│
├── public/
│   └── images/
│
├── package.json
└── next.config.js
```

---

# 27. Data Produk

Contoh:

```js
export const products = [
  {
    id: 1,
    name: "Sneakers Classic",
    price: 350000,
    category: "Shoes",
    image: "/images/shoes-1.jpg",
    rating: 4.8,
    description: "Sneakers nyaman untuk aktivitas sehari-hari."
  },
  {
    id: 2,
    name: "Hoodie Premium",
    price: 250000,
    category: "Fashion",
    image: "/images/hoodie-1.jpg",
    rating: 4.7,
    description: "Hoodie dengan bahan nyaman dan desain modern."
  }
];
```

---

# 28. Fitur Berdasarkan Prioritas

## Prioritas Tinggi

- Home
- Products
- Product Detail
- Search
- Category
- Cart
- Checkout
- Responsive UI

## Prioritas Menengah

- Login
- Register
- Loading state
- Empty state
- Error state
- Toast notification

## Prioritas Rendah

- Wishlist
- Review
- Order history
- Profile
- Admin dashboard

---

# 29. Tahapan Pengerjaan

## Tahap 1 — Setup

- [ ] Membuat project Next.js
- [ ] Menentukan struktur folder
- [ ] Membuat global CSS
- [ ] Menyiapkan data produk
- [ ] Menyiapkan gambar

## Tahap 2 — Navbar & Layout

- [ ] Navbar
- [ ] Footer
- [ ] Responsive navigation
- [ ] Layout global

## Tahap 3 — Home

- [ ] Hero
- [ ] Category
- [ ] Product section
- [ ] Promo
- [ ] Footer

## Tahap 4 — Product

- [ ] Product list
- [ ] Product card
- [ ] Search
- [ ] Filter
- [ ] Sort
- [ ] Product detail

## Tahap 5 — Cart

- [ ] Add to cart
- [ ] Remove
- [ ] Quantity
- [ ] Total
- [ ] LocalStorage

## Tahap 6 — Checkout

- [ ] Form
- [ ] Validation
- [ ] Payment selection
- [ ] Order summary
- [ ] Success page

## Tahap 7 — Finishing

- [ ] Responsive
- [ ] Loading state
- [ ] Empty state
- [ ] Error state
- [ ] Testing
- [ ] Perbaikan UI

---

# 30. Testing Checklist

## Navigation

- [ ] Semua link dapat diklik.
- [ ] Navbar bekerja.
- [ ] Mobile menu bekerja.

## Product

- [ ] Product tampil.
- [ ] Search bekerja.
- [ ] Filter bekerja.
- [ ] Detail produk bekerja.

## Cart

- [ ] Add to cart bekerja.
- [ ] Quantity bekerja.
- [ ] Delete bekerja.
- [ ] Total benar.
- [ ] Cart tetap tersimpan setelah refresh.

## Checkout

- [ ] Form dapat diisi.
- [ ] Validasi bekerja.
- [ ] Total benar.
- [ ] Success page muncul.

## Responsive

- [ ] Desktop.
- [ ] Tablet.
- [ ] Mobile.

---

# 31. Definition of Done

Project frontend dianggap selesai jika:

1. Semua halaman utama tersedia.
2. Navigasi antarhalaman bekerja.
3. Product list dapat ditampilkan.
4. Search dan filter bekerja.
5. Product detail dapat dibuka.
6. Produk dapat masuk ke cart.
7. Quantity dapat diubah.
8. Total harga dihitung dengan benar.
9. Checkout dapat digunakan.
10. Responsive di desktop dan mobile.
11. Tidak terdapat error utama pada browser console.
12. UI konsisten dengan design system.

---

# 32. Roadmap Pengembangan

Setelah frontend selesai:

```text
PHASE 1
Frontend
Next.js + CSS
       ↓
PHASE 2
Backend API
       ↓
PHASE 3
Database
       ↓
PHASE 4
Authentication
       ↓
PHASE 5
Payment Gateway
       ↓
PHASE 6
Admin Dashboard
       ↓
PHASE 7
Production
```

Fitur lanjutan:

- Database produk.
- CRUD produk.
- Manajemen stok.
- Akun pengguna.
- Riwayat pesanan.
- Wishlist.
- Review produk.
- Payment gateway.
- Dashboard admin.
- Sistem pengiriman.

---

# 33. Kesimpulan

Nexezy dirancang sebagai project e-commerce frontend menggunakan Next.js.

Fokus utama versi pertama adalah:

> **Membuat website e-commerce yang modern, responsive, mudah digunakan, dan memiliki alur belanja yang jelas.**

Urutan pengerjaan yang disarankan:

```text
Setup
 ↓
Navbar
 ↓
Home
 ↓
Products
 ↓
Product Detail
 ↓
Cart
 ↓
Checkout
 ↓
Responsive
 ↓
Testing
```

Dengan urutan tersebut, project dapat dikerjakan secara bertahap tanpa langsung membuat fitur yang terlalu kompleks.
