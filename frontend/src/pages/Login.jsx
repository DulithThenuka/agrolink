import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TopographicFieldCanvas } from '../components/craft/TopographicFieldCanvas';
import { Badge } from '../components/ui/Primitives';
import {
  Sprout,
  AlertCircle,
  Loader2,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showForgotInfo, setShowForgotInfo] = useState(false);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const redirectTo = queryParams.get('redirect') || null;
  const isExpired = queryParams.get('expired') === 'true';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    const res = await login(email.trim(), password);
    if (res.success) {
      if (redirectTo) {
        navigate(redirectTo, { replace: true });
      } else if (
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
      setError(res.message || 'Incorrect email or password.');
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
            <span className="hidden sm:inline">New to AgroLink?</span>
            <Link
              to="/register"
              className="text-botanical font-semibold hover:text-terracotta transition-colors"
            >
              Create account &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* ── MAIN AUTHENTICATION CONTAINER ── */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex items-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center w-full">

          {/* LEFT COLUMN: AUTHENTICATION FORM */}
          <div className="lg:col-span-6 max-w-lg w-full mx-auto lg:mx-0">
            <div className="bg-white/95 backdrop-blur-sm border border-hairline rounded-2xl p-6 sm:p-8 shadow-editorial space-y-6">
              <div className="space-y-2.5 text-left">
                <Badge tone="botanical" dot>
                  Encrypted Session
                </Badge>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-botanical">
                  Welcome back.
                </h1>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Sign in to manage your farm diagnostics, active harvest lots, and escrow settlements.
                </p>
              </div>

              {isExpired && !error && (
                <div className="p-3.5 rounded-xl bg-ochre-50 border border-ochre-100 flex items-start gap-3 text-ochre-700 text-xs">
                  <ShieldAlert className="w-4 h-4 text-ochre-700 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-left">
                    <span className="font-semibold block text-ink">Session Expired</span>
                    <p>Your login session expired for security. Please sign in again to continue.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3.5 rounded-xl bg-terracotta-50 border border-terracotta-200 flex items-center gap-2.5 text-terracotta-700 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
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
                      placeholder="farmer@agrolink.lk"
                      required
                      autoFocus
                      className="agri-input pl-10 py-3"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block font-mono text-[10px] font-semibold text-ink-muted uppercase tracking-[0.14em]">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotInfo((prev) => !prev)}
                      className="text-xs text-ink-subtle hover:text-botanical cursor-pointer transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                  {showForgotInfo && (
                    <div className="p-3 rounded-xl bg-parchment/80 border border-hairline text-xs text-ink-muted leading-relaxed">
                      To reset your password, contact your district coordinator or email{' '}
                      <a href="mailto:support@agrolink.lk" className="font-semibold text-botanical hover:underline">
                        support@agrolink.lk
                      </a>{' '}
                      from your registered address. Signed-in users can update passwords anytime in Profile Settings.
                    </div>
                  )}
                  <div className="relative">
                    <Lock className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      required
                      className="agri-input pl-10 pr-11 py-3"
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

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-ink-muted select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-hairline-strong text-botanical focus:ring-botanical-500 cursor-pointer"
                    />
                    <span>Remember my login on this device</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full agri-btn-primary py-3.5 text-sm mt-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-4 border-t border-hairline flex items-center gap-2 text-xs text-ink-muted">
                <ShieldCheck className="w-4 h-4 text-botanical-600 shrink-0" />
                <span>Protected by encrypted session verification.</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: FIELD VISUAL + LIQUID GLASS OVERLAY */}
          <div className="lg:col-span-6 relative hidden md:block">
            <div className="relative rounded-2xl overflow-hidden border border-hairline-strong shadow-editorial bg-parchment">
              <img
                src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1000&auto=format&fit=crop&q=80"
                alt="Farmer inspecting crop health data in a Sri Lankan field"
                className="w-full h-[500px] lg:h-[540px] object-cover object-center"
                onError={(e) => {
                  e.target.src =
                    'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1000&auto=format&fit=crop&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-botanical-900/55 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 liquid-glass rounded-xl p-4 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle block">
                    AgroLink Exchange
                  </span>
                  <p className="text-xs font-semibold text-botanical mt-1 max-w-xs">
                    Connecting growers, buyers, agronomists, and input suppliers across Sri Lanka.
                  </p>
                </div>
                <Badge tone="botanical" dot className="hidden sm:inline-flex shrink-0">
                  Verified
                </Badge>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* ── FOOTER NOTE ── */}
      <footer className="relative z-10 border-t border-hairline py-4 px-4 text-center font-mono text-[11px] text-ink-subtle">
        &copy; {new Date().getFullYear()} AgroLink Sri Lanka &middot; Direct Agrarian Exchange
      </footer>
    </div>
  );
};

export default Login;
