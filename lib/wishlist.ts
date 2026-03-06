export const addToWishlist = (product: any) => {
  if (typeof window === "undefined") return;

  const existingWishlist = localStorage.getItem("wishlist");
  let wishlist = existingWishlist ? JSON.parse(existingWishlist) : [];

  const exists = wishlist.find((item: any) => item.id === product.id);

  if (!exists) {
    wishlist.push(product);
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
};
export const getWishlist = () => {
  if (typeof window === "undefined") return [];

  const wishlist = localStorage.getItem("wishlist");
  return wishlist ? JSON.parse(wishlist) : [];
};

export const removeFromWishlist = (productId: string) => {

  const existingWishlist = localStorage.getItem("wishlist")
  let wishlist = existingWishlist ? JSON.parse(existingWishlist) : []

  wishlist = wishlist.filter((i: any) => i.id !== productId)

  localStorage.setItem("wishlist", JSON.stringify(wishlist))
}