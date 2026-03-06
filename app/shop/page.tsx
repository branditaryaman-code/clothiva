"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { addToCart } from "@/lib/cart";

type Product = {
  product_id: string;
  product_name: string;
  image_urls: string[];
  selling_price: string;
  mrp?: string;
  status: boolean;
  stock_quantity?: string;
  category_ids: string[];
  average_rating?: number;
  review_count?: number;
};

type Category = {
  doc_id: string;
  category_name: string;
};

export default function WomenPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortLabel, setSortLabel] = useState("Best selling");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);
  const [lastAddedSize, setLastAddedSize] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  /* ---------------- FETCH PRODUCTS ---------------- */

  useEffect(() => {
    const fetchProducts = async () => {
      const q = query(collection(db, "products"), where("status", "==", true));
      const snap = await getDocs(q);

      const data: Product[] = snap.docs.map((doc) => {
        const raw = doc.data() as any;

        return {
          product_id: doc.id,
          product_name: raw.product_name,
          image_urls: raw.image_urls || [],
          selling_price: raw.selling_price,
          mrp: raw.mrp,
          status: raw.status,
          stock_quantity: raw.stock_quantity,
          category_ids: raw.category_ids || [],
          average_rating: raw.average_rating || 0,
          review_count: raw.review_count || 0,
        };
      });

      setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  /* ---------------- FETCH CATEGORIES ---------------- */

  useEffect(() => {
    const fetchCategories = async () => {
      const snap = await getDocs(
        query(collection(db, "categories"), where("status", "==", true))
      );

      setCategories(
        snap.docs.map((d) => ({
          doc_id: d.id,
          ...(d.data() as Omit<Category, "doc_id">),
        }))
      );
    };

    fetchCategories();
  }, []);

  /* ---------------- PRICE RANGE ---------------- */

  const allPrices = useMemo(
    () => products.map((p) => Number(p.selling_price)),
    [products]
  );

  const absoluteMinPrice = allPrices.length ? Math.min(...allPrices) : 0;
  const absoluteMaxPrice = allPrices.length ? Math.max(...allPrices) : 0;

  useEffect(() => {
    if (products.length) {
      setMinPrice(absoluteMinPrice);
      setMaxPrice(absoluteMaxPrice);
    }
  }, [products, absoluteMinPrice, absoluteMaxPrice]);

  /* ---------------- FILTER PRODUCTS ---------------- */

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const price = Number(p.selling_price);

      const categoryMatch = selectedCategoryId
        ? p.category_ids.includes(selectedCategoryId)
        : true;

      const minMatch = minPrice !== null ? price >= minPrice : true;
      const maxMatch = maxPrice !== null ? price <= maxPrice : true;

      return categoryMatch && minMatch && maxMatch;
    });
  }, [products, selectedCategoryId, minPrice, maxPrice]);

  /* ---------------- CART HANDLERS ---------------- */

  const openSizeModal = useCallback((product: Product) => {
    setActiveProduct(product);
    setSelectedSize(null);
    setShowSizeModal(true);
  }, []);

  const confirmAddToCart = useCallback(() => {
    if (!activeProduct || !selectedSize) return;

    addToCart({
      id: `${activeProduct.product_id}-${selectedSize}`,
      title: activeProduct.product_name,
      price: Number(activeProduct.selling_price),
      image: activeProduct.image_urls[0],
      quantity: 1,
      maxStock: Number(activeProduct.stock_quantity || 999),
      size: selectedSize,
    });

    setLastAddedProduct(activeProduct);
    setLastAddedSize(selectedSize);
    setShowSizeModal(false);
    setIsCartDrawerOpen(true);
  }, [activeProduct, selectedSize]);

  /* ---------------- DISCOUNT ---------------- */

  const getDiscountPercent = (mrp?: string, selling?: string) => {
    if (!mrp || !selling) return null;

    const mrpNum = Number(mrp);
    const sellingNum = Number(selling);

    if (mrpNum <= sellingNum) return null;

    return Math.round(((mrpNum - sellingNum) / mrpNum) * 100);
  };

  /* ---------------- LOADING ---------------- */

  if (loading) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Loading products...
      </div>
    );
  }

  return (
    <>
    <div
        className="page-title"
        style={{ backgroundImage: "url(images/section/page-title.jpg)" }}
      >
        <div className="container-full">
          <div className="row">
            <div className="col-12">
              <h3 className="heading text-center">Women</h3>
              <ul className="breadcrumbs d-flex align-items-center justify-content-center">
                <li>
                  <a className="link" href="index.html">
                    Homepage
                  </a>
                </li>
                <li>
                  <i className="icon-arrRight"></i>
                </li>
                <li>Women</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}

      <section className="flat-spacing">
        <div className="container">

       <div className="tf-shop-control d-flex align-items-center justify-content-between">

  {/* LEFT SIDE */}
  <div className="d-flex align-items-center gap-3">

    {/* Filters button */}
   <button
  className="tf-btn-filter"
  type="button"
  data-bs-toggle="offcanvas"
  data-bs-target="#filterShop"
>
  <i className="icon icon-filter"></i>
  Filters
</button>

    {/* Sale text */}
    <div className="d-flex align-items-center gap-2 shop-sale-text">
      <i className="icon icon-checkCircle"></i>

      <p className="text-caption-1 mb-0">
        Shop sale items only
      </p>
    </div>

  </div>


  {/* RIGHT SIDE */}
  <div className="tf-control-sorting d-flex align-items-center gap-2">

    <p className="text-caption-1 mb-0">
      Sort by:
    </p>

    <div className="tf-dropdown-sort">

      <div
        className="btn-select"
        onClick={() => setIsSortOpen((prev) => !prev)}
      >
        <span className="text-sort-value">{sortLabel}</span>
        <span className="icon icon-arrow-down"></span>
      </div>

      {isSortOpen && (
        <div className="dropdown-menu show">

          <div
            className="select-item"
            onClick={() => {
              setSortLabel("Best selling");
              setIsSortOpen(false);
            }}
          >
            <span className="text-value-item">Best selling</span>
          </div>

          <div
            className="select-item"
            onClick={() => {
              setSortLabel("Alphabetically, A-Z");
              setIsSortOpen(false);
            }}
          >
            <span className="text-value-item">Alphabetically, A-Z</span>
          </div>

          <div
            className="select-item"
            onClick={() => {
              setSortLabel("Alphabetically, Z-A");
              setIsSortOpen(false);
            }}
          >
            <span className="text-value-item">Alphabetically, Z-A</span>
          </div>

          <div
            className="select-item"
            onClick={() => {
              setSortLabel("Price, low to high");
              setIsSortOpen(false);
            }}
          >
            <span className="text-value-item">Price, low to high</span>
          </div>

          <div
            className="select-item"
            onClick={() => {
              setSortLabel("Price, high to low");
              setIsSortOpen(false);
            }}
          >
            <span className="text-value-item">Price, high to low</span>
          </div>

        </div>
      )}

    </div>

  </div>

</div>

<div className="offcanvas offcanvas-start canvas-filter" id="filterShop" tabIndex={-1}>
  <div className="canvas-wrapper">

    <div className="canvas-header">
      <h5>Filters</h5>
      <span
        className="icon-close icon-close-popup"
        data-bs-dismiss="offcanvas"
        aria-label="Close"
      ></span>
    </div>

    <div className="canvas-body">

      {/* Categories */}
      <div className="widget-facet facet-categories">
        <h6 className="facet-title">Product Categories</h6>

        <ul className="facet-content">
          <li>
            <a href="#" className="categories-item">
              Oversized T-Shirts <span className="count-cate">(112)</span>
            </a>
          </li>

          <li>
            <a href="#" className="categories-item">
              Classic T-shirts <span className="count-cate">(32)</span>
            </a>
          </li>

          <li>
            <a href="#" className="categories-item">
              Basic Trackpants <span className="count-cate">(42)</span>
            </a>
          </li>

          <li>
            <a href="#" className="categories-item active">
              Oversized Shirts <span className="count-cate">(65)</span>
            </a>
          </li>

          <li>
            <a href="#" className="categories-item">
              Washed Jeans <span className="count-cate">(13)</span>
            </a>
          </li>
        </ul>
      </div>


      {/* Price */}
  <div className="widget-facet facet-price w-100">
  <h6 className="facet-title">Price</h6>

  <div className="price-slider-container w-100">

    <div
      className="price-slider-range"
      style={{
        left: `${(minPrice! / absoluteMaxPrice) * 100}%`,
        right: `${100 - (maxPrice! / absoluteMaxPrice) * 100}%`,
      }}
    ></div>

    <input
      type="range"
      min={absoluteMinPrice}
      max={absoluteMaxPrice}
      value={minPrice ?? absoluteMinPrice}
      onChange={(e) =>
        setMinPrice(Math.min(Number(e.target.value), maxPrice! - 1))
      }
      className="price-range-input w-100"
    />

  </div>

  <div className="box-price-item w-100 text-center">
  <span className="title-price d-block">Min price</span>

  <div className="price-input-wrapper w-80">
    <input
      type="number"
      value={minPrice ?? ""}
      onChange={(e) => setMinPrice(Number(e.target.value))}
    />
    
  </div>
</div>
</div>

      {/* Size */}
      <div className="widget-facet facet-size">

        <h6 className="facet-title">Size</h6>

        <div className="facet-size-box size-box">

          <span className="size-item size-check">XS</span>
          <span className="size-item size-check">S</span>
          <span className="size-item size-check">M</span>
          <span className="size-item size-check">L</span>
          <span className="size-item size-check">XL</span>
          <span className="size-item size-check">2XL</span>
          <span className="size-item size-check">3XL</span>
          <span className="size-item size-check free-size">Free Size</span>

        </div>

      </div>


      {/* Availability */}
      <div className="widget-facet facet-fieldset">

        <h6 className="facet-title">Availability</h6>

        <div className="box-fieldset-item">

          <fieldset className="fieldset-item">

            <input
              type="radio"
              name="availability"
              className="tf-check"
              id="inStock"
            />

            <label htmlFor="inStock">
              In stock <span className="count-stock">(32)</span>
            </label>

          </fieldset>


          <fieldset className="fieldset-item">

            <input
              type="radio"
              name="availability"
              className="tf-check"
              id="outStock"
            />

            <label htmlFor="outStock">
              Out of stock <span className="count-stock">(2)</span>
            </label>

          </fieldset>

        </div>

      </div>

    </div>


    {/* Bottom */}
    <div className="canvas-bottom">

      <button
        id="reset-filter"
        className="tf-btn btn-reset"
      >
        Reset Filters
      </button>

    </div>

  </div>
</div>


          <div className="tf-grid-layout wrapper-shop tf-col-4">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.product_id}
                product={product}
                openSizeModal={openSizeModal}
                getDiscountPercent={getDiscountPercent}
              />
            ))}

          </div>
        </div>
      </section>

      {/* SIZE MODAL */}

      {showSizeModal && activeProduct && (
        <div className="modal-overlay" onClick={() => setShowSizeModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>

            <h4>Select Size</h4>

            <div className="size-grid">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={selectedSize === size ? "active" : ""}
                >
                  {size}
                </button>
              ))}
            </div>

            <button
              disabled={!selectedSize}
              onClick={confirmAddToCart}
              className="btn-main-product"
            >
              ADD TO BAG
            </button>

          </div>
        </div>
      )}

      {/* CART DRAWER */}

      {isCartDrawerOpen && lastAddedProduct && (
        <div className="cart-drawer">
          <h4>Added to Bag</h4>

          <img src={lastAddedProduct.image_urls[0]} width={80} />

          <p>{lastAddedProduct.product_name}</p>

          <p>Size: {lastAddedSize}</p>

          <p>₹{lastAddedProduct.selling_price}</p>

          <a href="/cart" className="btn-main-product">
            VIEW BAG
          </a>
        </div>
      )}
    </>
  );
}

/* ---------------- PRODUCT CARD COMPONENT ---------------- */

const ProductCard = React.memo(
  ({
    product,
    openSizeModal,
    getDiscountPercent,
  }: {
    product: Product;
    openSizeModal: (product: Product) => void;
    getDiscountPercent: (mrp?: string, selling?: string) => number | null;
  }) => {
    return (
      <div className="card-product grid">

        <div className="card-product-wrapper">

          {product.average_rating! > 0 && (
            <div className="on-sale-wrap">
              <span className="on-sale-item">
                ⭐{product.average_rating}
              </span>
            </div>
          )}

          <a href={`/product/${product.product_id}`} className="product-img">

            <img
              className="img-product"
              src={product.image_urls?.[0]}
              alt={product.product_name}
            />

            {product.image_urls?.[1] && (
              <img
                className="img-hover"
                src={product.image_urls[1]}
                alt={product.product_name}
              />
            )}

          </a>

          <div className="list-btn-main">

            <button
              className="btn-main-product"
              onClick={() => openSizeModal(product)}
            >
              Add To cart
            </button>

          </div>
        </div>

        <div className="card-product-info">

          <a
            href={`/product/${product.product_id}`}
            className="text-caption-1 text-secondary-2"
          >
            {product.product_name}
          </a>

          {product.mrp && product.mrp !== product.selling_price ? (
            <div className="price">

              <span className="current-price">
                ₹{product.selling_price}
              </span>

              <span className="old-price">
                ₹{product.mrp}
              </span>

              {getDiscountPercent(product.mrp, product.selling_price) && (
                <span className="text-success">
                  {getDiscountPercent(product.mrp, product.selling_price)}% OFF
                </span>
              )}

            </div>
          ) : (
            <span className="current-price">
              ₹{product.selling_price}
            </span>
          )}

        </div>

      </div>
    );
  }
);