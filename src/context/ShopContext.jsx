import { createContext, useContext, useState, useEffect } from "react";
import booksData from "../data/books.json";
import categoriesData from "../data/categories.json";
import authorsData from "../data/authors.json";

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "light";
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Coupon / Checkout state
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Toast notification state
  const [toasts, setToasts] = useState([]);

  // Theme application
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Cart persistence
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Wishlist persistence
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    showToast(
      `Switched to ${theme === "light" ? "Dark" : "Light"} Mode`,
      "info",
    );
  };

  // Toast helper
  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Cart actions
  const addToCart = (bookId, quantity = 1) => {
    const book = booksData.find((b) => b.id === Number(bookId));
    if (!book) return;

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === Number(bookId),
      );
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        const newQty = newCart[existingItemIndex].quantity + quantity;

        if (newQty > book.stock) {
          showToast(
            `Cannot add more. Only ${book.stock} items left in stock.`,
            "danger",
          );
          return prevCart;
        }

        newCart[existingItemIndex].quantity = newQty;
        showToast(`Updated "${book.title}" quantity in cart!`, "success");
        return newCart;
      } else {
        if (quantity > book.stock) {
          showToast(
            `Cannot add. Only ${book.stock} items left in stock.`,
            "danger",
          );
          return prevCart;
        }
        showToast(`Added "${book.title}" to cart!`, "success");
        return [...prevCart, { ...book, quantity }];
      }
    });
  };

  const removeFromCart = (bookId) => {
    const book = booksData.find((b) => b.id === Number(bookId));
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== Number(bookId)),
    );
    if (book) {
      showToast(`Removed "${book.title}" from cart`, "info");
    }
  };

  const updateCartQuantity = (bookId, quantity) => {
    const book = booksData.find((b) => b.id === Number(bookId));
    if (!book) return;

    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }

    if (quantity > book.stock) {
      showToast(`Only ${book.stock} items in stock.`, "danger");
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === Number(bookId)
          ? { ...item, quantity: Number(quantity) }
          : item,
      ),
    );
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode("");
    setDiscountPercent(0);
    showToast("Cleared cart", "info");
  };

  // Coupon helper
  const applyCoupon = (code) => {
    const validCoupons = {
      BOOKWORM10: 10,
      DEVPAGE20: 20,
      READMORE30: 30,
    };

    const cleanCode = code.toUpperCase().trim();
    if (validCoupons[cleanCode] !== undefined) {
      setCouponCode(cleanCode);
      setDiscountPercent(validCoupons[cleanCode]);
      showToast(
        `Coupon "${cleanCode}" applied! ${validCoupons[cleanCode]}% discount.`,
        "success",
      );
      return true;
    } else {
      showToast("Invalid coupon code.", "danger");
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode("");
    setDiscountPercent(0);
    showToast("Coupon removed", "info");
  };

  // Wishlist actions
  const addToWishlist = (bookId) => {
    const book = booksData.find((b) => b.id === Number(bookId));
    if (!book) return;

    setWishlist((prevWishlist) => {
      const alreadyInWishlist = prevWishlist.some(
        (item) => item.id === Number(bookId),
      );
      if (alreadyInWishlist) {
        showToast(`"${book.title}" is already in your wishlist!`, "info");
        return prevWishlist;
      }
      showToast(`Added "${book.title}" to wishlist!`, "success");
      return [...prevWishlist, book];
    });
  };

  const removeFromWishlist = (bookId) => {
    const book = booksData.find((b) => b.id === Number(bookId));
    setWishlist((prevWishlist) =>
      prevWishlist.filter((item) => item.id !== Number(bookId)),
    );
    if (book) {
      showToast(`Removed "${book.title}" from wishlist`, "info");
    }
  };

  const moveToCart = (bookId) => {
    const item = wishlist.find((b) => b.id === Number(bookId));
    if (!item) return;

    // Check stock
    if (item.stock < 1) {
      showToast(`"${item.title}" is currently out of stock.`, "danger");
      return;
    }

    addToCart(bookId, 1);
    removeFromWishlist(bookId);
  };

  // Calculations
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const cartDiscountAmount = cartSubtotal * (discountPercent / 100);
  const shippingFee = cartSubtotal > 50 || cart.length === 0 ? 0 : 5.99; // Free shipping above $50
  const taxRate = 0.08; // 8% sales tax
  const taxAmount = (cartSubtotal - cartDiscountAmount) * taxRate;
  const cartTotal = cartSubtotal - cartDiscountAmount + shippingFee + taxAmount;

  return (
    <ShopContext.Provider
      value={{
        books: booksData,
        categories: categoriesData,
        authors: authorsData,
        theme,
        toggleTheme,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        addToWishlist,
        removeFromWishlist,
        moveToCart,
        couponCode,
        discountPercent,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        cartDiscountAmount,
        shippingFee,
        taxAmount,
        cartTotal,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
