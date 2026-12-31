import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cropsAPI } from '../services/api';
import { BuyCropModal } from '../components/BuyCropModal';
import { MarketPriceTicker } from '../components/MarketPriceTicker';
import { TopographicFieldCanvas } from '../components/craft/TopographicFieldCanvas';
import { HandDrawnAccent } from '../components/craft/HandDrawnAccent';
import { Badge, SectionHeader, MetricCell } from '../components/ui/Primitives';
import { useMotionReveal } from '../hooks/useMotionReveal';
import {
  ArrowRight,
  ArrowUpRight,
  CloudSun,
  CheckCircle2,
  MapPin,
  ChevronDown,
  Leaf,
  Activity,
} from 'lucide-react';

const MOCK_FEATURED_CROPS = [
  {
    id: 101,
    name: 'Organic Red Tomatoes',
    category: 'Vegetables',
    price: 185,
    quantity: 850,
    location: 'Welimada, Badulla',
    farmerName: 'K. Bandara',
    grade: 'Grade A',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&auto=format&fit=crop&q=80',
    description: 'Field-picked Grade A organic tomatoes. High firmness, suitable for commercial wholesale.',
  },
  {
    id: 102,
    name: 'Certified Samba Paddy',
    category: 'Grains',
    price: 220,
    quantity: 2500,
    location: 'Polonnaruwa',
    farmerName: 'P. Ranasinghe',
    grade: 'DOA Certified',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop&q=80',
    description: 'High-purity Samba paddy grain. Cleaned and dried to 12% moisture content.',
  },
  {
    id: 103,
    name: 'Upcountry Red Potatoes',
    category: 'Vegetables',
    price: 280,
    quantity: 1200,
    location: 'Keppetipola',
    farmerName: 'S. Gunawardena',
    grade: 'Grade A',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&auto=format&fit=crop&q=80',
    description: 'Uniform sizing, pest-free Keppetipola potatoes ready for direct distribution.',
  },
  {
    id: 104,
    name: 'Jaffna Green Chillies',
    category: 'Spices',
    price: 520,
    quantity: 450,
    location: 'Chavakachcheri',
    farmerName: 'T. Vigneswaran',
    grade: 'Grade A',
    imageUrl: 'https://images.unsplash.com/photo-1588879462806-07a5b61f8c0d?w=800&auto=format&fit=crop&q=80',
    description: 'Fresh Jaffna green chillies with high pungency and extended shelf life.',
  },
];

const FAQS = [
  {
    question: 'How does AgroLink help farmers protect their crops from losses?',
    answer:
      'AgroLink combines localized weather risk analysis, AI-powered leaf disease diagnostics, and wholesale market demand forecasts so farmers can act early before environmental factors or pests damage crop yield.',
  },
  {
    question: 'How do Escrow payments secure transactions between buyers and growers?',
    answer:
      'When an order or contract is placed, the buyer deposits funds into a secure escrow account. The grower dispatches verified produce, and funds are released automatically upon delivery confirmation, eliminating payment defaults.',
  },
  {
    question: 'Can farmers and cooperatives rent equipment directly through AgroLink?',
    answer:
      'Yes. Growers can browse and book verified machinery including 4WD tractors, combine harvesters, sprayers, and transport trucks from nearby equipment owners and service providers.',
  },
  {
    question: 'How are official government advisories and price data integrated?',
    answer:
      'AgroLink connects with regional wholesale market arrival data and Department of Agriculture guidelines to provide transparent benchmark prices, surplus alerts, and national food security intelligence.',
  },
];

const CAPABILITIES = [
  {
    index: '02',
    title: 'Equipment & Operators',
    description: 'Book 4WD tractors, combine harvesters, and cold-chain transport from verified regional operators.',
    path: '/equipment-rental',
    authRequired: true,
    tag: 'Field Machinery',
  },
  {
    index: '03',
    title: 'Agricultural Inputs',
    description: 'Source certified hybrid seeds, organic fertilizers, and irrigation supplies from vetted dealers.',
    path: '/supplier-marketplace',
    authRequired: true,
    tag: 'Certified Supply',
  },
  {
    index: '04',
    title: 'Direct Crop Exchange',
    description: 'Connect growers directly with commercial buyers, lock forward contracts, and settle via escrow.',
    path: '/crops',
    authRequired: false,
    tag: 'Zero Middlemen',
  },
  {
    index: '05',
    title: 'Government Intelligence',
    description: 'Review Department of Agriculture advisories, buffer stock telemetry, and district price benchmarks.',
    path: '/gov-intelligence',
    authRequired: true,
    tag: 'DOA Benchmarks',
  },
];

const STAKEHOLDERS = [
  {
    code: 'GROWER',
    title: 'Farmers & Cooperatives',
    detail: 'Smallholders and commercial estates diagnosing risks early and selling harvests directly at fair market rates.',
  },
  {
    code: 'OPERATOR',
    title: 'Machinery & Logistics',
    detail: 'Tractor owners, harvesters, and cold-chain hauliers dispatching verified services across farming districts.',
  },
  {
    code: 'SUPPLIER',
    title: 'Input Dealers',
    detail: 'Certified providers supplying drought-resilient seeds, soil nutrients, and precision irrigation hardware.',
  },
  {
    code: 'POLICY',
    title: 'Agricultural Authorities',
    detail: 'District officers and policymakers monitoring national yield forecasts, surpluses, and food security signals.',
  },
];

export const Home = () => {
  const [featuredCrops, setFeaturedCrops] = useState([]);
  const [loadingCrops, setLoadingCrops] = useState(true);
  const [selectedCropForPurchase, setSelectedCropForPurchase] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const pageRef = useRef(null);
  useMotionReveal(pageRef);

  const navigate = useNavigate();
  const { user, isFarmer, isAuthenticated } = useAuth();

  const isCropOwner = (c) =>
    Boolean(
      isFarmer &&
        c &&
        ((c.farmerId && user?.id && String(c.farmerId) === String(user.id)) ||
          (c.farmerName && user?.name && c.farmerName.toLowerCase() === user.name.toLowerCase()) ||
          (c.farmerEmail && user?.email && c.farmerEmail.toLowerCase() === user.email.toLowerCase()))
    );

  const smartNavigate = (path) => {
    if (isAuthenticated) {
      navigate(path);
    } else {
      navigate(`/login?redirect=${encodeURIComponent(path)}`);
    }
  };

  useEffect(() => {
    const fetchCrops = async () => {
      setLoadingCrops(true);
      try {
        const res = await cropsAPI.getAll();
        if (res?.data && res.data.length > 0) {
          setFeaturedCrops(res.data.slice(0, 4));
        } else {
          setFeaturedCrops(MOCK_FEATURED_CROPS);
        }
      } catch {
        setFeaturedCrops(MOCK_FEATURED_CROPS);
      } finally {
        setLoadingCrops(false);
      }
    };
    fetchCrops();
  }, []);

  return (
    <div ref={pageRef} className="bg-canvas min-h-screen text-ink font-sans">
      {/* Live DEC Benchmark Ticker */}
      <MarketPriceTicker />

      {/* ════════════════════════════════════════════════════════════
          1. HERO SECTION — Editorial Typography + Topographic GLSL + Liquid Glass HUD
         ════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-hairline">
        {/* Subtle interactive topographic contour backdrop */}
        <div className="absolute inset-0 opacity-75 pointer-events-none">
          <TopographicFieldCanvas theme="light" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* LEFT COLUMN: EDITORIAL VALUE PROPOSITION */}
            <div className="lg:col-span-6 space-y-7 text-left">
              <div data-reveal="hero" className="flex items-center gap-3">
                <Badge tone="botanical" dot>
                  Sri Lanka Agrarian Exchange
                </Badge>
                <span className="font-mono text-[11px] text-ink-subtle hidden sm:inline">
                  24 Districts &middot; Live Telemetry
                </span>
              </div>

              <h1
                data-reveal="hero"
                className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-semibold tracking-tight text-botanical leading-[1.06]"
              >
                Protect your harvest{' '}
                <HandDrawnAccent color="#B85D2B">before losses</HandDrawnAccent>{' '}
                take root.
              </h1>

              <p
                data-reveal="hero"
                className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl"
              >
                AgroLink unifies AI leaf-disease diagnostics, regional weather risk, verified farm machinery, and escrow-backed wholesale produce trade in one field-ready platform.
              </p>

              <div data-reveal="hero" className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  onClick={() => smartNavigate('/disease-detection')}
                  className="agri-btn-primary px-6 py-3.5 text-sm cursor-pointer"
                >
                  <span>Run Crop Risk Check</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/crops"
                  className="agri-btn-secondary px-6 py-3.5 text-sm"
                >
                  <span>Browse Live Harvests</span>
                  <ArrowUpRight className="w-4 h-4 text-ink-subtle" />
                </Link>
              </div>

              {/* Hairline Trust Ledger */}
              <div
                data-reveal="hero"
                className="pt-5 border-t border-hairline grid grid-cols-3 gap-4 max-w-lg"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-botanical tabular-nums">0%</span>
                  <p className="text-[11px] text-ink-muted mt-0.5">Middleman markup</p>
                </div>
                <div className="border-l border-hairline pl-4">
                  <span className="font-mono text-sm font-semibold text-botanical tabular-nums">24h</span>
                  <p className="text-[11px] text-ink-muted mt-0.5">Early blight alerts</p>
                </div>
                <div className="border-l border-hairline pl-4">
                  <span className="font-mono text-sm font-semibold text-botanical tabular-nums">Escrow</span>
                  <p className="text-[11px] text-ink-muted mt-0.5">Protected settlement</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: FIELD PHOTOGRAPHY + LIQUID GLASS TELEMETRY HUD */}
            <div data-reveal="hero" className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden border border-hairline-strong shadow-editorial bg-parchment">
                <img
                  src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1200&auto=format&fit=crop&q=80"
                  alt="Farmer inspecting crop health telemetry on a smartphone in the field"
                  className="w-full h-[390px] sm:h-[480px] object-cover object-center"
                  onError={(e) => {
                    e.target.src =
                      'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=1200&auto=format&fit=crop&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-botanical-900/50 via-transparent to-transparent pointer-events-none" />

                {/* LIQUID GLASS HUD 1: AI CROP RISK */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 liquid-glass rounded-xl p-3.5 max-w-[224px]">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      AI Crop Risk
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-ochre-50 text-ochre-700 font-mono font-semibold text-[9px] border border-ochre-100">
                      MODERATE
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-botanical">
                    Tomato &middot; Field 02 (Welimada)
                  </p>
                  <p className="text-[11px] text-ink-muted mt-0.5">
                    Early blight watch recommended
                  </p>
                </div>

                {/* LIQUID GLASS HUD 2: RAINFALL TELEMETRY */}
                <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 liquid-glass rounded-xl p-3.5 max-w-[216px]">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CloudSun className="w-3.5 h-3.5 text-botanical-600" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Rainfall Window
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-semibold text-botanical tabular-nums">
                      68%
                    </span>
                    <span className="font-mono text-[10px] text-ink-subtle">Next 24h</span>
                  </div>
                  <p className="text-[11px] text-botanical-600 font-medium mt-0.5">
                    Optimal window for preventive spray
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          2. AGRICULTURE SNAPSHOT — Architectural Hairline Telemetry Strip
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-hairline rounded-2xl overflow-hidden shadow-hairline">
          <div className="px-5 sm:px-6 py-3.5 border-b border-hairline flex flex-wrap items-center justify-between gap-2 bg-parchment/40">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-botanical-600" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-botanical">
                Today&rsquo;s Agriculture Snapshot
              </span>
            </div>
            <span className="font-mono text-[11px] text-ink-subtle">
              Regional Telemetry &middot; Synced 15m ago
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
            <MetricCell
              label="Central Highlands Weather"
              value="28°C"
              meta="Evening showers · 78% humidity"
            />
            <MetricCell
              label="Active Crop Risk"
              value="Low"
              status={<Badge tone="botanical" dot>Clear</Badge>}
              meta="2 monitored crops · No active blight"
            />
            <MetricCell
              label="Samba Paddy Benchmark"
              value="Rs. 220"
              unit="/kg"
              meta="Dambulla DEC wholesale index"
            />
            <MetricCell
              label="District Advisories"
              value="02"
              status={<Badge tone="ochre">Attention</Badge>}
              meta="Central Province · Drainage watch"
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          3. PLATFORM CAPABILITIES — Asymmetric Hairline Index
         ════════════════════════════════════════════════════════════ */}
      <section id="services" data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          eyebrow="01 · Platform Architecture"
          title="Built for every decision from sowing to settlement."
          description="Practical agronomy tools, regional machinery, and direct wholesale markets — organized without friction."
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* FEATURED CAPABILITY 01: AI CROP PROTECTION */}
          <div className="lg:col-span-2 looseleaf-surface border border-hairline-strong rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold text-terracotta tracking-wider">
                  01 / CORE INTELLIGENCE
                </span>
                <Badge tone="botanical" dot>AI Agronomy</Badge>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-botanical">
                  AI Crop Protection &amp; Risk Diagnostics
                </h3>
                <p className="text-sm text-ink-muted max-w-xl leading-relaxed">
                  Detect leaf pathology from a field photo, cross-reference local rainfall probability, and receive preventive treatment guidance before yield loss spreads.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 border border-hairline rounded-xl overflow-hidden bg-white divide-y sm:divide-y-0 sm:divide-x divide-hairline">
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Vision</span>
                  <span className="text-xs font-semibold text-ink mt-0.5 block">Instant Leaf Scanner</span>
                </div>
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Climate</span>
                  <span className="text-xs font-semibold text-ink mt-0.5 block">Micro-Weather Risk</span>
                </div>
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Action</span>
                  <span className="text-xs font-semibold text-ink mt-0.5 block">24-Hour Spray Alerts</span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => smartNavigate('/disease-detection')}
                className="agri-btn-primary text-xs px-5 py-2.5 cursor-pointer"
              >
                <span>Open Disease Scanner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] text-ink-subtle">
                Included for all registered growers
              </span>
            </div>
          </div>

          {/* CAPABILITIES 02 - 05 */}
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="agri-card p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-ink-subtle">
                    {cap.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-botanical-600">
                    {cap.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-botanical">
                  {cap.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {cap.description}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline">
                {cap.authRequired ? (
                  <button
                    onClick={() => smartNavigate(cap.path)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical hover:text-terracotta transition-colors cursor-pointer"
                  >
                    <span>Explore module</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    to={cap.path}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-botanical hover:text-terracotta transition-colors"
                  >
                    <span>Explore market</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          4. FIELD DIAGNOSTIC LEDGER (Looseleaf Aesthetic)
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border border-hairline rounded-3xl p-6 sm:p-10 lg:p-12 shadow-editorial">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* LEFT: LOOSELEAF DIAGNOSTIC SHEET */}
            <div className="lg:col-span-6 looseleaf-ledger border border-hairline-strong rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-botanical-600" />
                  <span className="font-mono text-[11px] font-semibold text-botanical uppercase tracking-[0.12em]">
                    Field Diagnostic Sheet &middot; #FD-042
                  </span>
                </div>
                <Badge tone="botanical" dot>Live</Badge>
              </div>

              <div className="grid grid-cols-2 border border-hairline rounded-xl overflow-hidden bg-white divide-x divide-hairline">
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Crop Specimen</span>
                  <span className="text-sm font-semibold text-botanical mt-0.5 block">Tomato (Grade A)</span>
                </div>
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Composite Risk</span>
                  <span className="text-sm font-semibold text-ochre-700 mt-0.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-ochre" />
                    Moderate
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 border border-hairline rounded-xl overflow-hidden bg-white divide-x divide-hairline">
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Weather Vector</span>
                  <span className="font-mono text-xs font-semibold text-ink mt-0.5 block">68% Rain &middot; Medium</span>
                </div>
                <div className="p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle block">Pathology Score</span>
                  <span className="font-mono text-xs font-semibold text-ink mt-0.5 block">Early Blight 14%</span>
                </div>
              </div>

              <div className="p-4 bg-botanical-50/90 rounded-xl border border-botanical-200 text-xs space-y-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-botanical-700 block">
                  Agronomist Recommendation
                </span>
                <p className="text-botanical-800 leading-relaxed">
                  Inspect lower foliage within 24 hours and clear furrow drainage channels prior to forecasted evening showers.
                </p>
              </div>
            </div>

            {/* RIGHT: EDITORIAL EXPLANATION */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <p className="eyebrow-mono">02 · Decision Support</p>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-botanical leading-[1.12]">
                Know the risk before symptoms reach the canopy.
              </h2>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Combine district weather stations with computer-vision pathology scoring to catch early blight, fungal moisture spikes, and price swings while there is still time to act.
              </p>

              <div className="space-y-3 text-sm text-ink">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-botanical-600 shrink-0 mt-0.5" />
                  <span>Early warning alerts before visible lesions spread across adjacent plots.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-botanical-600 shrink-0 mt-0.5" />
                  <span>Localized rainfall forecasting correlated with crop vulnerability models.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-botanical-600 shrink-0 mt-0.5" />
                  <span>Practical treatment guidance grounded in Department of Agriculture standards.</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => smartNavigate('/disease-detection')}
                  className="agri-btn-primary px-6 py-3.5 text-sm cursor-pointer"
                >
                  <span>Check Your Crop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          5. HOW IT WORKS — 3-Step Hairline Rail
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          eyebrow="03 · Field Workflow"
          title="Three steps from field observation to action."
        />

        <div className="mt-8 bg-white border border-hairline rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline">
          <div className="p-6 sm:p-8 space-y-3">
            <span className="font-mono text-xs font-semibold text-terracotta">STEP 01</span>
            <h3 className="font-display text-2xl font-semibold text-botanical">Check</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Log your crop, district, and harvest window — or upload a leaf photograph for instant vision diagnostics.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-3">
            <span className="font-mono text-xs font-semibold text-terracotta">STEP 02</span>
            <h3 className="font-display text-2xl font-semibold text-botanical">Understand</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Review composite weather risk, disease probability, and live Dambulla &amp; Pettah wholesale benchmarks.
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-3">
            <span className="font-mono text-xs font-semibold text-terracotta">STEP 03</span>
            <h3 className="font-display text-2xl font-semibold text-botanical">Act</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Apply targeted treatments, book nearby machinery, or list verified produce directly to escrow-backed buyers.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          6. LIVE PRODUCE EXCHANGE
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          eyebrow="04 · Direct Exchange"
          title="Fresh harvests ready for direct dispatch."
          description="Verified local lots with transparent farm-gate pricing and escrow settlement."
          action={
            <Link
              to="/crops"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-botanical hover:text-terracotta transition-colors"
            >
              <span>View all listings</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCrops.map((crop) => (
            <article
              key={crop.id}
              className="agri-card-interactive overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 bg-parchment overflow-hidden">
                  <img
                    src={crop.imageUrl || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea'}
                    alt={crop.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea';
                    }}
                  />
                  <div className="absolute top-3 left-3 liquid-glass px-2.5 py-0.5 rounded-md font-mono text-[10px] font-semibold uppercase tracking-wider text-botanical">
                    {crop.category || 'Produce'}
                  </div>
                  {crop.grade && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-botanical text-canvas font-mono text-[10px] font-semibold rounded-md">
                      {crop.grade}
                    </div>
                  )}
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-1 font-mono text-[11px] text-botanical-600">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{crop.location || 'Sri Lanka'}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-botanical leading-snug line-clamp-1">
                    {crop.name}
                  </h3>
                  {crop.farmerName && (
                    <p className="text-xs text-ink-muted">
                      Grower: <span className="font-medium text-ink">{crop.farmerName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="px-4 pb-4 pt-3 border-t border-hairline flex items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-ink-subtle block">
                    Farm-Gate Rate
                  </span>
                  <span className="font-mono text-base font-bold text-botanical tabular-nums">
                    Rs.&nbsp;{Number(crop.price).toFixed(0)}
                    <span className="text-[11px] font-normal text-ink-subtle">/kg</span>
                  </span>
                </div>

                {isCropOwner(crop) ? (
                  <span className="px-2.5 py-1 bg-parchment text-ink-muted font-mono text-[10px] font-semibold rounded-lg border border-hairline">
                    Your Lot
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        smartNavigate('/crops');
                        return;
                      }
                      setSelectedCropForPurchase(crop);
                    }}
                    className="px-3.5 py-1.5 bg-botanical hover:bg-botanical-600 text-canvas text-xs font-semibold rounded-lg transition cursor-pointer"
                  >
                    {!isAuthenticated ? 'Sign In' : 'Order'}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          7. ECOSYSTEM STAKEHOLDERS
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <SectionHeader
          eyebrow="05 · Value Chain"
          title="Built for the people behind Sri Lankan agriculture."
        />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STAKEHOLDERS.map((s) => (
            <div key={s.code} className="agri-card p-6 space-y-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                {s.code}
              </span>
              <h3 className="font-display text-lg font-semibold text-botanical">
                {s.title}
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          8. FREQUENTLY ASKED QUESTIONS
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <p className="eyebrow-mono">06 · Reference</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-botanical">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="bg-white border border-hairline rounded-2xl divide-y divide-hairline overflow-hidden">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 font-semibold text-botanical text-sm sm:text-base hover:bg-parchment/40 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-ink-subtle shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-botanical' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-ink-muted leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          9. FINAL CALL TO ACTION — Deep Botanical + Dark Topographic GLSL
         ════════════════════════════════════════════════════════════ */}
      <section data-reveal="section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative overflow-hidden bg-botanical text-canvas rounded-3xl p-8 sm:p-14 border border-botanical-700">
          <div className="absolute inset-0 opacity-60 pointer-events-none">
            <TopographicFieldCanvas theme="dark" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ochre-500 block">
              Start This Season
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-canvas leading-[1.1]">
              Make your next farming decision with better information.
            </h2>
            <p className="text-canvas/75 text-sm sm:text-base leading-relaxed">
              Protect your crops, coordinate regional equipment, and sell directly to verified buyers across Sri Lanka.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-3.5 pt-2">
              <Link
                to="/register"
                className="px-6 py-3.5 bg-canvas text-botanical hover:bg-parchment font-semibold text-sm rounded-xl transition"
              >
                Create Free Account
              </Link>
              <Link
                to="/crops"
                className="px-6 py-3.5 liquid-glass-dark text-canvas hover:bg-botanical-700/80 font-semibold text-sm rounded-xl transition"
              >
                Explore Live Market
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PURCHASE MODAL TRIGGERED FROM HOMEPAGE */}
      {selectedCropForPurchase && (
        <BuyCropModal
          crop={selectedCropForPurchase}
          onClose={() => setSelectedCropForPurchase(null)}
          onOrderPlaced={() => setFeaturedCrops([...featuredCrops])}
        />
      )}
    </div>
  );
};

export default Home;
