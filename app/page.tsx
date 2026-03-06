"use client"

import Link from "next/link"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

// 🔐 LOGIN STATE (kept as-is)
import { useAuth } from "@/context/AuthContext"

export default function HomeSections() {
  const { user, loading } = useAuth()

  if (loading) return null

  return (
    <>
      {/* ================= EXISTING SLIDER (UNCHANGED) ================= */}
      <div className="tf-slideshow slider-collection">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={3}
          spaceBetween={10}
          loop={true}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="tf-sw-slideshow"
        >
          <SwiperSlide>
            <div className="collection-position-2 hover-img">
              <Link href="/shop" className="img-style">
                <img src="/images/slider/oversized.jpg" alt="Oversized Tshirts" />
              </Link>
              <div className="content">
                <h4 className="text-white">Oversized Tshirts</h4>
                <p className="text-white">Buy 2 at ₹1099</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="collection-position-2 hover-img">
              <Link href="/shop" className="img-style">
                <img src="/images/slider/classic_tshirts.jpg" alt="Classic T-Shirts" />
              </Link>
              <div className="content">
                <h4 className="text-white">Classic T-Shirts</h4>
                <p className="text-white">Buy 3 at ₹1199</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="collection-position-2 hover-img">
              <Link href="/shop" className="img-style">
                <img src="/images/slider/trackpant.jpg" alt="Trackpants" />
              </Link>
              <div className="content">
                <h4 className="text-white">Trackpants</h4>
                <p className="text-white">Buy 2 at ₹1199</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="collection-position-2 hover-img">
              <Link href="/shop" className="img-style">
                <img src="/images/slider/jeans.jpg" alt="Jeans" />
              </Link>
              <div className="content">
                <h4 className="text-white">Jeans</h4>
                <p className="text-white">Buy 3 at ₹1199</p>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="collection-position-2 hover-img">
              <Link href="/shop" className="img-style">
                <img src="/images/slider/shirts.jpg" alt="Shirts" />
              </Link>
              <div className="content">
                <h4 className="text-white">Shirts</h4>
                <p className="text-white">Buy 3 at ₹1199</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* ================= SHOP BY COLLECTIONS (ADDED) ================= */}
{/* ================= SHOP BY COLLECTIONS ================= */}
<section className="flat-spacing">
  <div className="container-full2">
    <div className="heading-section text-center">
      <h3 className="heading">Shop by Collections</h3>
      <p className="subheading">
        Browse our Top Trending: the hottest picks loved by all.
      </p>
    </div>

    <div className="tf-slideshow slider-collection">
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={5}
        spaceBetween={30}
        loop={true}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 2, spaceBetween: 15 },
          576: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1200: { slidesPerView: 5 },
        }}
        className="tf-sw-collection"
      >
        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor1.jpg" alt="Shop Bathroom" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Bathroom</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor2.jpg" alt="Shop Bathroom" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Bathroom</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor3.jpg" alt="Shop Bedroom" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Bedroom</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor4.jpg" alt="Shop Kitchen Room" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Kitchen Room</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor4.jpg" alt="Shop Kitchen Room" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Kitchen Room</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor4.jpg" alt="Shop Kitchen Room" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Kitchen Room</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor4.jpg" alt="Shop Kitchen Room" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Kitchen Room</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="collection-position-2 style-7 hover-img">
            <Link href="/shop" className="img-style">
              <img src="/images/collections/cls-decor1.jpg" alt="Shop Living Room" />
            </Link>
            <div className="content text-center">
              <h4 className="title text-white">Shop Living Room</h4>
              <span className="text-title text-white">25 products</span>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </div>
</section>


 <section className="flat-spacing pt-0 pb-20">
      <div>
        <div className="heading-section text-center wow fadeInUp">
          <h3 className="heading">Trendy Collection</h3>
          <p className="subheading text-secondary">
            Fresh styles just in! Elevate your look.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={6}
          spaceBetween={30}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 15 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 5 },
            1200: { slidesPerView: 6 },
          }}
          className="tf-sw-recent"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((_, i) => (
            <SwiperSlide key={i}>
              <div className="card-product card-product-size wow fadeInUp">
                <div className="card-product-wrapper">
                  <Link href="/product-detail" className="product-img">
                    <img
                      src="/images/products/activewear/activewear-15.jpg"
                      alt="image-product"
                      className="img-product"
                    />
                    <img
                      src="/images/products/activewear/activewear-16.jpg"
                      alt="image-product"
                      className="img-hover"
                    />
                  </Link>

                  <div className="on-sale-wrap">
                    <span className="on-sale-item">⭐4.5</span>
                  </div>

                  <div className="variant-wrap size-list">
                    <ul className="variant-box">
                      <li className="size-item">S</li>
                      <li className="size-item">M</li>
                      <li className="size-item">L</li>
                      <li className="size-item">XL</li>
                    </ul>
                  </div>

                  <div className="list-product-btn">
                    <a href="#" className="box-icon wishlist btn-icon-action">
                      <span className="icon icon-heart"></span>
                      <span className="tooltip">Wishlist</span>
                    </a>
                    <a
                      href="#compare"
                      data-bs-toggle="offcanvas"
                      className="box-icon compare btn-icon-action"
                    >
                      <span className="icon icon-gitDiff"></span>
                      <span className="tooltip">Compare</span>
                    </a>
                    <a
                      href="#quickView"
                      data-bs-toggle="modal"
                      className="box-icon quickview"
                    >
                      <span className="icon icon-eye"></span>
                      <span className="tooltip">Quick View</span>
                    </a>
                  </div>

                  <div className="list-btn-main">
                    <a
                      href="#quickAdd"
                      data-bs-toggle="modal"
                      className="btn-main-product"
                    >
                      Quick Add
                    </a>
                  </div>
                </div>

                <div className="card-product-info d-flex align-items-center gap-2">
                  <b className="price">Brandname</b>
                  <a
                    href="#"
                    className="box-icon wishlist btn-icon-action ms-auto"
                  >
                    <span className="icon icon-heart"></span>
                    <span className="tooltip text-end">Wishlist</span>
                  </a>
                </div>

                <div className="card-product-info pt-0">
                  <Link
                    href="/product-detail"
                    className="text-caption-1 text-secondary-2"
                  >
                    V-neck cotton T-shirt
                  </Link>
                  <div className="price">
                    <span className="current-price me-2">₹790.99</span>
                    <span className="old-price">₹980.00</span>
                    <span className="text-success">18% OFF</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="sec-btn text-center mt-4">
          <Link href="/shop" className="btn-line">
            View All Products
          </Link>
        </div>
      </div>
    </section>
    <section>
      <Swiper
        modules={[Pagination, Autoplay]}
        slidesPerView={1}
        spaceBetween={0}
        loop
        autoplay={{ delay: 4000 }}
        pagination={{
          clickable: true,
          el: ".sw-pagination-lookbook",
        }}
        className="tf-sw-lookbook sw-lookbook-wrap"
      >
        <SwiperSlide>
          <div className="banner-lookbook">
            <img
              src="/images/banner/banner-lb-furniture1.jpg"
              alt="banner"
            />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="banner-lookbook">
            <img
              src="/images/banner/banner-lb-furniture1.jpg"
              alt="banner"
            />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="banner-lookbook">
            <img
              src="/images/banner/banner-lb-furniture2.jpg"
              alt="banner"
            />
          </div>
        </SwiperSlide>

        {/* Pagination */}
        <div className="sw-pagination-lookbook sw-dots type-circle white-circle-line justify-content-center" />
      </Swiper>
    </section>
    
    <section className="tf-marquee py_23">
      <div className="marquee-wrapper">
        <div className="initial-child-container">

          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Free shipping on all orders over $20.00
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>
          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Returns are free within 14 days
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>

          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Free shipping on all orders over $20.00
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>
          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Returns are free within 14 days
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>

          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Free shipping on all orders over $20.00
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>
          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Returns are free within 14 days
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>

          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Free shipping on all orders over $20.00
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>
          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Returns are free within 14 days
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>

          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Free shipping on all orders over $20.00
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>
          <div className="marquee-child-item">
            <p className="text-btn-uppercase">
              Returns are free within 14 days
            </p>
          </div>
          <div className="marquee-child-item">
            <span className="icon icon-lightning-line"></span>
          </div>

        </div>
      </div>
    </section>
  <section className="flat-spacing pt-20 pb-20">
      <div>
        <div className="heading-section text-center wow fadeInUp">
          <h3 className="heading">Trendy Collection</h3>
          <p className="subheading text-secondary">
            Fresh styles just in! Elevate your look.
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={6}
          spaceBetween={30}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 15 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 5 },
            1200: { slidesPerView: 6 },
          }}
          className="tf-sw-recent"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((_, i) => (
            <SwiperSlide key={i}>
              <div className="card-product card-product-size wow fadeInUp">
                <div className="card-product-wrapper">
                  <Link href="/product-detail" className="product-img">
                    <img
                      src="/images/products/activewear/activewear-15.jpg"
                      alt="image-product"
                      className="img-product"
                    />
                    <img
                      src="/images/products/activewear/activewear-16.jpg"
                      alt="image-product"
                      className="img-hover"
                    />
                  </Link>

                  <div className="on-sale-wrap">
                    <span className="on-sale-item">⭐4.5</span>
                  </div>

                  <div className="variant-wrap size-list">
                    <ul className="variant-box">
                      <li className="size-item">S</li>
                      <li className="size-item">M</li>
                      <li className="size-item">L</li>
                      <li className="size-item">XL</li>
                    </ul>
                  </div>

                  <div className="list-product-btn">
                    <a href="#" className="box-icon wishlist btn-icon-action">
                      <span className="icon icon-heart"></span>
                      <span className="tooltip">Wishlist</span>
                    </a>
                    <a
                      href="#compare"
                      data-bs-toggle="offcanvas"
                      className="box-icon compare btn-icon-action"
                    >
                      <span className="icon icon-gitDiff"></span>
                      <span className="tooltip">Compare</span>
                    </a>
                    <a
                      href="#quickView"
                      data-bs-toggle="modal"
                      className="box-icon quickview"
                    >
                      <span className="icon icon-eye"></span>
                      <span className="tooltip">Quick View</span>
                    </a>
                  </div>

                  <div className="list-btn-main">
                    <a
                      href="#quickAdd"
                      data-bs-toggle="modal"
                      className="btn-main-product"
                    >
                      Quick Add
                    </a>
                  </div>
                </div>

                <div className="card-product-info d-flex align-items-center gap-2">
                  <b className="price">Brandname</b>
                  <a
                    href="#"
                    className="box-icon wishlist btn-icon-action ms-auto"
                  >
                    <span className="icon icon-heart"></span>
                    <span className="tooltip text-end">Wishlist</span>
                  </a>
                </div>

                <div className="card-product-info pt-0">
                  <Link
                    href="/product-detail"
                    className="text-caption-1 text-secondary-2"
                  >
                    V-neck cotton T-shirt
                  </Link>
                  <div className="price">
                    <span className="current-price me-2">₹790.99</span>
                    <span className="old-price">₹980.00</span>
                    <span className="text-success">18% OFF</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="sec-btn text-center mt-4">
          <Link href="/shop" className="btn-line">
            View All Products
          </Link>
        </div>
      </div>
    </section>
    
   <section className="flat-spacing pb-0 pt-10">
      <div>
        <div className="heading-section text-center wow fadeInUp">
          <h3 className="heading">Top Trending</h3>
          <p className="subheading text-secondary">
            Browse our Top Trending: the hottest picks loved by all.
          </p>
        </div>

        {/* 🔴 Swiper wrapper (class preserved) */}
        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={4}
          spaceBetween={30}
          autoplay={{ delay: 3500 }}
          pagination={{
            clickable: true,
            el: ".sw-pagination-recent",
          }}
          breakpoints={{
            0: { slidesPerView: 2, spaceBetween: 15 },
            768: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
          className="swiper tf-sw-recent"
        >
          {/* Slide 1 */}
          <SwiperSlide className="swiper-slide">
            <div className="card-product card-product-size wow fadeInUp">
              <div className="card-product-wrapper">
                <Link href="/product-detail" className="product-img">
                  <img
                    src="/images/products/womens/women-8.jpg"
                    className="lazyload img-product"
                    alt="image-product"
                  />
                  <img
                    src="/images/products/womens/women-9.jpg"
                    className="lazyload img-hover"
                    alt="image-product"
                  />
                </Link>

                <div className="on-sale-wrap">
                  <span className="on-sale-item">⭐4.5</span>
                </div>
              </div>

              <div className="card-product-info pt-2">
                <b className="price">Brandname</b>
                <Link
                  href="/product-detail"
                  className="text-caption-1 text-secondary-2"
                >
                  V-neck cotton T-shirt
                </Link>
                <div className="price">
                  <span className="current-price me-2">₹790.99</span>
                  <span className="old-price">₹980.00</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div className="card-product card-product-size wow fadeInUp">
              <div className="card-product-wrapper">
                <Link href="/product-detail" className="product-img">
                  <img
                    src="/images/products/womens/women-8.jpg"
                    className="lazyload img-product"
                    alt="image-product"
                  />
                  <img
                    src="/images/products/womens/women-9.jpg"
                    className="lazyload img-hover"
                    alt="image-product"
                  />
                </Link>

                <div className="on-sale-wrap">
                  <span className="on-sale-item">⭐4.5</span>
                </div>
              </div>

              <div className="card-product-info pt-2">
                <b className="price">Brandname</b>
                <Link
                  href="/product-detail"
                  className="text-caption-1 text-secondary-2"
                >
                  V-neck cotton T-shirt
                </Link>
                <div className="price">
                  <span className="current-price me-2">₹790.99</span>
                  <span className="old-price">₹980.00</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div className="card-product card-product-size wow fadeInUp">
              <div className="card-product-wrapper">
                <Link href="/product-detail" className="product-img">
                  <img
                    src="/images/products/womens/women-8.jpg"
                    className="lazyload img-product"
                    alt="image-product"
                  />
                  <img
                    src="/images/products/womens/women-9.jpg"
                    className="lazyload img-hover"
                    alt="image-product"
                  />
                </Link>

                <div className="on-sale-wrap">
                  <span className="on-sale-item">⭐4.5</span>
                </div>
              </div>

              <div className="card-product-info pt-2">
                <b className="price">Brandname</b>
                <Link
                  href="/product-detail"
                  className="text-caption-1 text-secondary-2"
                >
                  V-neck cotton T-shirt
                </Link>
                <div className="price">
                  <span className="current-price me-2">₹790.99</span>
                  <span className="old-price">₹980.00</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div className="card-product card-product-size wow fadeInUp">
              <div className="card-product-wrapper">
                <Link href="/product-detail" className="product-img">
                  <img
                    src="/images/products/womens/women-8.jpg"
                    className="lazyload img-product"
                    alt="image-product"
                  />
                  <img
                    src="/images/products/womens/women-9.jpg"
                    className="lazyload img-hover"
                    alt="image-product"
                  />
                </Link>

                <div className="on-sale-wrap">
                  <span className="on-sale-item">⭐4.5</span>
                </div>
              </div>

              <div className="card-product-info pt-2">
                <b className="price">Brandname</b>
                <Link
                  href="/product-detail"
                  className="text-caption-1 text-secondary-2"
                >
                  V-neck cotton T-shirt
                </Link>
                <div className="price">
                  <span className="current-price me-2">₹790.99</span>
                  <span className="old-price">₹980.00</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div className="card-product card-product-size wow fadeInUp">
              <div className="card-product-wrapper">
                <Link href="/product-detail" className="product-img">
                  <img
                    src="/images/products/womens/women-8.jpg"
                    className="lazyload img-product"
                    alt="image-product"
                  />
                  <img
                    src="/images/products/womens/women-9.jpg"
                    className="lazyload img-hover"
                    alt="image-product"
                  />
                </Link>

                <div className="on-sale-wrap">
                  <span className="on-sale-item">⭐4.5</span>
                </div>
              </div>

              <div className="card-product-info pt-2">
                <b className="price">Brandname</b>
                <Link
                  href="/product-detail"
                  className="text-caption-1 text-secondary-2"
                >
                  V-neck cotton T-shirt
                </Link>
                <div className="price">
                  <span className="current-price me-2">₹790.99</span>
                  <span className="old-price">₹980.00</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            <div className="card-product card-product-size wow fadeInUp">
              <div className="card-product-wrapper">
                <Link href="/product-detail" className="product-img">
                  <img
                    src="/images/products/womens/women-8.jpg"
                    className="lazyload img-product"
                    alt="image-product"
                  />
                  <img
                    src="/images/products/womens/women-9.jpg"
                    className="lazyload img-hover"
                    alt="image-product"
                  />
                </Link>

                <div className="on-sale-wrap">
                  <span className="on-sale-item">⭐4.5</span>
                </div>
              </div>

              <div className="card-product-info pt-2">
                <b className="price">Brandname</b>
                <Link
                  href="/product-detail"
                  className="text-caption-1 text-secondary-2"
                >
                  V-neck cotton T-shirt
                </Link>
                <div className="price">
                  <span className="current-price me-2">₹790.99</span>
                  <span className="old-price">₹980.00</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* 👉 Repeat SwiperSlide blocks for other products */}
        </Swiper>

        {/* 🔴 Pagination (class preserved) */}
        <div className="sw-pagination-recent sw-dots type-circle justify-content-center"></div>
      </div>
    </section>

    </>
  )
}