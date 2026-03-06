"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <>
      <footer id="footer" className="footer">
        <div className="footer-wrap">
          <div className="footer-body">
            <div className="container">
              <div className="row">

                {/* Column 1 */}
                <div className="col-lg-4">
                  <div className="footer-infor">
                    <div className="footer-logo">
                      <Link href="/">
                        <img src="/images/logo/logo.svg" alt="Clothiva Logo" />
                      </Link>
                    </div>

                    <div className="footer-address">
                      <p>549 Oak St. Crystal Lake, IL 60014</p>
                      <Link href="/contact" className="tf-btn-default fw-6">
                        GET DIRECTION <i className="icon-arrowUpRight" />
                      </Link>
                    </div>

                    <ul className="footer-info">
                      <li>
                        <i className="icon-mail" />
                        <p>themesflat@gmail.com</p>
                      </li>
                      <li>
                        <i className="icon-phone" />
                        <p>315-666-6688</p>
                      </li>
                    </ul>

                    <ul className="tf-social-icon">
                      <li><a href="#" className="social-facebook"><i className="icon icon-fb" /></a></li>
                      <li><a href="#" className="social-twitter"><i className="icon icon-x" /></a></li>
                      <li><a href="#" className="social-instagram"><i className="icon icon-instagram" /></a></li>
                      <li><a href="#" className="social-tiktok"><i className="icon icon-tiktok" /></a></li>
                      <li><a href="#" className="social-amazon"><i className="icon icon-amazon" /></a></li>
                      <li><a href="#" className="social-pinterest"><i className="icon icon-pinterest" /></a></li>
                    </ul>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="col-lg-4">
                  <div className="footer-menu">

                    <div className="footer-col-block">
                      <div className="footer-heading">Information</div>
                      <ul className="footer-menu-list">
                        <li><Link href="/about-us" className="footer-menu_item">About Us</Link></li>
                        <li><Link href="#" className="footer-menu_item">Our Stories</Link></li>
                        <li><Link href="#" className="footer-menu_item">Size Guide</Link></li>
                        <li><Link href="/contact" className="footer-menu_item">Contact Us</Link></li>
                        <li><Link href="#" className="footer-menu_item">Career</Link></li>
                        <li><Link href="/account" className="footer-menu_item">My Account</Link></li>
                      </ul>
                    </div>

                    <div className="footer-col-block">
                      <div className="footer-heading">Customer Services</div>
                      <ul className="footer-menu-list">
                        <li><Link href="#" className="footer-menu_item">Shipping</Link></li>
                        <li><Link href="#" className="footer-menu_item">Return & Refund</Link></li>
                        <li><Link href="#" className="footer-menu_item">Privacy Policy</Link></li>
                        <li><Link href="/terms" className="footer-menu_item">Terms & Conditions</Link></li>
                        <li><Link href="/faq" className="footer-menu_item">Orders FAQs</Link></li>
                        <li><Link href="/wishlist" className="footer-menu_item">My Wishlist</Link></li>
                      </ul>
                    </div>

                  </div>
                </div>

                {/* Column 3 */}
                <div className="col-lg-4">
                  <div className="footer-col-block">
                    <div className="footer-heading">Newsletter</div>

                    <p className="text-caption-1">
                      Sign up for our newsletter and get 10% off your first purchase
                    </p>

                    <form className="form-newsletter">
                      <input
                        type="email"
                        className="input radius-60"
                        placeholder="Enter your e-mail..."
                        required
                      />
                      <button type="submit" className="subscribe-button radius-60">
                        <i className="icon icon-arrowUpRight" />
                      </button>
                    </form>

                    <div className="tf-cart-checkbox">
                      <input type="checkbox" id="footer-agree" />
                      <label htmlFor="footer-agree" className="text-caption-1">
                        By clicking subscribe, you agree to the{" "}
                        <Link href="/terms">Terms of Service</Link> and{" "}
                        <Link href="/privacy">Privacy Policy</Link>.
                      </label>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="footer-bottom">
            <div className="container">
              <p className="text-caption-1">
                © 2024 Clothiva. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}