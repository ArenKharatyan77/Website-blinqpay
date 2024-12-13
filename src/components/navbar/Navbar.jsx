import React from 'react'
import style from "./Navbar.module.css"
import { Link } from 'react-router-dom'
import './Navbar.css';

const Navbar = () => {
    return (
        <div className={style.navbar}>
            <div>
                <Link to="/">
                    <img src="./assets/logoApp.png" alt="" />
                </Link>
            </div>
            <div className='navbar_links'>
                <Link className='navLinks' to="/">Home</Link>
                <Link className='navLinks' to="/sessions">Session</Link>
                <Link className='navLinks' to="/reviews">Reviews</Link>
                <Link className='navLinks' to="/news">News</Link>
                <Link className='navLinks' to="/about">About</Link>
                <Link className='navLinks' to="/blog">Blog</Link>
            </div>
            <div>
                <button className={style.nav_btn}>Записаться на сеанс</button>
            </div>
        </div>
    )
}

export default Navbar