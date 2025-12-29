"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // localStorage'dan kullanıcı adı ve şifreyi oku, yoksa varsayılan değerleri kullan
      const savedUsername = localStorage.getItem("admin_username") || "İlkernuran";
      const savedPassword = localStorage.getItem("admin_password") || "3301";

      if (username === savedUsername && password === savedPassword) {
        localStorage.setItem("admin_authenticated", "true");
        onLogin();
      } else {
        setError("Kullanıcı adı veya şifre hatalı!");
        setLoading(false);
      }
    }, 500);
  };

  return (
    <section className="admin-login-section">
      <div className="container">
        <div className="admin-login-container">
          <div className="admin-login-header">
            <Image
              src="/icons/Logo.png"
              alt="TownClub Logo"
              width={80}
              height={80}
              style={{ borderRadius: "50%", objectFit: "cover" }}
            />
            <h1>TownClub</h1>
            <h2>Admin Paneli</h2>
          </div>

          <form onSubmit={handleSubmit} className="admin-login-form">
            <div className="form-group">
              <label htmlFor="username">Kullanıcı Adı</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Kullanıcı adınızı girin"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Şifre</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Şifrenizi girin"
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

