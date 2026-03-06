import { createContext, useMemo, useState } from "react";

export const CartContext = createContext(null);
const safeParse = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const raw = localStorage.getItem("cartItems");
    const parsed = safeParse(raw, []);
    return parsed.map((item) => ({
      ...item,
      cartKey: item.cartKey || `${item.product}-${item.selectedSize || ""}-${item.selectedColor || ""}`
    }));
  });
  const [shippingAddress, setShippingAddress] = useState(() => {
    const raw = localStorage.getItem("shippingAddress");
    return safeParse(raw, {
      fullName: "",
      address: "",
      city: "",
      postalCode: "",
      country: "",
      phone: ""
    });
  });

  const persistCart = (items) => {
    setCartItems(items);
    localStorage.setItem("cartItems", JSON.stringify(items));
  };

  const addToCart = (product, quantity = 1) => {
    const selectedSize = quantity.selectedSize || "";
    const selectedColor = quantity.selectedColor || "";
    const qty = typeof quantity === "number" ? quantity : quantity.quantity || 1;
    const cartKey = `${product._id}-${selectedSize}-${selectedColor}`;

    const existing = cartItems.find((item) => item.cartKey === cartKey);
    if (existing) {
      const updated = cartItems.map((item) =>
        item.cartKey === cartKey
          ? {
              ...item,
              quantity: Math.min(item.quantity + qty, product.countInStock || product.stock || 0)
            }
          : item
      );
      persistCart(updated);
      return;
    }

    persistCart([
      ...cartItems,
      {
        product: product._id,
        name: product.name,
        price: product.discountPrice || product.price,
        image: product.images?.[0] || product.image,
        countInStock: product.countInStock || product.stock || 0,
        quantity: qty,
        selectedSize,
        selectedColor,
        cartKey
      }
    ]);
  };

  const updateQty = (cartKey, quantity) => {
    const updated = cartItems.map((item) =>
      item.cartKey === cartKey ? { ...item, quantity: Number(quantity) } : item
    );
    persistCart(updated);
  };

  const removeFromCart = (cartKey) => {
    const updated = cartItems.filter((item) => item.cartKey !== cartKey);
    persistCart(updated);
  };

  const clearCart = () => persistCart([]);

  const saveShippingAddress = (value) => {
    setShippingAddress(value);
    localStorage.setItem("shippingAddress", JSON.stringify(value));
  };

  const totals = useMemo(() => {
    const itemsPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingPrice = itemsPrice > 100 ? 0 : 5;
    const taxPrice = Number((itemsPrice * 0.1).toFixed(2));
    const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));
    return { itemsPrice, shippingPrice, taxPrice, totalPrice };
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        shippingAddress,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        saveShippingAddress,
        totals
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
