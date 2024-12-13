import React from "react";
import style from "./Navbar.module.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className={style.navbar}>
      <div>
        <Link to="/">
          <img src="./assets/logoApp.png" alt="" />
        </Link>
      </div>
      <div className={style.navbar_links}>
        <Link className={style.navLinks} to="/">
          Home
        </Link>
        <Link className={style.navLinks} to="/sessions">
          Session
        </Link>
        <Link className={style.navLinks} to="/reviews">
          Reviews
        </Link>
        <Link className={style.navLinks} to="/news">
          News
        </Link>
        <Link className={style.navLinks} to="/about">
          About
        </Link>
        <Link className={style.navLinks} to="/blog">
          Blog
        </Link>
      </div>
      <div>
        <button className={style.nav_btn}>Записаться на сеанс</button>
      </div>
    </div>
  );
};

export default Navbar;
