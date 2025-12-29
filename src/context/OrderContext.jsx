import { createContext, useContext, useEffect, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("orders")) || []
  );

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const addOrder = (customer, item, qty) => {
    setOrders((prev) => [
      ...prev,
      {
        id: Date.now(),
        customer,
        item,
        qty,
        status: "Pending",
        time: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const updateStatus = (id) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              status:
                o.status === "Pending"
                  ? "Preparing"
                  : o.status === "Preparing"
                  ? "Ready"
                  : "Served",
            }
          : o
      )
    );
  };

  const clearOrders = () => setOrders([]);

  return (
    <OrderContext.Provider
      value={{ orders, addOrder, updateStatus, clearOrders }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}
