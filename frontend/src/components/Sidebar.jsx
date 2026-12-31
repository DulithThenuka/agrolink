import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Sprout,
  PlusCircle,
  ShoppingBag,
  FileText,
  Wrench,
  Tractor,
  Truck,
  BrainCircuit,
  Scan,
  TrendingUp,
  Landmark,
  Users,
  User,
  LogOut,
  UserCheck,
  Bot,
  Bell,
  CloudSun,
} from 'lucide-react';

export const Sidebar = () => {
  const {
    isFarmer, isBuyer, isBusinessBuyer, isLogistics,
    isExpert, isAgriculturalExpert, isSupplier, isAdmin,
    logout, user,
  } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) => `
    group flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all relative
    ${
      isActive(path)
        ? 'bg-botanical text-canvas font-semibold shadow-2xs'
        : 'text-ink-muted hover:bg-parchment/80 hover:text-botanical'
    }
  `;

  const iconClass = (path) => `
    w-4 h-4 shrink-0 transition-colors
    ${isActive(path) ? 'text-botanical-200' : 'text-ink-subtle group-hover:text-botanical-600'}
  `;

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white/90 border-r border-hairline sticky top-[61px] h-[calc(100vh-61px)] overflow-y-auto shrink-0 p-4 space-y-6 z-40 select-none font-sans">

      {/* ── 01 / OVERVIEW ── */}
      <div className="space-y-1.5">
        <div className="px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          01 &middot; Overview
        </div>
        <nav className="space-y-0.5">
          <Link to="/dashboard" className={linkClass('/dashboard')}>
            <LayoutDashboard className={iconClass('/dashboard')} />
            <span>Farm Overview</span>
          </Link>
          <Link to="/crops" className={linkClass('/crops')}>
            <Sprout className={iconClass('/crops')} />
            <span>Crop Marketplace</span>
          </Link>
          {(isFarmer || isAdmin) && (
            <Link to="/crops/add" className={linkClass('/crops/add')}>
              <PlusCircle className={iconClass('/crops/add')} />
              <span>Add Harvest Batch</span>
            </Link>
          )}
          <Link to="/notifications" className={linkClass('/notifications')}>
            <Bell className={iconClass('/notifications')} />
            <span>Alerts &amp; Notifications</span>
          </Link>
          <Link to="/weather" className={linkClass('/weather')}>
            <CloudSun className={iconClass('/weather')} />
            <span>Weather Intelligence</span>
          </Link>
        </nav>
      </div>

      {/* ── 02 / INTELLIGENCE ── */}
      <div className="space-y-1.5 pt-2 border-t border-hairline">
        <div className="px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          02 &middot; Intelligence
        </div>
        <nav className="space-y-0.5">
          {(isFarmer || isExpert || isAgriculturalExpert || isAdmin) && (
            <>
              <Link to="/disease-detection" className={linkClass('/disease-detection')}>
                <Scan className={iconClass('/disease-detection')} />
                <span>Disease Detection</span>
              </Link>
              <Link to="/advisor" className={linkClass('/advisor')}>
                <BrainCircuit className={iconClass('/advisor')} />
                <span>Crop Advisor</span>
              </Link>
            </>
          )}
          <Link to="/price-prediction" className={linkClass('/price-prediction')}>
            <TrendingUp className={iconClass('/price-prediction')} />
            <span>Price Prediction</span>
          </Link>
          <Link to="/ai-assistant" className={linkClass('/ai-assistant')}>
            <Bot className={iconClass('/ai-assistant')} />
            <span>AI Assistant</span>
          </Link>
        </nav>
      </div>

      {/* ── 03 / EXCHANGE & OPS ── */}
      <div className="space-y-1.5 pt-2 border-t border-hairline">
        <div className="px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          03 &middot; Exchange
        </div>
        <nav className="space-y-0.5">
          <Link to="/experts" className={linkClass('/experts')}>
            <UserCheck className={iconClass('/experts')} />
            <span>Agricultural Experts</span>
          </Link>
          <Link to="/equipment-rental" className={linkClass('/equipment-rental')}>
            <Tractor className={iconClass('/equipment-rental')} />
            <span>Equipment Rental</span>
          </Link>
          <Link to="/supplier-marketplace" className={linkClass('/supplier-marketplace')}>
            <Wrench className={iconClass('/supplier-marketplace')} />
            <span>Supplier Marketplace</span>
          </Link>
          {(isFarmer || isBuyer || isBusinessBuyer || isAdmin) && (
            <Link to="/contracts" className={linkClass('/contracts')}>
              <FileText className={iconClass('/contracts')} />
              <span>Contracts</span>
            </Link>
          )}
          {(isBuyer || isBusinessBuyer || isFarmer || isSupplier || isAdmin) && (
            <Link to="/orders" className={linkClass('/orders')}>
              <ShoppingBag className={iconClass('/orders')} />
              <span>Orders</span>
            </Link>
          )}
          {(isLogistics || isFarmer || isBuyer || isBusinessBuyer || isAdmin) && (
            <Link to="/logistics" className={linkClass('/logistics')}>
              <Truck className={iconClass('/logistics')} />
              <span>Logistics</span>
            </Link>
          )}
        </nav>
      </div>

      {/* ── 04 / NETWORK ── */}
      <div className="space-y-1.5 pt-2 border-t border-hairline">
        <div className="px-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
          04 &middot; Network
        </div>
        <nav className="space-y-0.5">
          <Link to="/gov-intelligence" className={linkClass('/gov-intelligence')}>
            <Landmark className={iconClass('/gov-intelligence')} />
            <span>Government Intelligence</span>
          </Link>
          <Link to="/community" className={linkClass('/community')}>
            <Users className={iconClass('/community')} />
            <span>Community</span>
          </Link>
        </nav>
      </div>

      {/* ── ACCOUNT FOOTER ── */}
      <div className="pt-4 border-t border-hairline space-y-1.5 mt-auto">
        <div className="px-3 py-2 bg-parchment/70 rounded-xl border border-hairline flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">Role</span>
          <span className="font-mono text-[10px] font-semibold text-botanical bg-white px-2 py-0.5 rounded-md border border-hairline">
            {user?.role?.replace('ROLE_', '') || 'MEMBER'}
          </span>
        </div>

        <Link to="/profile" className={linkClass('/profile')}>
          <User className={iconClass('/profile')} />
          <span>Profile Settings</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-terracotta-700 hover:bg-terracotta-50 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-terracotta shrink-0" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
