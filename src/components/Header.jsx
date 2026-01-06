// src/components/Header.jsx
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const navItems = [
    { name: "Beranda", path: "/" },
    { name: "Profil", path: "/profil" },
    { name: "Program", path: "/program" },
    { name: "Fasilitas", path: "/fasilitas" },
    { name: "Berita", path: "/berita" },
    { name: "Kontak", path: "/kontak" },
  ];

  return (
    <header className="bg-green-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link to="/" className="block">
              <h1 className="text-xl md:text-2xl font-bold tracking-wide">
                Pondok Pesantren Rancaherang
              </h1>
              <p className="text-xs md:text-sm text-green-200 mt-1">
                Pesantren Salafi • Kajian Kitab Kuning
              </p>
            </Link>
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex flex-wrap justify-center md:justify-end gap-1 md:gap-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded text-sm md:text-base transition-colors
                      ${
                        isActive
                          ? "bg-green-700 text-white"
                          : "text-green-100 hover:bg-green-700 hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

        </div>
      </div>
    </header>
  );
};

export default Header;
