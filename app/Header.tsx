"use client"

import Link from "next/link"


// 🔐 AUTH IMPORTS
import { useAuth } from "@/context/AuthContext"
import { signOut } from "firebase/auth"
import { auth } from "@/lib/firebase"

export default function Header() {
  const { user, loading } = useAuth()

  if (loading) return null

  return (
    <>
      {/* Top Bar */}
      <div className="tf-topbar topbar-white bg-primary">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-12 text-center">
              <div className="wrapper-slider-topbar">
                <div className="swiper tf-sw-top_bar mx-0">
                  <div className="swiper-wrapper">
                    <div className="swiper-slide">
                      <p className="top-bar-text fw-semibold">
                        SPRING DEALS | 30% OFF EVERYTHING spending $220 or more
                      </p>
                    </div>
                    <div className="swiper-slide">
                      <p className="top-bar-text fw-semibold">
                        Midseason Sale: 20% Off – Limited Time
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="header-default header-fullwidth">
        <div className="row wrapper-header align-items-center">

          {/* Logo */}
          <div className="col-xl-3 col-md-4 col-6">
            <Link href="/" className="logo-header">
              <img
                src="/images/logo/logo.svg"
                alt="Clothiva Logo"
                className="logo"
              />
            </Link>
          </div>

          {/* Navigation */}
          <div className="col-xl-6 d-none d-xl-block">
            <nav className="box-navigation text-center">
              <ul className="box-nav-ul d-flex justify-content-center">
                <li className="menu-item">
                  <Link href="/" className="item-link">Home</Link>
                </li>
                <li className="menu-item">
                  <Link href="/products" className="item-link">Products</Link>
                </li>
                <li className="menu-item">
                  <Link href="/blog" className="item-link">Blog</Link>
                </li>
                <li className="menu-item">
                  <Link href="/pages" className="item-link">Pages</Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Icons */}
          <div className="col-xl-3 col-md-4 col-3">
            <ul className="nav-icon d-flex justify-content-end align-items-center">

             <li className="nav-account dropdown">
  {user ? (
    <>
      <button
  className="btn nav-icon-item dropdown-toggle"
  type="button"
  data-bs-toggle="dropdown"
  aria-expanded="false"
>
  <Link href="/login" className="nav-icon-item">

  <svg
    className="icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
      stroke="#181818"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="7"
      r="4"
      stroke="#181818"
      strokeWidth="2"
    />
  </svg>

</Link>
</button>


      <ul className="dropdown-menu dropdown-menu-end">
        <li className="px-3 py-2 small text-muted">
          {user?.phoneNumber}
        </li>
        <li><hr className="dropdown-divider" /></li>
        <li>
          <button
            className="dropdown-item"
            onClick={() => signOut(auth)}
          >
            Logout
          </button>
        </li>
      </ul>
    </>
  ) : (
    <Link href="/login" className="nav-icon-item">

  <svg
    className="icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21"
      stroke="#181818"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="7"
      r="4"
      stroke="#181818"
      strokeWidth="2"
    />
  </svg>

</Link>
  )}
</li>
              {/* Wishlist */}
              <li className="nav-wishlist">
                <Link href="/wishlist" className="nav-icon-item">

  <svg
    className="icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20.84 4.61C20.3292 4.099 19.7228 3.69361 19.0554 3.4178C18.388 3.14199 17.6728 3.00114 16.95 3.003C16.2272 3.00114 15.512 3.14199 14.8446 3.4178C14.1772 3.69361 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.90731 3.57731 8.50609 2.99707 7.05 2.99707C5.59391 2.99707 4.19269 3.57731 3.16 4.61C2.12731 5.64269 1.54707 7.04391 1.54707 8.5C1.54707 9.95609 2.12731 11.3573 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7564 11.2728 22.0322 10.6054C22.308 9.93801 22.4489 9.22282 22.447 8.5C22.4489 7.77718 22.308 7.06199 22.0322 6.3946C21.7564 5.72721 21.351 5.12076 20.84 4.61Z"
      stroke="#181818"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

</Link>
              </li>

              {/* Cart */}
              <li className="nav-cart">
                <Link href="/cart" className="nav-icon-item position-relative">

  <svg
    className="icon"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16.5078 10.8734V6.36686C16.5078 5.17166 16.033 4.02541 15.1879 3.18028C14.3428 2.33514 13.1965 1.86035 12.0013 1.86035C10.8061 1.86035 9.65985 2.33514 8.81472 3.18028C7.96958 4.02541 7.49479 5.17166 7.49479 6.36686V10.8734M4.11491 8.62012H19.8877L21.0143 22.1396H2.98828L4.11491 8.62012Z"
      stroke="#181818"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

  
    

</Link>
              </li>

            </ul>
          </div>

        </div>
      </header>
    </>
  )
}