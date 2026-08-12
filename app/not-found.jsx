import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound__code">404</div>
      <h1 className="notfound__title">Halaman Tidak Ditemukan</h1>
      <p className="notfound__desc">
        Maaf, halaman yang kamu cari tidak ada atau sudah dipindahkan. Yuk
        kembali berbelanja!
      </p>
      <Button href="/" size="lg">
        Kembali ke Beranda
      </Button>
    </div>
  );
}
