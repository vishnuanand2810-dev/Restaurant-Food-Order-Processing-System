
import { createContext, useState } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
 const [orders, setOrders] = useState([
  { id: 1, product: "Sample Order", quantity: 5 }
 ]);

 const addOrder = (product, quantity) => {
  setOrders([
   ...orders,
   { id: Date.now(), product, quantity }
  ]);
 };

 const updateQuantity = (id, change) => {
  setOrders(
   orders.map(o =>
    o.id === id ? { ...o, quantity: o.quantity + change } : o
   )
  );
 };

 return (
  <OrderContext.Provider value={{ orders, addOrder, updateQuantity }}>
   {children}
  </OrderContext.Provider>
 );
};
