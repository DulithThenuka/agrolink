import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';

// Eagerly load the landing page for instant first paint; code-split all secondary routes
import { Home } from './pages/Home';

const lazyNamed = (importer, exportName) =>
  lazy(() => importer().then((m) => ({ default: m[exportName] || m.default })));

const Login = lazyNamed(() => import('./pages/Login'), 'Login');
const Register = lazyNamed(() => import('./pages/Register'), 'Register');
const CropsList = lazyNamed(() => import('./pages/CropsList'), 'CropsList');
const CropDetails = lazyNamed(() => import('./pages/CropDetails'), 'CropDetails');
const AddCrop = lazyNamed(() => import('./pages/AddCrop'), 'AddCrop');
const Dashboard = lazyNamed(() => import('./pages/Dashboard'), 'Dashboard');
const Analytics = lazyNamed(() => import('./pages/Analytics'), 'Analytics');
const CropAdvisor = lazyNamed(() => import('./pages/CropAdvisor'), 'CropAdvisor');
const PricePrediction = lazyNamed(() => import('./pages/PricePrediction'), 'PricePrediction');
const DemandForecasting = lazyNamed(() => import('./pages/DemandForecasting'), 'DemandForecasting');
const CropDiseaseDetection = lazyNamed(() => import('./pages/CropDiseaseDetection'), 'CropDiseaseDetection');
const TradeNegotiation = lazyNamed(() => import('./pages/TradeNegotiation'), 'TradeNegotiation');
const ContractFarming = lazyNamed(() => import('./pages/ContractFarming'), 'ContractFarming');
const Orders = lazyNamed(() => import('./pages/Orders'), 'Orders');
const Logistics = lazyNamed(() => import('./pages/Logistics'), 'Logistics');
const Profile = lazyNamed(() => import('./pages/Profile'), 'Profile');
const TraceabilityPage = lazyNamed(() => import('./pages/TraceabilityPage'), 'TraceabilityPage');
const ExpertModule = lazyNamed(() => import('./pages/ExpertModule'), 'ExpertModule');
const SupplierMarketplace = lazyNamed(() => import('./pages/SupplierMarketplace'), 'SupplierMarketplace');
const EquipmentRental = lazyNamed(() => import('./pages/EquipmentRental'), 'EquipmentRental');
const CommunityPlatform = lazyNamed(() => import('./pages/CommunityPlatform'), 'CommunityPlatform');
const AgroLinkAiAssistant = lazyNamed(() => import('./pages/AgroLinkAiAssistant'), 'AgroLinkAiAssistant');
const GovernmentIntelligence = lazyNamed(() => import('./pages/GovernmentIntelligence'), 'GovernmentIntelligence');
const WasteReductionModule = lazyNamed(() => import('./pages/WasteReductionModule'), 'WasteReductionModule');
const Notifications = lazyNamed(() => import('./pages/Notifications'), 'Notifications');
const Weather = lazyNamed(() => import('./pages/Weather'), 'Weather');

const RouteLoader = () => (
  <div className="min-h-[60vh] bg-canvas flex flex-col items-center justify-center gap-3 p-8">
    <div className="w-8 h-8 rounded-full border-2 border-hairline border-t-botanical animate-spin" />
    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
      Loading module...
    </span>
  </div>
);

/**
 * ProtectedRoute — guards a route behind authentication and optional role restrictions.
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, isAdmin, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  if (allowedRoles.length === 0) return children;
  if (isAdmin) return children;

  const rawRole = user?.role?.replace('ROLE_', '') || '';
  const userRoles = new Set([user?.role, rawRole]);
  if (rawRole === 'BUSINESS_BUYER') userRoles.add('BUYER');
  if (rawRole === 'LOGISTICS_PROVIDER') userRoles.add('LOGISTICS');
  if (rawRole === 'AGRICULTURAL_EXPERT') userRoles.add('EXPERT');

  const hasAccess = allowedRoles.some((r) => userRoles.has(r));
  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function AppContent() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const isAuthPage = ['/login', '/register'].includes(location.pathname);
  const isPublicPage = ['/', '/login', '/register'].includes(location.pathname);
  const showSidebar = isAuthenticated && !isPublicPage;

  return (
    <div className="flex flex-col min-h-screen bg-canvas font-sans antialiased text-ink">
      {!isAuthPage && <Navbar />}

      <div className="flex flex-1 w-full">
        {showSidebar && <Sidebar />}

        <main className={`flex-1 overflow-x-hidden ${!isAuthPage ? 'min-h-[calc(100vh-140px)]' : 'min-h-screen'} ${!showSidebar ? 'w-full' : ''}`}>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              {/* ─── PUBLIC ROUTES ──────────────────────────────── */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Public crop browsing & traceability */}
              <Route path="/crops" element={<CropsList />} />
              <Route path="/crops/:id" element={<CropDetails />} />
              <Route path="/trace/:batchCode" element={<TraceabilityPage />} />

              {/* ─── AUTHENTICATED (any role) ────────────────────── */}
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/farmer/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/community" element={<ProtectedRoute><CommunityPlatform /></ProtectedRoute>} />
              <Route path="/ai-assistant" element={<ProtectedRoute><AgroLinkAiAssistant /></ProtectedRoute>} />
              <Route path="/gov-intelligence" element={<ProtectedRoute><GovernmentIntelligence /></ProtectedRoute>} />
              <Route path="/admin/intelligence" element={<ProtectedRoute><GovernmentIntelligence /></ProtectedRoute>} />
              <Route path="/price-prediction" element={<ProtectedRoute><PricePrediction /></ProtectedRoute>} />
              <Route path="/demand-forecasting" element={<ProtectedRoute><DemandForecasting /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
              <Route path="/weather" element={<ProtectedRoute><Weather /></ProtectedRoute>} />

              {/* ─── FARMER-ONLY ─────────────────────────────────── */}
              <Route
                path="/crops/add"
                element={
                  <ProtectedRoute allowedRoles={['FARMER']}>
                    <AddCrop />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/advisor"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'EXPERT', 'AGRICULTURAL_EXPERT']}>
                    <CropAdvisor />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/disease-detection"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'EXPERT', 'AGRICULTURAL_EXPERT']}>
                    <CropDiseaseDetection />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/waste-reduction"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'BUSINESS_BUYER', 'SUPPLIER']}>
                    <WasteReductionModule />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/farmer/waste-reduction"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'SUPPLIER']}>
                    <WasteReductionModule />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/equipment-rental"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'SUPPLIER']}>
                    <EquipmentRental />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/supplier-marketplace"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'SUPPLIER']}>
                    <SupplierMarketplace />
                  </ProtectedRoute>
                }
              />

              {/* ─── BUYER/TRADE ──────────────────────────────────── */}
              <Route
                path="/orders"
                element={
                  <ProtectedRoute allowedRoles={['BUYER', 'BUSINESS_BUYER', 'FARMER', 'SUPPLIER', 'LOGISTICS', 'LOGISTICS_PROVIDER']}>
                    <Orders />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/contracts"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'BUSINESS_BUYER']}>
                    <ContractFarming />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/negotiation"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'BUSINESS_BUYER']}>
                    <TradeNegotiation />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/experts"
                element={
                  <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'BUSINESS_BUYER', 'EXPERT', 'AGRICULTURAL_EXPERT']}>
                    <ExpertModule />
                  </ProtectedRoute>
                }
              />
              <Route path="/expert" element={<Navigate to="/experts" replace />} />

              {/* ─── LOGISTICS & TRANSPORT HUB ──────────────────── */}
              <Route
                path="/logistics"
                element={
                  <ProtectedRoute allowedRoles={['LOGISTICS', 'LOGISTICS_PROVIDER', 'FARMER', 'BUYER', 'BUSINESS_BUYER']}>
                    <Logistics />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      {!isAuthPage && <Footer />}
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <AppContent />
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

export default App;
