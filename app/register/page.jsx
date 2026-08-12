"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/icons";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import { useToast } from "@/context/ToastContext";
import {
  registerUser,
  setStoredUser,
  isEmailRegistered,
} from "@/utils/auth";

const initialForm = { name: "", email: "", password: "", confirm: "" };

export default function RegisterPage() {
  const router = useRouter();
  const { show } = useToast();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = "Nama minimal 3 karakter";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Format email tidak valid";
    else if (isEmailRegistered(form.email))
      next.email = "Email sudah terdaftar. Silakan masuk.";
    if (form.password.length < 6)
      next.password = "Password minimal 6 karakter";
    if (form.confirm !== form.password)
      next.confirm = "Konfirmasi password tidak cocok";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      show("Periksa kembali isian form kamu", "error");
      return;
    }

    setLoading(true);
    // Simulasi proses registrasi
    setTimeout(() => {
      const user = {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      };
      registerUser(user);
      setStoredUser({ name: user.name, email: user.email });
      show(`Akun berhasil dibuat. Selamat datang, ${user.name.split(" ")[0]}! 🎉`, "success");
      router.push("/");
    }, 1000);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__brand">
          <Logo size="lg" />
          <h1 className="auth-card__title">Buat Akun Baru</h1>
          <p className="auth-card__sub">
            Daftar gratis dan nikmati kemudahan belanja di Nexezy
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className={`field ${errors.name ? "field--error" : ""}`}>
            <label className="field__label" htmlFor="reg-name">
              Nama Lengkap <span>*</span>
            </label>
            <input
              id="reg-name"
              className="input"
              placeholder="cth: Siti Rahma"
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
            />
            {errors.name && (
              <span className="field__error">
                <Icon name="alert" size={13} />
                {errors.name}
              </span>
            )}
          </div>

          <div className={`field ${errors.email ? "field--error" : ""}`}>
            <label className="field__label" htmlFor="reg-email">
              Email <span>*</span>
            </label>
            <input
              id="reg-email"
              className="input"
              type="email"
              placeholder="nama@email.com"
              value={form.email}
              onChange={(e) => setField("email", e.target.value)}
            />
            {errors.email && (
              <span className="field__error">
                <Icon name="alert" size={13} />
                {errors.email}
              </span>
            )}
          </div>

          <div className={`field ${errors.password ? "field--error" : ""}`}>
            <label className="field__label" htmlFor="reg-password">
              Password <span>*</span>
            </label>
            <div className="password-wrap">
              <input
                id="reg-password"
                className="input"
                type={showPassword ? "text" : "password"}
                placeholder="Minimal 6 karakter"
                value={form.password}
                onChange={(e) => setField("password", e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                <Icon name={showPassword ? "eye-off" : "eye"} size={18} />
              </button>
            </div>
            {errors.password && (
              <span className="field__error">
                <Icon name="alert" size={13} />
                {errors.password}
              </span>
            )}
          </div>

          <div className={`field ${errors.confirm ? "field--error" : ""}`}>
            <label className="field__label" htmlFor="reg-confirm">
              Konfirmasi Password <span>*</span>
            </label>
            <div className="password-wrap">
              <input
                id="reg-confirm"
                className="input"
                type={showConfirm ? "text" : "password"}
                placeholder="Ulangi password"
                value={form.confirm}
                onChange={(e) => setField("confirm", e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Sembunyikan password" : "Tampilkan password"}
              >
                <Icon name={showConfirm ? "eye-off" : "eye"} size={18} />
              </button>
            </div>
            {errors.confirm && (
              <span className="field__error">
                <Icon name="alert" size={13} />
                {errors.confirm}
              </span>
            )}
          </div>

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Daftar Sekarang
          </Button>
        </form>

        <p className="auth-card__footer">
          Sudah punya akun? <Link href="/login">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}
