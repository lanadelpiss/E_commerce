"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/icons";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import { useToast } from "@/context/ToastContext";
import { authenticate, setStoredUser } from "@/utils/auth";

export default function LoginPage() {
  const router = useRouter();
  const { show } = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const setField = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Format email tidak valid";
    if (form.password.length < 6)
      next.password = "Password minimal 6 karakter";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setLoading(true);
    // Simulasi proses login
    setTimeout(() => {
      const user = authenticate(form.email, form.password);
      if (user) {
        setStoredUser(user);
        show(`Selamat datang kembali, ${user.name.split(" ")[0]}! 👋`, "success");
        router.push(user.role === "admin" ? "/admin" : "/");
      } else {
        setLoading(false);
        setErrors({
          password: "Email atau password salah. Coba lagi ya!",
        });
      }
    }, 900);
  };

  const fillDemo = () => {
    setForm({ email: "demo@nexezy.id", password: "demo123" });
    setErrors({});
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__brand">
          <Logo size="lg" />
          <h1 className="auth-card__title">Selamat Datang Kembali!</h1>
          <p className="auth-card__sub">
            Masuk untuk melanjutkan belanja menyenangkanmu
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {errors.password && (
            <div className="auth-alert auth-alert--error">
              <Icon name="alert" size={16} />
              {errors.password}
            </div>
          )}

          <div className={`field ${errors.email ? "field--error" : ""}`}>
            <label className="field__label" htmlFor="login-email">
              Email <span>*</span>
            </label>
            <input
              id="login-email"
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
            <label className="field__label" htmlFor="login-password">
              Password <span>*</span>
            </label>
            <div className="password-wrap">
              <input
                id="login-password"
                className="input"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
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

          <Button type="submit" size="lg" fullWidth loading={loading}>
            Masuk
          </Button>
        </form>

        <button className="auth-demo" onClick={fillDemo} type="button">
          <Icon name="sparkles" size={16} style={{ flexShrink: 0 }} />
          <span>
            Gunakan akun demo: <code>demo@nexezy.id</code> /{" "}
            <code>demo123</code>
          </span>
        </button>

        <button
          className="auth-demo auth-demo--admin"
          onClick={() => {
            setForm({ email: "admin@nexezy.id", password: "admin123" });
            setErrors({});
          }}
          type="button"
        >
          <Icon name="shield" size={16} style={{ flexShrink: 0 }} />
          <span>
            Masuk sebagai Admin: <code>admin@nexezy.id</code> /{" "}
            <code>admin123</code>
          </span>
        </button>

        <p className="auth-card__footer">
          Belum punya akun? <Link href="/register">Daftar Sekarang</Link>
        </p>
      </div>
    </div>
  );
}
