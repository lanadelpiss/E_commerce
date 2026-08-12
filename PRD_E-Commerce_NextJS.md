# PRD — E-Commerce Next.js

## 1. Informasi Project

**Nama:** Nexezy  
**Jenis:** Web E-Commerce  
**Platform:** Web  
**Teknologi:** Next.js, React, HTML/JSX, CSS, JavaScript  
**Tahap awal:** Frontend only

---

## 2. Gambaran Umum

Nexezy adalah website e-commerce untuk menampilkan dan menjual berbagai produk seperti fashion, sepatu, elektronik, gadget, dan aksesoris.

Versi pertama berfokus pada frontend sehingga belum menggunakan backend, database, atau payment gateway sungguhan.

Tujuan utama:
- Membuat tampilan e-commerce modern dan responsif.
- Memudahkan pengguna mencari dan melihat produk.
- Menyediakan simulasi keranjang dan checkout.
- Menjadi project sekolah/portofolio berbasis Next.js.

---

## 3. Target Pengguna

- Pengunjung yang ingin melihat produk.
- Pengguna yang ingin mencari dan memfilter produk.
- Pengguna yang ingin memasukkan produk ke keranjang.
- Pengguna yang ingin melakukan simulasi checkout.

---

## 4. Teknologi

| Teknologi | Fungsi |
|---|---|
| Next.js | Framework utama |
| React | Membuat komponen UI |
| HTML/JSX | Struktur halaman |
| CSS | Styling dan responsive design |
| JavaScript | Interaksi website |
| LocalStorage | Penyimpanan cart sementara |

---

## 5. Halaman Website

### 5.1 Home

Isi:
- Navbar
- Hero banner
- Kategori produk
- Produk terbaru
- Produk terlaris
- Promo
- Footer

### 5.2 Products

Fitur:
- Menampilkan semua produk
- Search produk
- Filter kategori
- Filter harga
- Sorting
- Product card

### 5.3 Product Detail

Menampilkan:
- Foto produk
- Nama produk
- Harga
- Rating
- Deskripsi
- Quantity
- Tombol tambah ke keranjang

### 5.4 Cart

Fitur:
- Menampilkan produk yang dipilih
- Menambah quantity
- Mengurangi quantity
- Menghapus produk
- Menghitung subtotal
- Menghitung total

### 5.5 Checkout

Menampilkan:
- Form nama
- Alamat
- Nomor HP
- Metode pembayaran
- Ringkasan pesanan
- Total pembayaran
- Tombol buat pesanan

Pada versi frontend, proses pembayaran hanya berupa simulasi.

### 5.6 Login

Form:
- Email
- Password
- Tombol login
- Link register

### 5.7 Register

Form:
- Nama
- Email
- Password
- Konfirmasi password
- Tombol register

---

## 6. Struktur Folder

```text
nexezy/
├── app/
│   ├── page.jsx
│   ├── products/
│   │   └── page.jsx
│   ├── product/
│   │   └── [id]/
│   │       └── page.jsx
│   ├── cart/
│   │   └── page.jsx
│   ├── checkout/
│   │   └── page.jsx
│   ├── login/
│   │   └── page.jsx
│   ├── register/
│   │   └── page.jsx
│   ├── globals.css
│   └── layout.jsx
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── ProductGrid.jsx
│   ├── SearchBar.jsx
│   ├── CategoryCard.jsx
│   └── CartItem.jsx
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

## 7. Komponen Utama

### Navbar
Berisi:
- Logo
- Home
- Products
- Categories
- Search
- Cart
- Login

### ProductCard
Berisi:
- Gambar produk
- Nama produk
- Rating
- Harga
- Tombol Add to Cart

### CartItem
Berisi:
- Gambar produk
- Nama produk
- Harga
- Quantity
- Tombol tambah/kurang
- Tombol hapus

### Footer
Berisi:
- Informasi website
- About
- Contact
- Privacy
- Terms
- Copyright

---

## 8. Data Produk

Data produk untuk tahap frontend dapat disimpan dalam file `data/products.js`.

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
  },
  {
    id: 2,
    name: "Hoodie Premium",
    price: 250000,
    category: "Fashion",
    image: "/images/hoodie-1.jpg",
    rating: 4.7,
  },
];
```

---

## 9. Fitur Utama

### MVP — Versi Pertama

- [ ] Home page
- [ ] Navbar
- [ ] Footer
- [ ] Product list
- [ ] Product detail
- [ ] Search
- [ ] Filter kategori
- [ ] Add to cart
- [ ] Remove from cart
- [ ] Update quantity
- [ ] Perhitungan total
- [ ] Checkout
- [ ] Responsive design

### Pengembangan Berikutnya

- [ ] Login
- [ ] Register
- [ ] User profile
- [ ] Backend
- [ ] Database
- [ ] Authentication
- [ ] Payment gateway
- [ ] Admin dashboard
- [ ] Order history

---

## 10. User Flow

```text
User
  ↓
Home
  ↓
Products
  ↓
Pilih Produk
  ↓
Product Detail
  ↓
Add to Cart
  ↓
Cart
  ↓
Checkout
  ↓
Isi Data
  ↓
Pilih Pembayaran
  ↓
Konfirmasi
  ↓
Order Success
```

---

## 11. Desain UI/UX

### Gaya

- Modern
- Minimalis
- Bersih
- Mudah digunakan
- Responsive

### Elemen desain

- Card dengan border-radius
- Shadow tipis
- Hover effect
- Transition
- Responsive grid
- Mobile-friendly navigation

### Responsive

Website harus dapat digunakan pada:
- Desktop
- Laptop
- Tablet
- Smartphone

---

## 12. Tahapan Pengerjaan

### Tahap 1 — Setup Project

1. Membuat project Next.js.
2. Membuat struktur folder.
3. Menyiapkan global CSS.
4. Menyiapkan data produk.

### Tahap 2 — Membuat UI

1. Navbar.
2. Hero section.
3. Category section.
4. Product card.
5. Product grid.
6. Footer.

### Tahap 3 — Halaman Produk

1. Product list.
2. Search.
3. Filter.
4. Product detail.

### Tahap 4 — Shopping Cart

1. Add to cart.
2. Remove item.
3. Update quantity.
4. Hitung subtotal.
5. Hitung total.
6. Simpan cart menggunakan LocalStorage.

### Tahap 5 — Checkout

1. Form data pembeli.
2. Metode pembayaran.
3. Order summary.
4. Simulasi order success.

### Tahap 6 — Testing

Periksa:
- Tampilan desktop.
- Tampilan mobile.
- Navigasi.
- Search.
- Filter.
- Cart.
- Checkout.
- Error pada console.

---

## 13. Kriteria Selesai

Project dianggap selesai apabila:

- Semua halaman utama dapat dibuka.
- Navigasi antarhalaman berjalan.
- Produk dapat ditampilkan.
- Search dan filter bekerja.
- Produk dapat ditambahkan ke cart.
- Quantity dapat diubah.
- Total harga dihitung dengan benar.
- Checkout dapat digunakan sebagai simulasi.
- Website responsive.
- Tidak ada error utama di browser console.

---

## 14. Pengembangan Masa Depan

Setelah frontend selesai, project dapat dikembangkan menjadi e-commerce penuh dengan:

```text
Frontend
   ↓
Next.js
   ↓
Backend / API
   ↓
Database
   ↓
Authentication
   ↓
Payment Gateway
```

Fitur tambahan:
- Dashboard admin
- CRUD produk
- Manajemen stok
- Manajemen pesanan
- Riwayat transaksi
- Wishlist
- Review produk
- Notifikasi
