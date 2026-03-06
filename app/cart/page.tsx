"use client"

import React, { useEffect, useState } from "react"
import { getCart, removeFromCart, updateQuantity } from "@/lib/cart"
import Link from "next/link"

export default function CartPage() {

  const [cartItems, setCartItems] = useState<any[]>([])

  useEffect(() => {
    setCartItems(getCart())
  }, [])

  const handleRemove = (id: string) => {
    removeFromCart(id)
    setCartItems(getCart())
  }

  const handleQuantity = (id: string, qty: number) => {
    updateQuantity(id, qty)
    setCartItems(getCart())
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (

<>
  {/* PAGE TITLE */}
  <div
    className="page-title"
    style={{ backgroundImage: "url(/images/section/page-title.jpg)" }}
  >
    <div className="container">

      <h3 className="heading text-center">
        Shopping Cart
      </h3>

      <ul className="breadcrumbs d-flex align-items-center justify-content-center">

        <li>
          <Link className="link" href="/">
            Homepage
          </Link>
        </li>

        <li>
          <i className="icon-arrRight"></i>
        </li>

        <li>
          <Link className="link" href="/shop">
            Shop
          </Link>
        </li>

        <li>
          <i className="icon-arrRight"></i>
        </li>

        <li>Shopping Cart</li>

      </ul>

    </div>
  </div>


  {/* CART SECTION */}
  <section className="flat-spacing">

    <div className="container">

      <div className="row">

        {/* LEFT SIDE — CART TABLE */}
        <div className="col-xl-8">

          {cartItems.length === 0 ? (

            <div className="text-center">

              <p>Your cart is empty</p>

              <Link href="/shop" className="tf-btn btn-reset mt_20">
                Continue Shopping
              </Link>

            </div>

          ) : (

            <table className="tf-table-page-cart">

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>

                {cartItems.map((item) => (

                  <tr key={item.id}>

                    <td className="tf-cart-item_product">

                      <img
                        src={item.image}
                        width={70}
                        alt={item.title}
                      />

                      <span >
                        {item.title}
                      </span>

                    </td>

                    <td className="custom-padding-left">₹{item.price}</td>

                    <td>

                      <div className="wg-quantity ms-auto">

                        <button
                          onClick={() =>
                            handleQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                        >
                          -
                        </button>

                        <input
                          value={item.quantity}
                          readOnly
                        />

                        <button
                          onClick={() =>
                            handleQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                        >
                          +
                        </button>

                      </div>

                    </td>

                    <td>
                      ₹{item.price * item.quantity}
                    </td>

                    <td>

                      <button
                        onClick={() => handleRemove(item.id)}
                        className="icon icon-close"
                      />

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>


        {/* RIGHT SIDE — ORDER SUMMARY */}
        <div className="col-xl-4">

        <div className="fl-sidebar-cart">

          <div className="box-order bg-surface">

      <h5 className="title">Order Summary</h5>

      <div className="subtotal text-button d-flex justify-content-between align-items-center">
        <span>Subtotal</span>
        <span className="total">₹{subtotal}</span>
      </div>

      <div className="discount text-button d-flex justify-content-between align-items-center">
        <span>Discounts</span>
        <span className="total">-₹80.00</span>
      </div>

      <div className="ship">

        <span className="text-button">Shipping</span>

        <div className="flex-grow-1">

          <fieldset className="ship-item">

            <input
              type="radio"
              name="ship-check"
              className="tf-check-rounded"
              id="free"
              defaultChecked
            />

            <label htmlFor="free">
              <span>Free Shipping</span>
              <span className="price">₹0.00</span>
            </label>

          </fieldset>


          <fieldset className="ship-item">

            <input
              type="radio"
              name="ship-check"
              className="tf-check-rounded"
              id="local"
            />

            <label htmlFor="local">
              <span>Local:</span>
              <span className="price">₹35.00</span>
            </label>

          </fieldset>


          <fieldset className="ship-item">

            <input
              type="radio"
              name="ship-check"
              className="tf-check-rounded"
              id="rate"
            />

            <label htmlFor="rate">
              <span>Flat Rate:</span>
              <span className="price">₹35.00</span>
            </label>

          </fieldset>

        </div>

      </div>


      <h5 className="total-order d-flex justify-content-between align-items-center">

        <span>Total</span>

        <span className="total">₹186.99</span>

      </h5>


      <div className="box-progress-checkout">

        <fieldset className="check-agree">

          <input
            type="checkbox"
            id="check-agree"
            className="tf-check-rounded"
          />

          <label htmlFor="check-agree">
            I agree with the{" "}
            <a href="/term-of-use">terms and conditions</a>
          </label>

        </fieldset>


        <a href="/checkout" className="tf-btn btn-reset">
          Process To Checkout
        </a>

        <p className="text-button text-center">
          Or continue shopping
        </p>

      </div>

    </div>

        </div>

      </div>

    </div>

      </div>

  

  </section>
</>
)
}