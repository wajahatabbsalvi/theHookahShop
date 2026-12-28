import CornerSmoke from "./components/effects/CornerSmoke";
import "./components/effects/ProEffects.css";
import SmokeIntro from "./components/effects/SmokeIntro";
import { useEffect, useRef } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/layout/Navbar";
import Category from "./pages/Category";
import Product from "./pages/Product";
import Products from "./pages/Products";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import CartDrawer from "./components/cart/CartDrawer";
import AuthLogin from "./pages/AuthLogin";
import AuthSignup from "./pages/AuthSignup";
import AuthVerify from "./pages/AuthVerify";
import WhatsAppButton from "./components/layout/WhatsAppButton";
import Footer from "./components/layout/Footer";
import AgeVerification from "./components/layout/AgeVerification";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProducts from "./pages/admin/AdminProducts";
import { getAdminToken } from "./services/api";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

/* Zero-lag GPU Scroll Progress Bar (uses transform: scaleX via ref — no React re-renders!) */
function ScrollProgress() {
  const barRef = useRef(null);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (barRef.current) {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}

function RequireAdmin({ children }) {
  const token = getAdminToken();
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

function PageTransition() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-transition">
      <Outlet />
    </div>
  );
}

function StorefrontLayout() {
  return (
    <div className="site-shell">
      <SmokeIntro />
      <ScrollProgress />
      <AgeVerification />
      <Navbar />
      <CartDrawer />
      <CornerSmoke />
      <WhatsAppButton />
      <main className="site-main">
        <PageTransition />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/products"
          element={
            <RequireAdmin>
              <AdminProducts />
            </RequireAdmin>
          }
        />
        <Route path="/admin" element={<Navigate to="/admin/products" replace />} />
        <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />

        <Route element={<StorefrontLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/category/:category" element={<Category />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/auth/login" element={<AuthLogin />} />
          <Route path="/auth/signup" element={<AuthSignup />} />
          <Route path="/auth/verify" element={<AuthVerify />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
