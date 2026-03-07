import "./assets/header.css";

import logo from "./assets/logo.png";
import openMenu from "./assets/open-menu.svg";
import closeMenu from "./assets/close-menu.svg";
import { Link, NavLink } from "react-router-dom";
import Cart from "./assets/cart-icon-dark.png";
import SuccessMsg from "../../SuccessMsg";
import ResetLocation from "../../../utils/ResetLocation";
import headerMenu from "./data/header-menu";
import { useCart } from "../../../context/CartContext";

const Header = ({
  loginModal,
  isNavOpen,
  setIsNavOpen,
  hideMenu,
  activateLoginModal,
}) => {

  const { orderSummary } = useCart();

  // ✅ frontend auth check
  const user = JSON.parse(localStorage.getItem("user"));

  const showModal = () => {
    setIsNavOpen(!isNavOpen);
  };

  const handleFrontendLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <header aria-labelledby="title" className="header">
      {loginModal}

      <nav className="header__nav flex-container flex-row txt-center">

        {/* LOGO */}
        <NavLink
          onClick={() => {
            ResetLocation();
            hideMenu();
          }}
          to="/"
          className="logo-styling flex-container flex-row txt-center txt-white"
        >
          <img width="100" height="100" className="logo" src={logo} alt="" />
          <h1 id="title">Pizza <span>Time</span></h1>
        </NavLink>

        {/* MENU */}
        <ul className={`header__nav__menu flex-row pop-font ${isNavOpen ? "active" : ""}`}>

          {headerMenu.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                onClick={() => {
                  ResetLocation();
                  hideMenu();
                }}
                className={({ isActive }) =>
                  `txt-white ${isActive && label !== "Home" ? "header-active-link" : ""}`
                }
                to={to}
              >
                {label}
              </NavLink>
            </li>
          ))}

          {/* ✅ Profile only if logged */}
          {user && (
            <li>
              <NavLink
                to="/profile"
                className="txt-white"
                onClick={hideMenu}
              >
                Profile
              </NavLink>
            </li>
          )}

          {/* LOGIN / LOGOUT + CART */}
          <li>
            <div className="login-and-cart">

              {user ? (
                <button
                  className="passive-button-style txt-white"
                  onClick={handleFrontendLogout}
                >
                  Log out
                </button>
              ) : (
                <button
                  className="passive-button-style txt-white"
                  onClick={() => {
                    ResetLocation();
                    activateLoginModal();
                  }}
                >
                  Log in
                </button>
              )}

              <NavLink
                className="cart-btn active-button-style"
                to="/cart"
                onClick={() => {
                  ResetLocation();
                  hideMenu();
                }}
              >
                <img src={Cart} alt="" />
                <p>Cart</p>
                <p>({orderSummary.quantity})</p>
              </NavLink>

            </div>
          </li>

        </ul>

        {/* HAMBURGER */}
        <button
          className="header__nav__hamburger"
          onClick={showModal}
        >
          <img width="80" height="80" src={isNavOpen ? closeMenu : openMenu} alt="" />
        </button>

      </nav>

      <SuccessMsg />
    </header>
  );
};

export default Header;
