
import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu_icon from '../../assets/menu-icon.png'
import { Link } from 'react-scroll'

const Navbar = () => {

  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };

  }, []);

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>

      {/* Logo */}
      <img src={logo} alt="" className="logo" />

      {/* Menu Icon */}
      <img
        src={menu_icon}
        alt=""
        className="menu-icon"
        onClick={() => setMobileMenu(!mobileMenu)}
      />

      {/* Navigation */}
      <ul className={mobileMenu ? '' : 'hide-mobile-menu'}>

        <li>
          <Link
            to="hero"
            smooth={true}
            offset={0}
            duration={500}
            onClick={() => setMobileMenu(false)}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="programs"
            smooth={true}
            offset={0}
            duration={500}
            onClick={() => setMobileMenu(false)}
          >
            Programs
          </Link>
        </li>

        <li>
          <Link
            to="about"
            smooth={true}
            offset={0}
            duration={500}
            onClick={() => setMobileMenu(false)}
          >
            About Us
          </Link>
        </li>

        <li>
          <Link
            to="campus"
            smooth={true}
            offset={0}
            duration={500}
            onClick={() => setMobileMenu(false)}
          >
            Campus
          </Link>
        </li>

        <li>
          <Link
            to="testimonials"
            smooth={true}
            offset={0}
            duration={500}
            onClick={() => setMobileMenu(false)}
          >
            Testimonials
          </Link>
        </li>

        <li>
          <Link
            to="contact"
            smooth={true}
            offset={0}
            duration={500}
            className="btn"
            onClick={() => setMobileMenu(false)}
          >
            Contact Us
          </Link>
        </li>

      </ul>

    </nav>
  )
}

export default Navbar