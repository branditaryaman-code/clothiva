const CART_KEY = "cart";

/* ADD PRODUCT */
export const addToCart = (product: any) => {
  if (typeof window === "undefined") return;

  const existingCart = localStorage.getItem(CART_KEY);
  let cart = existingCart ? JSON.parse(existingCart) : [];

  const alreadyInCart = cart.find((item: any) => item.id === product.id);

  if (alreadyInCart) {
    alreadyInCart.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

/* GET CART */
export const getCart = () => {
  if (typeof window === "undefined") return [];

  const existingCart = localStorage.getItem(CART_KEY);
  return existingCart ? JSON.parse(existingCart) : [];
};

/* REMOVE PRODUCT */
export const removeFromCart = (id: string) => {
  if (typeof window === "undefined") return;

  const cart = getCart().filter((item: any) => item.id !== id);

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

/* UPDATE QUANTITY */
export const updateQuantity = (id: string, quantity: number) => {
  if (typeof window === "undefined") return;

  const cart = getCart();

  const item = cart.find((i: any) => i.id === id);

  if (!item) return;

  item.quantity = Math.max(1, quantity);

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};