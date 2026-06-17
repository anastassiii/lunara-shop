import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

import AppLayout from '@/components/layout/AppLayout';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetail from '@/pages/ProductDetail';
import Checkout from '@/pages/Checkout';
import OrderConfirmed from '@/pages/OrderConfirmed';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Account from '@/pages/Account';
import Wishlist from '@/pages/Wishlist';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="text-center">
          <span className="font-display text-2xl tracking-wider text-foreground/20 animate-pulse">LUNARA</span>
        </div>
      </div>
    );
  }


  return (
    <Routes>

  {/* PUBLIC ROUTES */}
  <Route element={<AppLayout />}>
    <Route path="/" element={<Home />} />
    <Route path="/shop" element={<Shop />} />
    <Route path="/collections" element={<Shop />} />
    <Route path="/product/:id" element={<ProductDetail />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />

    {/* AUTH PAGES (тоже public) */}
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/reset-password" element={<ResetPassword />} />
  </Route>

  {/* PRIVATE ROUTES */}
  <Route
    path="/checkout"
    element={
      <ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />}>
        <AppLayout>
          <Checkout />
        </AppLayout>
      </ProtectedRoute>
    }
  />

  <Route
    path="/account"
    element={
      <ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />}>
        <AppLayout>
          <Account />
        </AppLayout>
      </ProtectedRoute>
    }
  />

  <Route
    path="/wishlist"
    element={
      <ProtectedRoute unauthenticatedElement={<Navigate to="/login" replace />}>
        <AppLayout>
          <Wishlist />
        </AppLayout>
      </ProtectedRoute>
    }
  />

  <Route path="*" element={<PageNotFound />} />

</Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <CartProvider>
          <WishlistProvider>
            <Router>
              <AuthenticatedApp />
            </Router>
            <Toaster />
          </WishlistProvider>
        </CartProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App