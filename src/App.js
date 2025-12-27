import React from "react";
import { Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import OrderList from "./components/OrderList";
import AddOrder from "./components/AddOrder";
import OrderDetails from "./components/OrderDetails";
import OrderStatus from "./components/OrderStatus";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<OrderList />} />
        <Route path="/add" element={<AddOrder />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
        <Route path="/status/:id" element={<OrderStatus />} />
      </Routes>
    </div>
  );
}

export default App;
