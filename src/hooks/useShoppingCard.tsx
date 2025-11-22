import { useContext, createContext } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { CursosDocumentDataCursosItem, Simplify } from "prismicio-types";

interface ShoppingCart {
  handleGetItemQuantity: (code: string) => number;
  handleIncreaseItemQuantity: (code: string) => void;
  handleDecreaseItemQuantity: (code: string) => void;
  handleRemoveFromCart: (code: string) => void;
  handleClearCart: () => void;
  cartQuantity: number;
  cartItems: Item[];
  setCartItems: any;
  sumTotalCart: (items: any) => number;
}

interface Item {
  code: string;
  quantity: number;
  localId: number;
}

const ShoppingCartContext = createContext({} as ShoppingCart);

export function useShoppingCart() {
  return useContext(ShoppingCartContext);
}

export function ShoppingCartProvider({ children }: any) {
  const [cartItems, setCartItems] = useLocalStorage("shopping-cart", []);

  const cartQuantity: number = cartItems.reduce(
    (quantity: number, item: Item) => item.quantity + quantity,
    0
  );

  function handleGetItemQuantity(code: string) {
    return cartItems.find((item: Item) => item.code === code)?.quantity || 0;
  }

  function handleClearCart() {
    setCartItems([]);
  }

  function handleIncreaseItemQuantity(code: string) {
    setCartItems((currItems: Item[]) => {
      if (currItems.find((item) => item.code === code) == null) {
        return [...currItems, { code, quantity: 1 }];
      } else {
        return currItems.map((item) => {
          if (item.code === code) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      }
    });
  }

  function handleDecreaseItemQuantity(code: string) {
    setCartItems((currItems: Item[]) => {
      if (currItems.find((item) => item.code === code)?.quantity === 1) {
        return currItems.filter((item: Item) => item.code !== code);
      } else {
        return currItems.map((item: Item) => {
          if (item.code === code) {
            return { ...item, quantity: item.quantity - 1 };
          } else {
            return item;
          }
        });
      }
    });
  }

  function handleRemoveFromCart(code: string) {
    setCartItems((currItems: Item[]) => {
      return currItems.filter((item) => item.code !== code);
    });
  }

  function sumTotalCart(items: Simplify<CursosDocumentDataCursosItem>[]) {
    const priceInReal = items.map((course) => course.price || 0);

    return priceInReal.reduce((a, b) => a + b, 0);
  }

  return (
    <ShoppingCartContext.Provider
      value={{
        handleGetItemQuantity,
        handleIncreaseItemQuantity,
        handleDecreaseItemQuantity,
        handleRemoveFromCart,
        cartQuantity,
        cartItems,
        setCartItems,
        sumTotalCart,
        handleClearCart,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}
