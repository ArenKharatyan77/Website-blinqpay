import React from "react";
import { NavLink, useLocation } from "react-router-dom"; // useLocation для определения текущего пути
import style from "./Navbar.module.css";

const Navbar = () => {
  const location = useLocation();

  // Проверяем, активна ли страница "News"
  const isNewsPage = location.pathname === "/news" || location.pathname === '/session' || location.pathname === '/blog';

  return (
    <div className={`${style.navbar} ${isNewsPage ? style.news_active : ""}`}>
      <div>
        <NavLink to="/">
          <img src="./assets/logoApp.png" alt="Logo" />
        </NavLink>
      </div>
      {/* Добавляем класс с динамическими стилями */}
      <div
        className={`${style.navbar_links} `}
      >
        <NavLink
          className={({ isActive }) =>
            isActive ? `${style.navLinks} ${style.active}` : style.navLinks
          }
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${style.navLinks} ${style.active}` : style.navLinks
          }
          to="/session"
        >
          Session
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${style.navLinks} ${style.active}` : style.navLinks
          }
          to="/reviews"
        >
          Reviews
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${style.navLinks} ${style.active}` : style.navLinks
          }
          to="/news"
        >
          News
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${style.navLinks} ${style.active}` : style.navLinks
          }
          to="/about"
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? `${style.navLinks} ${style.active}` : style.navLinks
          }
          to="/blog"
        >
          Blog
        </NavLink>
      </div>
      <div>
        <button className={style.nav_btn}>Записаться на сеанс</button>
      </div>
    </div>
  );
};

export default Navbar;
