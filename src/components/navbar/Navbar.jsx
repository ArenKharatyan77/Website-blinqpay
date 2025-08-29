
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import style from "./Navbar.module.css";
import { Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const NavbarBoostarp = () => {
  return (
    <Navbar expand="lg" className={`${style.bg} `}>
      <Container className={`d-flex ${style.container} `}>
        <Navbar.Brand href="/">
          <img src="./assets/logoApp.png" alt="Logo" />
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls=" basic-navbar-nav"
          className={` bg-white `}
        />
        <Navbar.Collapse
          id="basic-navbar-nav"
          className="justify-content-center"
        >
          <Nav className="">
            <NavLink
              className={({ isActive }) =>
                isActive
                  ? `${style.navLinks} ${style.active} `
                  : ` ${style.navLinks}`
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
            {/* <NavLink
              className={({ isActive }) =>
                isActive ? `${style.navLinks} ${style.active}` : style.navLinks
              }
              to="/reviews"
            >
              Reviews
            </NavLink> */}
            <NavLink
              className={({ isActive }) =>
                isActive ? `${style.navLinks} ${style.active}` : style.navLinks
              }
              to="/news"
            >
              News
            </NavLink>
            {/* <NavLink
              className={({ isActive }) =>
                isActive ? `${style.navLinks} ${style.active}` : style.navLinks
              }
              to="/about"
            >
              About
            </NavLink> */}
            <NavLink
              className={({ isActive }) =>
                isActive ? `${style.navLinks} ${style.active}` : style.navLinks
              }
              to="/blog"
            >
              Blog
            </NavLink>
          </Nav>
        </Navbar.Collapse>
        <Navbar.Collapse className="flex-grow-0">
          <Button  className={style.cstmBtn} type="submit"><a style={{textDecoration:'none',color:"#fff"}} href="#">Записаться на сеанс</a></Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarBoostarp;
