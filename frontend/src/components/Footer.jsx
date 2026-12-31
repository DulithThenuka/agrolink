import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-botanical text-canvas/85 border-t border-botanical-700 mt-auto font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand Colophon */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-canvas text-botanical flex items-center justify-center">
                <Sprout className="w-4 h-4" />
              </div>
              <span className="font-display text-2xl font-semibold tracking-tight text-canvas">
                AgroLink
              </span>
            </Link>
            <p className="text-sm text-canvas/70 max-w-sm leading-relaxed">
              Sri Lanka&rsquo;s agricultural intelligence and direct-trade network connecting growers, commercial buyers, input suppliers, and field agronomists.
            </p>
            <div className="pt-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-botanical-200">
              <ShieldCheck className="w-4 h-4 text-ochre-500" />
              <span>DOA Verified Standards &middot; Escrow Protected</span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical-300">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-canvas/75">
              <li>
                <Link to="/crops" className="hover:text-canvas transition-colors">
                  Crop Marketplace
                </Link>
              </li>
              <li>
                <Link to="/advisor" className="hover:text-canvas transition-colors">
                  AI Crop Insights
                </Link>
              </li>
              <li>
                <Link to="/equipment-rental" className="hover:text-canvas transition-colors">
                  Equipment Rental
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-canvas transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/gov-intelligence" className="hover:text-canvas transition-colors">
                  Government Intelligence
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical-300">
              Ecosystem
            </h3>
            <ul className="space-y-2.5 text-sm text-canvas/75">
              <li>
                <Link to="/experts" className="hover:text-canvas transition-colors">
                  Agricultural Experts
                </Link>
              </li>
              <li>
                <Link to="/supplier-marketplace" className="hover:text-canvas transition-colors">
                  Supplier Marketplace
                </Link>
              </li>
              <li>
                <Link to="/contracts" className="hover:text-canvas transition-colors">
                  Forward Contracts
                </Link>
              </li>
              <li>
                <Link to="/waste-reduction" className="hover:text-canvas transition-colors">
                  Waste Reduction
                </Link>
              </li>
              <li>
                <Link to="/ai-assistant" className="hover:text-canvas transition-colors">
                  Multilingual AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Governance & Trust */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical-300">
              Governance
            </h3>
            <ul className="space-y-2.5 text-sm text-canvas/75">
              <li>
                <Link to="/contracts" className="inline-flex items-center gap-1 hover:text-canvas transition-colors">
                  <span>Contract Terms</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link to="/price-prediction" className="hover:text-canvas transition-colors">
                  Benchmark Pricing
                </Link>
              </li>
              <li>
                <Link to="/gov-intelligence" className="hover:text-canvas transition-colors">
                  DOA Standards &amp; Data
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-canvas transition-colors">
                  Escrow &amp; Disputes
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-canvas/55">
          <p>&copy; {new Date().getFullYear()} AgroLink Sri Lanka. All rights reserved.</p>
          <p>7.8731&deg; N, 80.7718&deg; E &middot; Direct Agrarian Exchange</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
