import { useState, useEffect } from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Header from "./components/layout/header/Header";
import Footer from "./components/layout/footer/Footer";

import {
  AboutPage,
  BlogPage,
  CartPage,
  CheckoutPage,
  ContactPage,
  HomePage,
  MenuPage,
  RegistrationPage,
  MenuItemPage,
  NotFoundPage,
  ProfilePage,
  BlogPostPage,
  CareersPage,
  RefundsPage,
  TermsPage,
  PrivacyPage,
} from "./routes/index";

import CartTotals from "./features/cart/components/CartTotals";
import LoginModal from "./components/login/LoginModal";
import CartItem from "./features/cart/components/CartItem";
import ResetLocation from "./utils/ResetLocation";
import { CartProvider } from "./context/CartContext";
import { ProductsProvider } from "./context/ProductsContext";
import Checkout from "./features/checkout/components/checkout/Checkout";
import Payment from "./features/checkout/components/payment/Payment";

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ login check from localStorage
  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn");
    const savedUser = localStorage.getItem("user");

    if (loggedIn === "true" && savedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const activateLoginModal = () => {
    hideMenu();
    setIsLoginModalOpen(!isLoginModalOpen);
  };

  const handleLogoutUser = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.clear();
    ResetLocation();
  };

  const hideMenu = () => {
    setIsNavOpen(false);
  };

  return (
    <CartProvider isLoggedIn={isLoggedIn}>
      <BrowserRouter>
        <Header
          loginModal={
            <LoginModal
              setUser={setUser}
              setIsLoggedIn={setIsLoggedIn}
              setIsLoginModalOpen={setIsLoginModalOpen}
              isLoginModalOpen={isLoginModalOpen}
              hideMenu={hideMenu}
            />
          }
          activateLoginModal={activateLoginModal}
          setIsNavOpen={setIsNavOpen}
          isNavOpen={isNavOpen}
          hideMenu={hideMenu}
          handleLogoutUser={handleLogoutUser}
          isLoggedIn={isLoggedIn}
        />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/cart"
            element={
              <CartPage
                isLoggedIn={isLoggedIn}
                activateLoginModal={activateLoginModal}
                CartItem={<CartItem cartTotals={<CartTotals />} />}
              />
            }
          />

          <Route
            path="/menu"
            element={
              <ProductsProvider isLoggedIn={isLoggedIn}>
                <MenuPage />
              </ProductsProvider>
            }
          />

          <Route path="/menu/:id" element={<MenuItemPage />} />

          <Route
            path="/profile"
            element={
              !isLoggedIn ? (
                <NotFoundPage />
              ) : (
                <ProfilePage
                  currentUser={user}
                  handleLogoutUser={handleLogoutUser}
                />
              )
            }
          />

          <Route path="checkout" element={<CheckoutPage />}>
            <Route index element={<Checkout currentUser={user} />} />
            <Route path="payment" element={<Payment currentUser={user} />} />
          </Route>

          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:name" element={<BlogPostPage />} />
          <Route path="/about" element={<AboutPage />} />

          <Route
            path="/register"
            element={
              isLoggedIn ? (
                <NotFoundPage />
              ) : (
                <RegistrationPage activateLoginModal={activateLoginModal} />
              )
            }
          />

          <Route path="/careers" element={<CareersPage />} />
          <Route path="/refunds" element={<RefundsPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
