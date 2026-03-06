"use client";
import Link from "next/link"
import React, {useState, useEffect} from "react";
import { useParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db, storage } from "@/lib/firebase";
import Swiper from "swiper";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/navigation";

import { addToWishlist } from "@/lib/wishlist"
import { useRouter } from "next/navigation";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import {
  addDoc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { addToCart } from "@/lib/cart"
import { useRef } from "react";

type Product = {
  product_name: string;
  description: string;
  image_urls: string[];
  selling_price: string;
  mrp?: string;
  sku_id?: string;
  stock_quantity?: string;
  average_rating?: number;
  review_count?: number;
   rating_breakdown?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  reviews_enabled?: boolean;
};
type Review = {
  review_id: string;
  user_name: string;
  rating: number;  
  comment: string;
  image?: string;
  created_at?: any;
};
type Coupon = {
  doc_id: string;
  coupon_code: string;
  type: "fixed" | "percentage";
  value: number;
  expiry: any;
  valid: boolean;
  image?: string;
};
Swiper.use([Navigation, Thumbs]);
const ProductDetailPage: React.FC = () => {
const [activeTab, setActiveTab] = React.useState<
  "description" | "reviews" | "shipping" | "policies"
>("description");
const [product, setProduct] = useState<Product | null>(null);
const [loading, setLoading] = useState(true);
const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
const [showReviewForm, setShowReviewForm] = React.useState(false);
const [selectedSize, setSelectedSize] = useState<string | null>(null);
const [sizeError, setSizeError] = useState<string | null>(null);
const [productReviews, setProductReviews] = useState<Review[]>([]);
const [showAllReviews, setShowAllReviews] = useState(false);
const [loadingReviews, setLoadingReviews] = useState(true);
const [reviewForm, setReviewForm] = useState({
  user_name: "",
  rating: 5,
  comment: "",
  image: "",
});
const [submittingReview, setSubmittingReview] = useState(false);
const [reviewImageFile, setReviewImageFile] = useState<File | null>(null);
const [reviewImagePreview, setReviewImagePreview] = useState<string | null>(null);
const [uploadingImage, setUploadingImage] = useState(false);
const [coupons, setCoupons] = useState<Coupon[]>([]);
const [loadingCoupons, setLoadingCoupons] = useState(true);
const [miniWishlist, setMiniWishlist] = useState<{
  product: Product;
} | null>(null);
const [wishlistIds, setWishlistIds] = useState<string[]>([]);
const [wishlistMessage, setWishlistMessage] = useState<
  "added" | "exists" | null
>(null);
const [miniCart, setMiniCart] = useState<{
  product: Product;
  size: string;
  quantity: number;
} | null>(null);
const couponPrevRef = useRef<HTMLButtonElement | null>(null);
const couponNextRef = useRef<HTMLButtonElement | null>(null);
const couponSwiperRef = useRef<Swiper | null>(null);

const params = useParams();
const productId = params.productId as string;
const [quantity, setQuantity] = useState(1);
const router = useRouter();
useEffect(() => {
  const fetchRelatedProducts = async () => {
    const q = query(
      collection(db, "products"),
      where("status", "==", true)
    );

    const snap = await getDocs(q);

    const data = snap.docs.map((doc) => ({
      product_id: doc.id,
      ...(doc.data() as Omit<Product, "product_id">),
    }));

    setRelatedProducts(data.slice(0, 8)); // limit
  };

  fetchRelatedProducts();
}, []);
useEffect(() => {
  const fetchCoupons = async () => {
    try {
      const q = query(
        collection(db, "coupon"),
        where("valid", "==", true)
      );

      const snap = await getDocs(q);

      const now = new Date();

      const data: Coupon[] = snap.docs
        .map(d => ({
          doc_id: d.id,
          ...(d.data() as Omit<Coupon, "doc_id">),
        }))
        // 🔒 filter expired coupons
        .filter(c => {
          if (!c.expiry) return true;
          const exp =
            typeof c.expiry.toDate === "function"
              ? c.expiry.toDate()
              : new Date(c.expiry);
          return exp >= now;
        });

      setCoupons(data);
    } catch (err) {
      console.error("Failed to fetch coupons", err);
    } finally {
      setLoadingCoupons(false);
    }
  };

  fetchCoupons();
}, []);

useEffect(() => {
  if (!coupons.length) return;

  // Small delay ensures buttons exist
  setTimeout(() => {
    couponSwiperRef.current = new Swiper(".coupon-swiper", {
      slidesPerView: "auto",
      spaceBetween: 12,
      freeMode: true,
      navigation: {
        prevEl: couponPrevRef.current,
        nextEl: couponNextRef.current,
      },
    });
  });
}, [coupons]);

useEffect(() => {
  if (!productId) return;

  const fetchProduct = async () => {
    const ref = doc(db, "products", productId);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      setProduct(snap.data() as Product);
    }

    setLoading(false);
  };

  fetchProduct();
}, [productId]);

useEffect(() => {
  if (!productId) return;

  const fetchReviews = async () => {
    try {
      const q = query(
        collection(db, "products", productId, "reviews"),
        where("status", "==", true),
        orderBy("created_at", "desc")
      );

      const snap = await getDocs(q);

      const data: Review[] = snap.docs.map((d) => ({
        review_id: d.id,
        ...(d.data() as Omit<Review, "review_id">),
      }));

      setProductReviews(data);
    } catch (err) {
      console.error("Failed to fetch reviews", err);
    } finally {
      setLoadingReviews(false);
    }
  };

  fetchReviews();
}, [productId]);

useEffect(() => {
  if (!product || !product.image_urls?.length) return;

  // destroy existing swiper if any
  document
    .querySelectorAll(".swiper")
    .forEach((el: any) => el.swiper && el.swiper.destroy(true, true));

  const thumbsSwiper = new Swiper(".tf-product-media-thumbs", {
    direction: "vertical",
     slidesPerView: 5,       
    spaceBetween: 10,
    watchSlidesProgress: true,
  });

  new Swiper(".tf-product-media-main", {
  spaceBetween: 10,
  navigation: {
    nextEl: ".tf-swiper-next",
    prevEl: ".tf-swiper-prev",
  },
  thumbs: {
    swiper: thumbsSwiper,
  },
});

}, [product]);
useEffect(() => {
  if (!miniCart) return;

  const timer = setTimeout(() => {
    setMiniCart(null);
  }, 2000); // ⏱ 2 seconds (tweakable)

  return () => clearTimeout(timer); // ✅ cleanup
}, [miniCart]);
useEffect(() => {
  if (!miniWishlist) return;

  const timer = setTimeout(() => {
    setMiniWishlist(null);
    setWishlistMessage(null);
  }, 2000);

  return () => clearTimeout(timer);
}, [miniWishlist]);
useEffect(() => {
  const stored = localStorage.getItem("wishlist");
  if (!stored) return;

  try {
    const parsed = JSON.parse(stored);
    const ids = parsed.map((item: any) => item.id);
    setWishlistIds(ids);
  } catch (e) {
    console.error("Invalid wishlist data");
  }
}, []);
if (loading) {
  return <div className="container">Loading...</div>;
}

if (!product) {
  return <div className="container">Product not found</div>;
}



const reviewCount = product.review_count ?? 0;
const averageRating = product.average_rating ?? 0;
const ratingBreakdown = product.rating_breakdown ?? {
  5: 0,
  4: 0,
  3: 0,
  2: 0,
  1: 0,
};

const maxStock = Number(product?.stock_quantity || 999);

const increaseQty = () => {
  setQuantity((prev) => (prev < maxStock ? prev + 1 : prev));
};

const decreaseQty = () => {
  setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
};

const handleQtyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = Number(e.target.value);

  if (isNaN(value)) return;

  if (value < 1) {
    setQuantity(1);
  } else if (value > maxStock) {
    setQuantity(maxStock);
  } else {
    setQuantity(value);
  }
};

const handleAddToCart = () => {
  addToCart({
    id: productId,
    title: product.product_name,
    price: Number(product.selling_price),
    image: product.image_urls?.[0],
    quantity: quantity
  });
   router.push("/cart");
};


const handleBuyNow = () => {
  if (!product) return;

  if (!selectedSize) {
    setSizeError("Please select a size before continuing");
    return;
  }

  addToCart({
    id: productId,
    title: product.product_name,
    price: Number(product.selling_price),
    image: product.image_urls[0],
    quantity,
    maxStock: Number(product.stock_quantity || 999),
    size: selectedSize,
  });

  router.push("/cart");
};



const handleAddToWishlist = () => {
  if (!product) return;

  // 🚫 DUPLICATION CHECK
  if (wishlistIds.includes(productId)) {
    setWishlistMessage("exists");
    setMiniWishlist({ product });
    return;
  }

  // ✅ ADD TO WISHLIST
  addToWishlist({
    id: productId,
    title: product.product_name,
    price: Number(product.selling_price),
    image: product.image_urls[0],
  });

  // ✅ UPDATE LOCAL STATE
  setWishlistIds((prev) => [...prev, productId]);
  setWishlistMessage("added");

  // ✅ SHOW MINI WISHLIST
  setMiniWishlist({ product });
};

const handleSubmitReview = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!productId) return;

  if (!reviewForm.user_name || !reviewForm.comment) {
    alert("Name and comment required");
    return;
  }

  try {
    setSubmittingReview(true);

    let imageUrl = "";

    // ✅ Upload image SAFELY
    if (reviewImageFile) {
      setUploadingImage(true);

      const imageRef = ref(
        storage,
        `reviews/${productId}/${Date.now()}-${reviewImageFile.name}`
      );

      await uploadBytes(imageRef, reviewImageFile);
      imageUrl = await getDownloadURL(imageRef);

      setUploadingImage(false);
    }

    // ✅ Add review to Firestore
    const reviewDoc = await addDoc(
      collection(db, "products", productId, "reviews"),
      {
        user_name: reviewForm.user_name,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
        image: imageUrl,
        status: true,
        created_at: serverTimestamp(),
      }
    );

    await updateDoc(reviewDoc, { review_id: reviewDoc.id });

    // ✅ Recalculate ratings
    const snap = await getDocs(
      collection(db, "products", productId, "reviews")
    );

    const active = snap.docs
      .map(d => d.data())
      .filter(r => r.status === true);

    const breakdown = { 5:0,4:0,3:0,2:0,1:0 };
    let total = 0;

    active.forEach(r => {
      const rounded = Math.round(r.rating);
      breakdown[rounded as 1|2|3|4|5]++;
      total += r.rating;
    });

    const count = active.length;
    const avg = count === 0 ? 0 : total / count;

    await updateDoc(doc(db, "products", productId), {
      average_rating: Number(avg.toFixed(1)),
      review_count: count,
      rating_breakdown: breakdown,
    });

    // ✅ Optimistic UI
    setProductReviews(prev => [
      {
        review_id: reviewDoc.id,
        user_name: reviewForm.user_name,
        rating: reviewForm.rating,
        comment: reviewForm.comment,
        image: imageUrl,
        created_at: new Date(),
      },
      ...prev,
    ]);

    // ✅ Reset
    setReviewForm({ user_name:"", rating:5, comment:"", image:"" });
    setReviewImageFile(null);
    setReviewImagePreview(null);
    setShowReviewForm(false);

  } catch (err) {
    console.error("Review submit failed:", err);
    alert("Failed to submit review");
  } finally {
    setSubmittingReview(false);
    setUploadingImage(false);
  }
};

const formatReviewDate = (created_at: any) => {
  if (!created_at) return "";

  // Firestore Timestamp
  if (typeof created_at.toDate === "function") {
    return created_at.toDate().toLocaleDateString();
  }

  // JS Date
  if (created_at instanceof Date) {
    return created_at.toLocaleDateString();
  }

  return "";
};
const getDiscountPercent = (mrp?: string, selling?: string) => {
  if (!mrp || !selling) return null;

  const mrpNum = Number(mrp);
  const sellingNum = Number(selling);

  if (isNaN(mrpNum) || isNaN(sellingNum)) return null;
  if (mrpNum <= sellingNum) return null;

  return Math.round(((mrpNum - sellingNum) / mrpNum) * 100);
};


  return (
    <>
   <div className="tf-breadcrumb">
  <div className="container">

    <div className="tf-breadcrumb-wrap">

      <div className="tf-breadcrumb-list">

        <Link href="/" className="text text-caption-1">
          Homepage
        </Link>

        <i className="icon icon-arrRight"></i>

        

        <i className="icon icon-arrRight"></i>

        <span className="text text-caption-1">
          {product.product_name}
        </span>

      </div>

    </div>

  </div>
</div>
<section className="flat-spacing">
  <div className="container">

    {/* ROW START */}
    <div className="row">

      {/* LEFT SIDE → PRODUCT IMAGES */}
      <div className="col-md-6">

        <div className="tf-product-media-wrap sticky-top">

          <div className="thumbs-slider">

            {/* THUMBNAIL SWIPER */}
            <div
              dir="ltr"
              className="swiper tf-product-media-thumbs other-image-zoom"
              data-direction="vertical"
            >
              <div className="swiper-wrapper stagger-wrap">

                {product.image_urls?.map((img, i) => (
                  <div key={i} className="swiper-slide stagger-item">
                    <div className="item">
                      <img
                        className="lazyload"
                        src={img}
                        alt={product.product_name}
                      />
                    </div>
                  </div>
                ))}

              </div>
            </div>

            {/* MAIN IMAGE SWIPER */}
            <div
              dir="ltr"
              className="swiper tf-product-media-main"
              id="gallery-swiper-started"
            >
              <div className="swiper-wrapper">

                {product.image_urls?.map((img, i) => (
                  <div key={i} className="swiper-slide">
                    <a
                      href={img}
                      target="_blank"
                      className="item"
                      data-pswp-width="600px"
                      data-pswp-height="800px"
                    >
                      <img
                        className="tf-image-zoom lazyload"
                        data-zoom={img}
                        src={img}
                        alt={product.product_name}
                      />
                    </a>
                  </div>
                ))}

              </div>
            </div>

          </div>

        </div>

      </div>


      {/* RIGHT SIDE → PRODUCT DETAILS */}
      <div className="col-md-6">

        <div className="tf-product-info-wrap position-relative">

          <div className="tf-product-info-list">

            <div className="tf-product-info-heading">

              <div className="tf-product-info-name mb-0">

                <b className="price">Brandname</b>

                <h5 className="text">
                  {product.product_name}
                </h5>

                <div className="d-flex align-items-center">

                  <div className="rating-badge ms-auto">

                    <div className="on-sale-wrap">
                      <span className="on-sale-item">
                        ⭐ {product.average_rating || 0}
                      </span>
                    </div>

                    <span className="divider">|</span>

                    <span className="review-count">
                      {product.review_count || 0}
                    </span>

                  </div>

                </div>

              </div>


              {/* PRICE */}
              <div className="tf-product-info-desc">

                <div className="tf-product-info-price">

                  <h5 className="price-on-sale font-2">
                    ₹{product.selling_price}
                  </h5>

                  {product.mrp && (
                    <>
                      <div className="compare-at-price font-2">
                        ₹{product.mrp}
                      </div>

                      <span className="text-success me-2">
                        {getDiscountPercent(product.mrp, product.selling_price)}% OFF
                      </span>
                    </>
                  )}

                  <p className="text-gray-100">
                    Inclusive of all taxes
                  </p>

                </div>


                {/* SKU */}
                <ul className="tf-product-info-sku">

                  <li>
                    <p className="text-caption-1">SKU:</p>
                    <p className="text-caption-1 text-1">
                      {product.sku_id}
                    </p>
                  </li>

                  <li>
                    <p className="text-caption-1">Vendor:</p>
                    <p className="text-caption-1 text-1">
                      Brandname
                    </p>
                  </li>

                  <li>
                    <p className="text-caption-1">Available:</p>
                    <p className="text-caption-1 text-1">
                      {Number(product.stock_quantity) > 0 ? "Instock" : "Out of stock"}
                    </p>
                  </li>

                </ul>

              </div>
              <div className="variant-picker-item mt_20">

  <div className="d-flex justify-content-between mb_12">

    <div className="variant-picker-label">
      Select Size :
    </div>

    <a
      href="#size-guide"
      data-bs-toggle="modal"
      className="size-guide text-title link"
    >
      <b>Size Guide</b>
    </a>

  </div>


  <div className="variant-picker-values gap12">

    {["S", "M", "L", "XL", "XXL"].map((size) => (

      <label
        key={size}
        className={`style-text size-btn ${
          size === "XXL" ? "type-disable" : ""
        } ${selectedSize === size ? "active" : ""}`}
      >

        <input
          type="radio"
          name="size1"
          value={size}
          checked={selectedSize === size}
          onChange={() => setSelectedSize(size)}
          disabled={size === "XXL"}
          style={{ display: "none" }}
        />

        <span className="text-title">
          {size}
        </span>

      </label>

    ))}

  </div>

</div>
{/* QUANTITY */}
<div className="tf-product-info-quantity mt_12">

  <div className="title mt_20 mb_12">
    Quantity:
  </div>

  <div className="wg-quantity">

    <span
      className="btn-quantity btn-decrease"
      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
    >
      -
    </span>

    <input
      className="quantity-product"
      type="text"
      value={quantity}
      readOnly
    />

    <span
      className="btn-quantity btn-increase"
      onClick={() => setQuantity((q) => q + 1)}
    >
      +
    </span>

  </div>

</div>


{/* ADD TO CART + WISHLIST */}
<div>

  <div className="tf-product-info-by-btn mb_10 mt_20">

    {/* ADD TO CART */}
   <button
  onClick={handleAddToCart}
  className="btn-style-2 flex-grow-1 text-btn-uppercase fw-6 btn-add-to-cart"
>
  <span>Add to cart - </span>

  <span className="tf-qty-price total-price">
    ₹{Number(product.selling_price) * quantity}
  </span>
</button>

   


    {/* COMPARE */}
    <button
      className="box-icon hover-tooltip compare btn-icon-action"
    >

      <span className="icon icon-gitDiff"></span>

      <span className="tooltip text-caption-2">
        Compare
      </span>

    </button>


    {/* WISHLIST */}
    <button
      onClick={handleAddToWishlist}
      className="box-icon hover-tooltip wishlist btn-icon-action"
    >

      <span className="icon icon-heart"></span>

      <span className="tooltip text-caption-2">
        Wishlist
      </span>

    </button>


    

  </div>

  <a href="shopping-cart.html" className="btn-style-3 text-btn-uppercase">Buy it now</a>

  
{/* SIZE MODAL */}
<div
  className="modal fade"
  id="sizeModal"
  tabIndex={-1}
  aria-hidden="true"
>
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content tf-add-cart-success">

      {/* HEADER */}
      <div className="tf-add-cart-heading">

        <h5>Select Size</h5>

        <i
          className="icon icon-close tf-add-cart-close"
          data-bs-dismiss="modal"
        ></i>

      </div>


      {/* SIZE OPTIONS */}
      <div className="tf-add-cart-product">

        <div className="d-flex gap-2 mb-3">

          {["S", "M", "L", "XL"].map((size) => (

            <button
              key={size}
              className={`btn btn-outline-dark size-btn ${
                selectedSize === size ? "active" : ""
              }`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>

          ))}

        </div>

      </div>


      {/* VIEW CART */}
      <button
        className="tf-btn w-100 btn-fill radius-4"
        onClick={() => router.push("/cart")}
      >
        <span className="text text-btn-uppercase">
          View cart
        </span>
      </button>

    </div>
  </div>
</div>

</div>
{/* BUY NOW */}


</div>


{/* PRODUCT HELP SECTION */}
<div className="tf-product-info-help">

  <div className="tf-product-info-extra-link">

    <a
      href="#delivery_return"
      data-bs-toggle="modal"
      className="tf-product-extra-icon"
    >
      <div className="icon">
        <i className="icon-shipping"></i>
      </div>
      <p className="text-caption-1">Delivery & Return</p>
    </a>

    <a
      href="#ask_question"
      data-bs-toggle="modal"
      className="tf-product-extra-icon"
    >
      <div className="icon">
        <i className="icon-question"></i>
      </div>
      <p className="text-caption-1">Ask A Question</p>
    </a>

    <a
      href="#share_social"
      data-bs-toggle="modal"
      className="tf-product-extra-icon"
    >
      <div className="icon">
        <i className="icon-share"></i>
      </div>
      <p className="text-caption-1">Share</p>
    </a>

  </div>


  {/* DELIVERY TIME */}
  <div className="tf-product-info-time">

    <div className="icon">
      <i className="icon-timer"></i>
    </div>

    <p className="text-caption-1">
      Estimated Delivery:&nbsp;&nbsp;
      <span>12-26 days</span> (International),
      <span> 3-6 days</span> (United States)
    </p>

  </div>


  {/* RETURN POLICY */}
  <div className="tf-product-info-return">

    <div className="icon">
      <i className="icon-arrowClockwise"></i>
    </div>

    <p className="text-caption-1">
      Return within <span>45 days</span> of purchase.
      Duties & taxes are non-refundable.
    </p>

  </div>


  {/* STORE LOCATION */}
  <div className="dropdown dropdown-store-location">

    <div
      className="dropdown-title dropdown-backdrop"
      data-bs-toggle="dropdown"
      aria-haspopup="true"
    >

      <div className="tf-product-info-view link">

        <div className="icon">
          <i className="icon-map-pin"></i>
        </div>

        <span>View Store Information</span>

      </div>

    </div>


    <div className="dropdown-menu dropdown-menu-end">

      <div className="dropdown-content">

        <div className="dropdown-content-heading">

          <h5>Store Location</h5>

          <i className="icon icon-close"></i>

        </div>

        <div className="line-bt"></div>

        <div>
          <h6>Fashion Modave</h6>
          <p>Pickup available. Usually ready in 24 hours</p>
        </div>

        <div>
          <p>766 Rosalinda Forges Suite 044,</p>
          <p>Gracielahaven, Oregon</p>
        </div>

      </div>

    </div>

  </div>

</div>


{/* PAYMENT METHODS */}
<div className="tf-product-info-guranteed mt_20">

  <div className="text-title">
    Guranteed safe checkout:
  </div>

  <div className="tf-payment">

    <a href="#">
      <img src="/images/payment/img-1.png" alt="" />
    </a>

    <a href="#">
      <img src="/images/payment/img-2.png" alt="" />
    </a>

    <a href="#">
      <img src="/images/payment/img-3.png" alt="" />
    </a>

    <a href="#">
      <img src="/images/payment/img-4.png" alt="" />
    </a>

    <a href="#">
      <img src="/images/payment/img-5.png" alt="" />
    </a>

    <a href="#">
      <img src="/images/payment/img-6.png" alt="" />
    </a>

  </div>

</div>

            </div>

          </div>

        </div>

      </div>
      

    </div>
    {/* ROW END */}
    {/* STICKY ADD TO CART */}
<div className="tf-sticky-btn-atc">

  <div className="container">
    <div className="row">
      <div className="col-12">

        <form className="form-sticky-atc">

          {/* PRODUCT */}
          <div className="tf-sticky-atc-product">

            <div className="image">
              <img
                src={product.image_urls?.[0]}
                alt={product.product_name}
              />
            </div>

            <div className="content">

              <div className="text-title">
                {product.product_name}
              </div>

              <div className="text-caption-1 text-secondary-2">
                {selectedSize || "Select size"}
              </div>

              <div className="text-title">
                ₹{product.selling_price}
              </div>

            </div>

          </div>


          {/* INFO */}
          <div className="tf-sticky-atc-infos">

            {/* SIZE */}
            <div className="tf-sticky-atc-size d-flex gap-12 align-items-center">

              <div className="tf-sticky-atc-infos-title text-title">
                Size:
              </div>

              <select
                className="form-select"
                value={selectedSize || ""}
                onChange={(e) => setSelectedSize(e.target.value)}
              >

                <option value="">Select</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>

              </select>

            </div>


            {/* QUANTITY */}
            <div className="tf-sticky-atc-quantity d-flex gap-12 align-items-center">

              <div className="tf-sticky-atc-infos-title text-title">
                Quantity:
              </div>

              <div className="wg-quantity style-1">

                <span
                  className="btn-quantity minus-btn"
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                >
                  -
                </span>

                <input
                  type="text"
                  value={quantity}
                  readOnly
                />

                <span
                  className="btn-quantity plus-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </span>

              </div>

            </div>


            {/* ADD TO CART */}
            <div className="tf-sticky-atc-btns">

              <button
                type="button"
                className="tf-btn w-100 btn-reset radius-4 btn-add-to-cart"
                onClick={handleAddToCart}
              >

                <span className="text text-btn-uppercase">
                  Add To Cart
                </span>

              </button>

            </div>

          </div>

        </form>

      </div>
    </div>
  </div>

</div>



{/* PRODUCT DESCRIPTION TABS */}
<section>

<div className="container pt_100">
<div className="row">
<div className="col-12">

<div className="widget-tabs style-1">

{/* TAB MENU */}

<ul className="widget-menu-tab">

<li
className={`item-title ${activeTab === "description" ? "active" : ""}`}
onClick={() => setActiveTab("description")}
>
<span className="inner">Description</span>
</li>

<li
className={`item-title ${activeTab === "reviews" ? "active" : ""}`}
onClick={() => setActiveTab("reviews")}
>
<span className="inner">Customer Reviews</span>
</li>

<li
className={`item-title ${activeTab === "shipping" ? "active" : ""}`}
onClick={() => setActiveTab("shipping")}
>
<span className="inner">Shipping & Returns</span>
</li>

<li
className={`item-title ${activeTab === "policies" ? "active" : ""}`}
onClick={() => setActiveTab("policies")}
>
<span className="inner">Return Policies</span>
</li>

</ul>


{/* TAB CONTENT */}

<div className="widget-content-tab">


{/* DESCRIPTION TAB */}

<div
className={`widget-content-inner ${
activeTab === "description" ? "active" : ""
}`}
>

<div className="tab-description">

<div className="right">

<div className="letter-1 text-btn-uppercase mb_12">
{product.product_name}
</div>

<p className="mb_12 text-secondary">
{product.description}
</p>

<p className="text-secondary">
Thick knitted fabric. Short design. Straight design.
Rounded neck. Sleeveless. Straps. Cable knit finish.
</p>

</div>

<div className="left">

<div className="letter-1 text-btn-uppercase mb_12">
COMPOSITION, ORIGIN AND CARE GUIDELINES
</div>

<ul className="list-text type-disc mb_12 gap-6">

<li className="font-2">
Composition: 55% polyester, 30% acrylic, 13% polyamide, 2% elastane
</li>

<li className="font-2">
Designed in Barcelona
</li>

<li className="font-2">
Origin
</li>

<li className="font-2">
Manufacture: USA
</li>

</ul>

<div className="text-caption-2">
MACHINE WASHING MAX 30°C / 85ºF SHORT SPIN DRY
</div>

</div>

</div>

</div>


{/* REVIEWS TAB */}

<div
className={`widget-content-inner ${
activeTab === "reviews" ? "active" : ""
}`}
>

 <div className="tab-reviews write-cancel-review-wrap">

    {/* REVIEW HEADER */}

    <div className="tab-reviews-heading">

      <div className="top">

        <div className="text-center">

          <div className="number title-display">4.9</div>

          <div className="list-star">
            <i className="icon icon-star"></i>
            <i className="icon icon-star"></i>
            <i className="icon icon-star"></i>
            <i className="icon icon-star"></i>
            <i className="icon icon-star"></i>
          </div>

          <p>(168 Ratings)</p>

        </div>


        {/* RATING BREAKDOWN */}

        <div className="rating-score">

          <div className="item">
            <div className="number-1 text-caption-1">5</div>
            <i className="icon icon-star"></i>
            <div className="line-bg">
              <div style={{ width: "94.67%" }}></div>
            </div>
            <div className="number-2 text-caption-1">59</div>
          </div>

          <div className="item">
            <div className="number-1 text-caption-1">4</div>
            <i className="icon icon-star"></i>
            <div className="line-bg">
              <div style={{ width: "60%" }}></div>
            </div>
            <div className="number-2 text-caption-1">46</div>
          </div>

          <div className="item">
            <div className="number-1 text-caption-1">3</div>
            <i className="icon icon-star"></i>
            <div className="line-bg">
              <div style={{ width: "0%" }}></div>
            </div>
            <div className="number-2 text-caption-1">0</div>
          </div>

          <div className="item">
            <div className="number-1 text-caption-1">2</div>
            <i className="icon icon-star"></i>
            <div className="line-bg">
              <div style={{ width: "0%" }}></div>
            </div>
            <div className="number-2 text-caption-1">0</div>
          </div>

          <div className="item">
            <div className="number-1 text-caption-1">1</div>
            <i className="icon icon-star"></i>
            <div className="line-bg">
              <div style={{ width: "0%" }}></div>
            </div>
            <div className="number-2 text-caption-1">0</div>
          </div>

        </div>

      </div>


      <div>

        <div className="btn-style-4 text-btn-uppercase letter-1 btn-comment-review btn-cancel-review">
          Cancel Review
        </div>

        <div className="btn-style-4 text-btn-uppercase letter-1 btn-comment-review btn-write-review">
          Write a review
        </div>

      </div>

    </div>


    {/* COMMENT LIST */}

    <div className="reply-comment style-1 cancel-review-wrap">

      <div className="d-flex mb_24 gap-20 align-items-center justify-content-between flex-wrap">

        <h4>03 Comments</h4>

        <div className="d-flex align-items-center gap-12">

          <div className="text-caption-1">Sort by:</div>

          <div className="tf-dropdown-sort" data-bs-toggle="dropdown">

            <div className="btn-select">
              <span className="text-sort-value">Most Recent</span>
              <span className="icon icon-arrow-down"></span>
            </div>

            <div className="dropdown-menu">

              <div className="select-item active">
                <span className="text-value-item">Most Recent</span>
              </div>

              <div className="select-item">
                <span className="text-value-item">Oldest</span>
              </div>

              <div className="select-item">
                <span className="text-value-item">Most Popular</span>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* COMMENT ITEM */}

      <div className="reply-comment-wrap">

        <div className="reply-comment-item">

          <div className="user">

            <div className="image">
              <img src="/images/avatar/user-default.jpg" alt="" />
            </div>

            <div>

              <h6>
                <a href="#" className="link">
                  Superb quality apparel that exceeds expectations
                </a>
              </h6>

              <div className="day text-secondary-2 text-caption-1">
                1 days ago -
              </div>

            </div>

          </div>

          <p className="text-secondary">
            Great theme - we were looking for a theme with lots of built in features and flexibility and this was perfect.
          </p>

        </div>

      </div>

    </div>



    {/* WRITE REVIEW FORM */}

    <form className="form-write-review write-review-wrap">

      <div className="heading">

        <h4>Write a review:</h4>

        <div className="list-rating-check">

          {[5,4,3,2,1].map((star) => (
            <span key={star}>
              <input type="radio" id={`star${star}`} name="rate" value={star}/>
              <label htmlFor={`star${star}`}></label>
            </span>
          ))}

        </div>

      </div>


      <div className="mb_32">

        <div className="mb_8">Review Title</div>

        <fieldset className="mb_20">
          <input
            type="text"
            placeholder="Give your review a title"
            required
          />
        </fieldset>


        <div className="mb_8">Review</div>

        <fieldset className="d-flex mb_20">
          <textarea
            rows={4}
            placeholder="Write your comment here"
            required
          />
        </fieldset>


        <div className="cols mb_20">

          <fieldset>
            <input
              type="text"
              placeholder="Your Name (Public)"
              required
            />
          </fieldset>

          <fieldset>
            <input
              type="email"
              placeholder="Your email (private)"
              required
            />
          </fieldset>

        </div>


        <div className="d-flex align-items-center check-save">

          <input
            type="checkbox"
            className="tf-check"
            id="check1"
          />

          <label
            className="text-secondary text-caption-1"
            htmlFor="check1"
          >
            Save my name, email, and website in this browser for the next time I comment.
          </label>

        </div>

      </div>


      <div className="button-submit">
        <button className="text-btn-uppercase" type="submit">
          Submit Reviews
        </button>
      </div>

    </form>

  </div>

</div>


{/* SHIPPING TAB */}

<div
className={`widget-content-inner ${
activeTab === "shipping" ? "active" : ""
}`}
>

  <div className="tab-shipping">

    <div className="w-100">

      <div className="text-btn-uppercase mb_12">
        We've got your back
      </div>

      <p className="mb_12">
        One delivery fee to most locations (check our Orders & Delivery page)
      </p>

      <p>
        Free returns within 14 days (excludes final sale and made-to-order
        items, face masks and certain products containing hazardous or
        flammable materials, such as fragrances and aerosols)
      </p>

    </div>



    <div className="w-100">

      <div className="text-btn-uppercase mb_12">
        Import duties information
      </div>

      <p>
        Let us handle the legwork. Delivery duties are included in the item
        price when shipping to all EU countries (excluding the Canary Islands),
        plus The United Kingdom, USA, Canada, China Mainland, Australia, New
        Zealand, Puerto Rico, Switzerland, Singapore, Republic Of Korea,
        Kuwait, Mexico, Qatar, India, Norway, Saudi Arabia, Taiwan Region,
        Thailand, U.A.E., Japan, Brazil, Isle of Man, San Marino, Colombia,
        Chile, Argentina, Egypt, Lebanon, Hong Kong SAR, Bahrain and Turkey.
        All import duties are included in your order – the price you see is
        the price you pay.
      </p>

    </div>



    <div className="w-100">

      <div className="text-btn-uppercase mb_12">
        Estimated delivery
      </div>

      <p className="mb_6 font-2">
        Express: May 10 - May 17
      </p>

      <p className="font-2">
        Sending from USA
      </p>

    </div>



    <div className="w-100">

      <div className="text-btn-uppercase mb_12">
        Need more information?
      </div>

      <div>
        <a
          href="#"
          className="link text-secondary text-decoration-underline mb_6 font-2"
        >
          Orders & delivery
        </a>
      </div>

      <div>
        <a
          href="#"
          className="link text-secondary text-decoration-underline mb_6 font-2"
        >
          Returns & refunds
        </a>
      </div>

      <div>
        <a
          href="#"
          className="link text-secondary text-decoration-underline font-2"
        >
          Duties & taxes
        </a>
      </div>

    </div>

  </div>

</div>


{/* POLICY TAB */}

<div
className={`widget-content-inner ${
activeTab === "policies" ? "active" : ""
}`}
>

<div className="tab-policies">

    <div className="text-btn-uppercase mb_12">
      Return Policies
    </div>

    <p className="mb_12 text-secondary">
      At Modave, we stand behind the quality of our products. If you're not
      completely satisfied with your purchase, we offer hassle-free returns
      within 30 days of delivery.
    </p>


    <div className="text-btn-uppercase mb_12">
      Easy Exchanges or Refunds
    </div>

    <ul className="list-text type-disc mb_12 gap-6">

      <li className="text-secondary font-2">
        Exchange your item for a different size, color, or style,
        or receive a full refund.
      </li>

      <li className="text-secondary font-2">
        All returned items must be unworn, in their original
        packaging, and with tags attached.
      </li>

    </ul>


    <div className="text-btn-uppercase mb_12">
      Simple Process
    </div>

    <ul className="list-text type-number">

      <li className="text-secondary font-2">
        Initiate your return online or contact our customer
        service team for assistance.
      </li>

      <li className="text-secondary font-2">
        Pack your item securely and include the original
        packing slip.
      </li>

      <li className="text-secondary font-2">
        Ship your return back to us using our prepaid
        shipping label.
      </li>

      <li className="text-secondary font-2">
        Once received, your refund will be processed promptly.
      </li>

    </ul>


    <p className="text-secondary font-2">
      For any questions or concerns regarding returns,
      don't hesitate to reach out to our dedicated
      customer service team. Your satisfaction is our priority.
    </p>

  </div>

</div>


</div>

</div>

</div>
</div>
</div>

</section>
    


</section>
{/* /Product_Description_Tabs */}
<section className="flat-spacing">
  <div className="container flat-animate-tab">

    {/* TAB HEADER */}
    <ul
      className="tab-product justify-content-sm-center"
      role="tablist"
    >
      <li className="nav-tab-item">
        <a
          href="#relatedProducts"
          className="active"
          data-bs-toggle="tab"
        >
          Related Products
        </a>
      </li>

      <li className="nav-tab-item">
        <a
          href="#recentlyViewed"
          data-bs-toggle="tab"
        >
          Recently Viewed
        </a>
      </li>
    </ul>

    <div className="tab-content">

      {/* RELATED PRODUCTS */}
     <div
  className="tab-pane active show"
  id="relatedProducts"
>
  <div className="swiper tf-sw-latest">
    <div className="swiper-wrapper">

      {relatedProducts.map((p) => (
        <div key={p.product_name} className="swiper-slide">

          <div className="card-product grid">

            <div className="card-product-wrapper">

              <a
                href={`/product/${p.product_name}`}
                className="product-img"
              >
                <img
                  className="lazyload img-product"
                  src={p.image_urls?.[0]}
                  alt={p.product_name}
                />

                {p.image_urls?.[1] && (
                  <img
                    className="lazyload img-hover"
                    src={p.image_urls[1]}
                    alt={p.product_name}
                  />
                )}
              </a>

              <div className="list-btn-main">
                <button className="btn-main-product">
                  Add To Cart
                </button>
              </div>

            </div>

            {/* BRAND + WISHLIST */}
            <div className="card-product-info d-flex align-items-center gap-2">
              <b className="price">Brandname</b>

              <button className="box-icon wishlist btn-icon-action ms-auto">
                <i className="icon icon-heart"></i>
              </button>
            </div>

            {/* PRODUCT NAME + PRICE */}
            <div className="card-product-info pt-0">

              <a
                href={`/product/${p.product_name}`}
                className="text-caption-1 text-secondary-2"
              >
                {p.product_name}
              </a>

              {p.mrp && p.mrp !== p.selling_price ? (
                <div className="price">

                  <span className="current-price me-2">
                    ₹{p.selling_price}
                  </span>

                  <span className="old-price">
                    ₹{p.mrp}
                  </span>

                  <span className="text-success">
                    {Math.round(
                      ((Number(p.mrp) - Number(p.selling_price)) /
                        Number(p.mrp)) *
                        100
                    )}
                    % OFF
                  </span>

                </div>
              ) : (
                <span className="current-price">
                  ₹{p.selling_price}
                </span>
              )}

            </div>

          </div>

        </div>
      ))}

    </div>
  </div>
</div>

      {/* RECENTLY VIEWED (Optional) */}
      <div
        className="tab-pane"
        id="recentlyViewed"
      >
        <p className="text-center mt-20">
          Recently viewed products will appear here.
        </p>
      </div>

    </div>

  </div>
</section>


{/* ⭐ REVIEW SIDE DRAWER */}
{showReviewForm && (
  <div className="review-drawer-overlay">

    {/* BACKDROP */}
    <div
      className="review-drawer-backdrop"
      onClick={() => setShowReviewForm(false)}
    />

    {/* DRAWER */}
    <div className="review-drawer">

      {/* HEADER */}
      <div className="review-drawer-header">
        <h4>Write a review</h4>
        <button
          className="close"
          onClick={() => setShowReviewForm(false)}
        >
          ✕
        </button>
      </div>

      {/* FORM */}
      <form
        className="review-drawer-body"
        onSubmit={handleSubmitReview}
      >
        {/* NAME */}
        <fieldset className="mb_20">
          <label>Your name</label>
          <input
            type="text"
            value={reviewForm.user_name}
            onChange={(e) =>
              setReviewForm({
                ...reviewForm,
                user_name: e.target.value,
              })
            }
            required
          />
        </fieldset>

        {/* RATING */}
        <fieldset className="mb_20">
          <label>Rating</label>
          <select
            value={reviewForm.rating}
            onChange={(e) =>
              setReviewForm({
                ...reviewForm,
                rating: Number(e.target.value),
              })
            }
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Star{r > 1 && "s"}
              </option>
            ))}
          </select>
        </fieldset>

        {/* COMMENT */}
        <fieldset className="mb_20">
          <label>Review</label>
          <textarea
            rows={4}
            value={reviewForm.comment}
            onChange={(e) =>
              setReviewForm({
                ...reviewForm,
                comment: e.target.value,
              })
            }
            required
          />
        </fieldset>

        {/* IMAGE UPLOAD */}
<fieldset className="mb_20">
  <label>Upload image (optional)</label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setReviewImageFile(file);
      setReviewImagePreview(URL.createObjectURL(file));
    }}
  />

  {reviewImagePreview && (
    <img
      src={reviewImagePreview}
      alt="Preview"
      style={{
        marginTop: "10px",
        width: "120px",
        height: "120px",
        objectFit: "cover",
        borderRadius: "6px",
        border: "1px solid #e5e5e5",
      }}
    />
  )}
</fieldset>

        {/* ACTION */}
        <button
          type="submit"
          className="btn-style-2 w-100"
          disabled={submittingReview}
        >
          {submittingReview ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </div>
  </div>
)}

{miniCart && (
  <div className="mini-cart-overlay">
    <div className="mini-cart">

      {/* Header */}
      <div className="mini-cart-header">
        <div className="success">
          ✓ Added to Bag
        </div>
        <button
          className="close"
          onClick={() => setMiniCart(null)}
        >
          ✕
        </button>
      </div>

      {/* Product */}
      <div className="mini-cart-body">
        <img
          src={miniCart.product.image_urls[0]}
          alt={miniCart.product.product_name}
        />

        <div className="details">
          <div className="name">
            {miniCart.product.product_name}
          </div>
          <div className="meta">
            Size {miniCart.size}
          </div>
          <div className="price">
            ₹{miniCart.product.selling_price}
          </div>
          <div className="tax">
            Inclusive of all taxes
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        className="view-bag"
        onClick={() => router.push("/cart")}
      >
        View Bag
      </button>

    </div>
  </div>
)}

{miniWishlist && (
  <div className="mini-cart-overlay">
    <div className="mini-cart">

      {/* Header */}
      <div className="mini-cart-header">
      <div className="success">
  {wishlistMessage === "exists"
    ? "♥ Product already in Wishlist"
    : "♥ Added to Wishlist"}
</div>
        <button
          className="close"
          onClick={() => setMiniWishlist(null)}
        >
          ✕
        </button>
      </div>

      {/* Product */}
      <div className="mini-cart-body">
        <img
          src={miniWishlist.product.image_urls[0]}
          alt={miniWishlist.product.product_name}
        />

        <div className="details">
          <div className="name">
            {miniWishlist.product.product_name}
          </div>
          <div className="price">
            ₹{miniWishlist.product.selling_price}
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        className="view-bag"
        onClick={() => router.push("/wishlist")}
      >
        View Wishlist
      </button>

    </div>
  </div>
)}

{showAllReviews && (
  <div className="reviews-overlay">
    <div className="reviews-sidebar">

      {/* Header */}
      <div className="reviews-header">
        <h4>
          Customer Reviews ({productReviews.length})
        </h4>
        <button
          className="close"
          onClick={() => setShowAllReviews(false)}
        >
          ✕
        </button>
      </div>

      {/* Reviews list */}
      <div className="reviews-body">
        {productReviews.map((review) => (
          <div key={review.review_id} className="review-item mb_20">

            <div className="review-header">
              <strong>{review.user_name}</strong>
              {review.created_at && (
                <span className="text-caption-2 text-secondary">
                  {" "}•{" "}
                 {formatReviewDate(review.created_at)}
                </span>
              )}
            </div>

            <p className="text-secondary mt_6">
              {review.comment}
            </p>

            {review.image && (
              <img
                src={review.image}
                alt={review.user_name}
                style={{
                  marginTop: "10px",
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "6px",
                }}
              />
            )}
          </div>
        ))}
      </div>

    </div>
  </div>
)}

 </>
  );
};

export default ProductDetailPage;
