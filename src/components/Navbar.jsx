
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Heart,
  Home,
  Building2,
  GitCompareArrows,
  Info,
  Mail
} from "lucide-react";

import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { useTranslation } from "react-i18next";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useTranslation();

  const links = [
    { to: "/", label: t("home"), icon: Home },
    { to: "/properties", label: t("properties"), icon: Building2 },
    { to: "/favorites", label: t("favorites"), icon: Heart },
    { to: "/compare", label: t("compare"), icon: GitCompareArrows },
    { to: "/about", label: t("about"), icon: Info },
    { to: "/contact", label: t("contact"), icon: Mail }
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Building2 size={23} />
          </span>
          <span>ESTATE <strong>PRO</strong></span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={closeMenu}
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher />
          <ThemeToggle />

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
