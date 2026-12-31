import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { notificationsAPI } from '../services/api';
import {
  Sprout, LogOut, User as UserIcon, LayoutDashboard,
  Menu, X, ChevronDown, Bell, CheckCheck, ArrowUpRight,
} from 'lucide-react';

export const Navbar = () => {
  const {
    isAuthenticated, user, logout,
    isFarmer, isBuyer, isBusinessBuyer,
    isLogistics, isSupplier, isAdmin,
  } = useAuth();
  const { lang, setLang, t } = useLanguage();

  const [userMenuOpen, setUserMenuOpen]       = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen]   = useState(false);
  const [isScrolled, setIsScrolled]           = useState(false);
  const [notifications, setNotifications]     = useState([]);
  const location  = useLocation();
  const navigate  = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await notificationsAPI.getAll();
      if (res?.data) {
        const list = Array.isArray(res.data) ? res.data : (res.data.data ?? []);
        setNotifications(list);
      }
    } catch {
      // silently handle notification errors
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { fetchNotifications(); }, [fetchNotifications]);
  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    setNotifications([]);
    navigate('/login');
  };

  const handleMarkRead = async (id) => {
    try {
      await notificationsAPI.markRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    }
  };

  const handleMarkAllRead = async () => {
    const unread = notifications.filter((n) => !n.read);
    await Promise.allSettled(unread.map((n) => notificationsAPI.markRead(n.id)));
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const canContract  = isAdmin || isFarmer || isBuyer || isBusinessBuyer;
  const canOrder     = isAdmin || isBuyer  || isBusinessBuyer || isFarmer || isSupplier;
  const canLogistics = isAdmin || isLogistics || isFarmer || isBuyer || isBusinessBuyer;

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) => `
    text-[13px] font-medium transition-colors px-3 py-1.5 rounded-lg
    ${isActive(path)
      ? 'text-botanical bg-botanical-50/90 font-semibold'
      : 'text-ink-muted hover:text-botanical hover:bg-parchment/70'}
  `;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'liquid-glass py-2.5'
          : 'bg-canvas/90 backdrop-blur-md border-b border-hairline py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

        {/* ── LOGO & EDITORIAL WORDMARK ── */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-botanical text-canvas flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <Sprout className="w-4 h-4" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-semibold tracking-tight text-botanical">
              AgroLink
            </span>
            <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
              LK
            </span>
          </div>
        </Link>

        {/* ── DESKTOP NAVIGATION ── */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
          <Link to="/" className={navLinkClass('/')}>
            {t.nav.home}
          </Link>

          {/* Intelligence Dropdown */}
          <div className="relative group py-1">
            <button className="flex items-center gap-1 text-[13px] font-medium text-ink-muted hover:text-botanical px-3 py-1.5 rounded-lg hover:bg-parchment/70 transition-colors cursor-pointer">
              <span>{t.nav.intelligence}</span>
              <ChevronDown className="w-3.5 h-3.5 text-ink-subtle group-hover:text-botanical transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 mt-1.5 w-64 liquid-glass rounded-xl p-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 space-y-0.5">
              <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle border-b border-hairline mb-1">
                Agronomy &amp; Forecasting
              </div>
              <Link to="/disease-detection" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                AI Crop Disease Scanner
              </Link>
              <Link to="/advisor" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                AI Agronomist Advisor
              </Link>
              <Link to="/price-prediction" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                Wholesale Price Prediction
              </Link>
              <Link to="/demand-forecasting" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                National Demand Forecast
              </Link>
              <Link to="/ai-assistant" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                Multilingual AI Assistant
              </Link>
            </div>
          </div>

          <Link to="/equipment-rental" className={navLinkClass('/equipment-rental')}>
            {t.nav.equipment}
          </Link>

          {/* Exchange Dropdown */}
          <div className="relative group py-1">
            <button className="flex items-center gap-1 text-[13px] font-medium text-ink-muted hover:text-botanical px-3 py-1.5 rounded-lg hover:bg-parchment/70 transition-colors cursor-pointer">
              <span>{t.nav.exchange}</span>
              <ChevronDown className="w-3.5 h-3.5 text-ink-subtle group-hover:text-botanical transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 mt-1.5 w-64 liquid-glass rounded-xl p-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 space-y-0.5">
              <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle border-b border-hairline mb-1">
                Direct Trade &amp; Fulfillment
              </div>
              <Link to="/crops" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                Crop &amp; Produce Market
              </Link>
              <Link to="/supplier-marketplace" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                Supplies &amp; Agricultural Inputs
              </Link>
              {canContract && (
                <Link to="/contracts" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                  Forward Purchase Contracts
                </Link>
              )}
              {canOrder && (
                <Link to="/orders" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                  My Orders &amp; Escrow
                </Link>
              )}
              {canLogistics && (
                <Link to="/logistics" className="block px-3 py-2 text-xs font-medium text-ink hover:bg-botanical-50 hover:text-botanical rounded-lg transition-colors">
                  Logistics &amp; Transport
                </Link>
              )}
            </div>
          </div>

          <Link to="/community" className={navLinkClass('/community')}>
            {t.nav.community}
          </Link>

          <Link to="/gov-intelligence" className={navLinkClass('/gov-intelligence')}>
            {t.nav.government}
          </Link>

          {isAuthenticated && (
            <Link to="/dashboard" className={navLinkClass('/dashboard')}>
              {t.nav.dashboard}
            </Link>
          )}
        </nav>

        {/* ── RIGHT ACTIONS ── */}
        <div className="flex items-center gap-2">
          {/* Trilingual Switcher (EN / සිං / தமி) */}
          <div
            className="hidden sm:inline-flex items-center rounded-lg border border-hairline bg-white/80 p-0.5 font-mono text-[10px]"
            role="group"
            aria-label="Language switcher"
          >
            {[
              { code: 'en', label: 'EN' },
              { code: 'si', label: 'සිං' },
              { code: 'ta', label: 'தமி' },
            ].map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                className={`px-2 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-botanical text-canvas'
                    : 'text-ink-muted hover:text-botanical'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {!isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-[13px] font-semibold text-ink hover:text-botanical px-3 py-2 rounded-lg transition-colors"
              >
                {t.nav.signIn}
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold bg-botanical hover:bg-botanical-600 text-canvas px-4 py-2 rounded-xl transition-colors"
              >
                <span>{t.nav.getStarted}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => { setNotifDrawerOpen(!notifDrawerOpen); setUserMenuOpen(false); }}
                  className="p-2 rounded-lg hover:bg-parchment text-ink-muted hover:text-botanical transition relative cursor-pointer"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-terracotta" />
                  )}
                </button>

                {notifDrawerOpen && (
                  <div className="absolute right-0 mt-2 w-80 liquid-glass rounded-2xl p-4 z-50 space-y-3 animate-fade-in">
                    <div className="flex items-center justify-between border-b border-hairline pb-2.5">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Alerts {unreadCount > 0 && `(${unreadCount})`}
                      </span>
                      <div className="flex items-center gap-2.5">
                        {unreadCount > 0 && (
                          <button
                            onClick={handleMarkAllRead}
                            className="text-[11px] text-botanical-600 font-semibold hover:underline flex items-center gap-0.5 cursor-pointer"
                          >
                            <CheckCheck className="w-3 h-3" /> Mark all read
                          </button>
                        )}
                        <button
                          onClick={() => setNotifDrawerOpen(false)}
                          className="text-[11px] text-ink-subtle hover:text-ink cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                      {notifications.length === 0 ? (
                        <p className="text-center text-ink-subtle text-xs py-5">No active notifications.</p>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => handleMarkRead(n.id)}
                            className={`w-full text-left p-2.5 rounded-xl border border-hairline bg-white/80 hover:bg-white transition space-y-1 cursor-pointer ${
                              n.read ? 'opacity-55' : 'opacity-100'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-semibold text-ink">
                              <span>{n.title}</span>
                              <span className="font-mono text-[10px] text-ink-subtle">{n.timestamp}</span>
                            </div>
                            <p className="text-[11px] text-ink-muted leading-snug">{n.message}</p>
                          </button>
                        ))
                      )}
                    </div>

                    <div className="pt-2 border-t border-hairline text-center">
                      <Link
                        to="/notifications"
                        onClick={() => setNotifDrawerOpen(false)}
                        className="text-[11px] font-semibold text-botanical hover:underline"
                      >
                        View all alerts &amp; notifications &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => { setUserMenuOpen(!userMenuOpen); setNotifDrawerOpen(false); }}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-hairline hover:border-hairline-strong text-ink text-xs font-semibold transition cursor-pointer"
                >
                  <div className="w-5 h-5 rounded-full bg-botanical text-canvas font-mono text-[10px] font-semibold flex items-center justify-center">
                    {(user?.name ? user.name.charAt(0) : (user?.email ? user.email.charAt(0) : 'U')).toUpperCase()}
                  </div>
                  <span className="max-w-[116px] truncate hidden sm:inline">{user?.name || 'Account'}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-ink-subtle" />
                </button>

                {userMenuOpen && (
                  <div
                    onMouseLeave={() => setUserMenuOpen(false)}
                    className="absolute right-0 mt-2 w-60 liquid-glass rounded-2xl p-2 z-50 space-y-1 animate-fade-in"
                  >
                    <div className="px-3 py-2.5 bg-parchment/70 rounded-xl border border-hairline mb-1">
                      <p className="text-xs font-semibold text-ink truncate">{user?.name || 'User'}</p>
                      <p className="text-[11px] text-ink-muted truncate">{user?.email}</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-botanical-50 border border-botanical-200 text-botanical-700 font-mono text-[9px] font-semibold uppercase tracking-wider">
                        {user?.role?.replace('ROLE_', '') || 'MEMBER'}
                      </span>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs text-ink hover:bg-parchment/80 rounded-lg transition font-medium"
                    >
                      <UserIcon className="w-3.5 h-3.5 text-ink-subtle" /> Profile Settings
                    </Link>

                    <Link
                      to="/dashboard"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-xs text-ink hover:bg-parchment/80 rounded-lg transition font-medium"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-ink-subtle" /> Dashboard Overview
                    </Link>

                    <div className="h-px bg-hairline my-1" />

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 text-left px-3 py-2 text-xs text-terracotta-700 hover:bg-terracotta-50 rounded-lg font-medium transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Log Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-ink hover:bg-parchment transition cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-canvas border-t border-hairline px-4 py-4 space-y-3 shadow-editorial max-h-[85vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:bg-parchment"
          >
            Home
          </Link>

          <div className="space-y-1">
            <span className="block px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              Intelligence
            </span>
            <Link to="/disease-detection" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-1.5 text-xs font-medium text-ink-muted hover:text-botanical">
              AI Crop Disease Scanner
            </Link>
            <Link to="/advisor" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-1.5 text-xs font-medium text-ink-muted hover:text-botanical">
              AI Agronomist Advisor
            </Link>
            <Link to="/price-prediction" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-1.5 text-xs font-medium text-ink-muted hover:text-botanical">
              Wholesale Price Prediction
            </Link>
          </div>

          <Link
            to="/equipment-rental"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:bg-parchment"
          >
            Equipment
          </Link>

          <div className="space-y-1">
            <span className="block px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              Exchange
            </span>
            <Link to="/crops" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-1.5 text-xs font-medium text-ink-muted hover:text-botanical">
              Crop &amp; Produce Market
            </Link>
            <Link to="/supplier-marketplace" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-1.5 text-xs font-medium text-ink-muted hover:text-botanical">
              Supplies &amp; Agricultural Inputs
            </Link>
          </div>

          <Link
            to="/community"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:bg-parchment"
          >
            Community
          </Link>

          <Link
            to="/gov-intelligence"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:bg-parchment"
          >
            Government
          </Link>

          {!isAuthenticated ? (
            <div className="pt-3 border-t border-hairline flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl border border-hairline bg-white text-ink font-semibold text-sm"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-botanical text-canvas font-semibold text-sm"
              >
                Get Started
              </Link>
            </div>
          ) : (
            <div className="pt-3 border-t border-hairline flex flex-col gap-1">
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-xs font-semibold text-botanical bg-botanical-50"
              >
                Go to Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-terracotta-700 hover:bg-terracotta-50 cursor-pointer"
              >
                Log Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
