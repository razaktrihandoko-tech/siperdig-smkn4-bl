import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, KeyRound, Lock, User } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

export default function LoginPage() {
  const { login } = useLibrary();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(username, password);
    if (!res.ok) {
      setError(res.error);
    }
  };

  const handleFillDemo = () => {
    setUsername('Andy');
    setPassword('Admin123');
    setError('');
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 bg-[#0B0F14]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(30, 41, 59, 0.55) 0%, rgba(11, 15, 20, 0) 70%)',
      }}
    >
      <div className="w-full max-w-[448px] rounded-lg bg-[#121821] border border-[#263141] p-6 sm:p-8 shadow-2xl">
        {/* Header with official logo in white container */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-sm mb-4">
            <img
              src="/logo-smkn4.png"
              alt="Logo Resmi SMKN 4 Bandar Lampung"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-[24px] leading-8 font-semibold tracking-tight text-[#F1F5F9]">
            SIPERDIG
          </h1>
          <p className="mt-1 text-[13px] leading-5 text-[#94A3B8]">
            Sistem Informasi Perpustakaan Digital
            <br />
            SMKN 4 Bandar Lampung
          </p>
        </div>

        {/* Error Feedback */}
        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg bg-[#881337]/70 border border-[#FDA4AF]/35 px-3.5 py-2.5 text-[13px] text-[#FDA4AF]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="login-username"
              className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
            >
              Username Petugas
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="login-username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full min-h-[42px] pl-10 pr-3.5 rounded-lg bg-[#161E29] border border-[#263141] text-[14px] text-[#F1F5F9] placeholder:text-[#94A3B8]/70 focus:outline-none focus:border-[#64748B] focus:ring-2 focus:ring-[#64748B]/40 transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-[13px] font-medium text-[#F1F5F9] mb-1.5"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full min-h-[42px] pl-10 pr-11 rounded-lg bg-[#161E29] border border-[#263141] text-[14px] text-[#F1F5F9] placeholder:text-[#94A3B8]/70 focus:outline-none focus:border-[#64748B] focus:ring-2 focus:ring-[#64748B]/40 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B] transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[44px] mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F1F5F9] text-[#0B0F14] text-[14px] font-semibold hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] active:scale-[0.99] transition-all"
          >
            <span>Masuk ke Dashboard</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        {/* Demo Account Helper */}
        <div className="mt-5 pt-4 border-t border-[#263141] flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <p className="text-[12px] text-[#94A3B8]">
            Demo:{' '}
            <span className="font-mono text-[#CBD5E1]">Andy</span> /{' '}
            <span className="font-mono text-[#CBD5E1]">Admin123</span>
          </p>
          <button
            type="button"
            onClick={handleFillDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E293B] border border-[#263141] text-[12px] font-medium text-[#F1F5F9] hover:bg-[#293548] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#64748B] transition-colors"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#94A3B8]" aria-hidden="true" />
            <span>Isi Akun Demo</span>
          </button>
        </div>

        <p className="mt-5 text-center text-[11px] leading-4 text-[#94A3B8]">
          Akses terbatas hanya untuk petugas perpustakaan SMKN 4 Bandar Lampung.
        </p>
      </div>
    </div>
  );
}
