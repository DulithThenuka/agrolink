import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TopographicFieldCanvas } from '../components/craft/TopographicFieldCanvas';
import { Badge } from '../components/ui/Primitives';
import {
  Sprout,
  AlertCircle,
  Loader2,
  User,
  Mail,
  Lock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Eye,
  EyeOff,
  Wheat,
  Tractor,
  Store,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';

const ROLE_OPTIONS = [
  {
    id: 'FARMER',
    code: 'GROWER',
    title: 'Farmer',
    desc: 'Manage crops, run AI diagnostics, and sell harvests directly.',
    icon: Wheat,
  },
  {
    id: 'LOGISTICS_PROVIDER',
    code: 'OPERATOR',
    title: 'Equipment & Driver',
    desc: 'Provide tractors, harvesters, and cold-chain transport.',
    icon: Tractor,
  },
  {
    id: 'SUPPLIER',
    code: 'SUPPLIER',
    title: 'Input Supplier',
    desc: 'Supply certified seeds, fertilizers, and farm hardware.',
    icon: Store,
  },
  {
    id: 'BUYER',
    code: 'BUYER',
    title: 'Commercial Buyer',
    desc: 'Source fresh lots and lock escrow-backed forward contracts.',
    icon: ShoppingBag,
  },
];

export const Register = () => {
  const [role, setRole] = useState('FARMER');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!location.trim()) {
      setError('Please provide your location or district.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    const res = await register(name.trim(), email.trim(), password, location.trim(), role);
    if (res.success) {
      if (res.autoLoggedIn) {
        if (
          res.role === 'LOGISTICS' ||
          res.role === 'ROLE_LOGISTICS' ||
          res.role === 'LOGISTICS_PROVIDER' ||
          res.role === 'ROLE_LOGISTICS_PROVIDER'
        ) {
          navigate('/logistics', { replace: true });
        } else if (res.role === 'SUPPLIER' || res.role === 'ROLE_SUPPLIER') {
          navigate('/supplier-marketplace', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      } else {
        navigate('/login', { replace: true });
      }
    } else {
      setError(res.message || 'Unable to create your account. Please try again.');
    }
  };

  return (
    <div className="relative bg-canvas min-h-screen text-ink font-sans flex flex-col justify-between overflow-hidden">
      <div className="absolute inset-0 opacity-60 pointer-events-none">
        <TopographicFieldCanvas theme="light" />
      </div>

      {/* ── MINIMAL AUTH HEADER ── */}
      <header className="relative z-10 border-b border-hairline bg-canvas/85 backdrop-blur-md py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-botanical text-canvas flex items-center justify-center">
              <Sprout className="w-4 h-4" />
            </div>
            <span className="font-display text-xl font-semibold tracking-tight text-botanical">
              AgroLink
            </span>
          </Link>

          <div className="text-xs sm:text-sm text-ink-muted font-medium flex items-center gap-2">
            <span className="hidden sm:inline">Already registered?</span>
            <Link
              to="/login"
              className="text-botanical font-semibold hover:text-terracotta transition-colors"
            >
              Sign in &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* ── MAIN REGISTRATION CONTAINER ── */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex items-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start w-full">

          {/* LEFT COLUMN: ROLE SELECTION & FORM */}
          <div className="lg:col-span-7 max-w-2xl w-full mx-auto lg:mx-0 space-y-6">
            <div className="space-y-2 text-left">
              <Badge tone="botanical" dot>
                Account Onboarding
              </Badge>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-botanical">
                How will you use AgroLink?
              </h1>
              <p className="text-sm text-ink-muted">
                Select your role across the agricultural value chain to tailor your workspace.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-terracotta-50 border border-terracotta-200 flex items-center gap-2.5 text-terracotta-700 text-xs font-semibold text-left">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* ROLE SELECTION GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {ROLE_OPTIONS.map((item) => {
                const Icon = item.icon;
                const isSelected = role === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 relative ${
                      isSelected
                        ? 'border-botanical bg-botanical-50/70 ring-1 ring-botanical/20'
                        : 'border-hairline bg-white/95 hover:border-hairline-strong'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'bg-botanical text-canvas'
                          : 'bg-parchment text-botanical-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="space-y-0.5 flex-1 pr-5">
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-subtle block">
                        {item.code}
                      </span>
                      <h3 className="text-sm font-semibold text-botanical leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-ink-muted leading-snug pt-0.5">
                        {item.desc}
                      </p>
                    </div>

                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-botanical absolute top-3.5 right-3.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* REGISTRATION FORM */}
            <form
              onSubmit={handleSubmit}
              className="bg-white/95 backdrop-blur-sm border border-hairline rounded-2xl p-6 sm:p-7 space-y-4 text-left shadow-editorial"
            >
              <div className="border-b border-hairline pb-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Credentials &amp; District
                </span>
                <h3 className="font-display text-lg font-semibold text-botanical mt-0.5">
                  Your Account Information
                </h3>
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-[10px] font-semibold text-ink-muted uppercase tracking-[0.14em]">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sunil Gunawardena"
                    required
                    className="agri-input pl-10 py-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[10px] font-semibold text-ink-muted uppercase tracking-[0.14em]">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@agrolink.lk"
                      required
                      className="agri-input pl-10 py-2.5"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-[10px] font-semibold text-ink-muted uppercase tracking-[0.14em]">
                    Location / District
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Welimada, Badulla"
                      required
                      className="agri-input pl-10 py-2.5"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[10px] font-semibold text-ink-muted uppercase tracking-[0.14em]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      required
                      className="agri-input pl-10 pr-11 py-2.5"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-botanical transition cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block font-mono text-[10px] font-semibold text-ink-muted uppercase tracking-[0.14em]">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      required
                      className="agri-input pl-10 py-2.5"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full agri-btn-primary py-3.5 text-sm cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-ink-subtle">
                  By creating an account, you agree to the AgroLink Terms of Service and Escrow Charter.
                </p>
              </div>
            </form>

            <p className="text-xs text-ink-muted flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-botanical-600 shrink-0" />
              <span>Your account details are encrypted and used exclusively for platform operations.</span>
            </p>
          </div>

          {/* RIGHT COLUMN: FIELD VISUAL + LIQUID GLASS OVERLAY */}
          <div className="lg:col-span-5 relative hidden lg:block sticky top-16">
            <div className="relative rounded-2xl overflow-hidden border border-hairline-strong shadow-editorial bg-parchment">
              <img
                src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1000&auto=format&fit=crop&q=80"
                alt="Sri Lankan agricultural terraced fields"
                className="w-full h-[560px] object-cover object-center"
                onError={(e) => {
                  e.target.src =
                    'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1000&auto=format&fit=crop&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-botanical-900/55 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 liquid-glass rounded-xl p-4 space-y-2 text-left">
                <div className="flex items-center justify-between">
                  <Badge tone="botanical" dot>Trusted Exchange</Badge>
                  <span className="font-mono text-[10px] text-ink-subtle uppercase tracking-wider">
                    25 Districts
                  </span>
                </div>
                <h3 className="font-display text-base font-semibold text-botanical">
                  Built for growers. Engineered for direct trade.
                </h3>
                <p className="text-xs text-ink-muted leading-snug">
                  Join verified farmers, equipment operators, input suppliers, and buyers settling directly via escrow.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="relative z-10 border-t border-hairline py-4 px-4 text-center font-mono text-[11px] text-ink-subtle">
        &copy; {new Date().getFullYear()} AgroLink Sri Lanka &middot; Direct Agrarian Exchange
      </footer>
    </div>
  );
};

export default Register;
