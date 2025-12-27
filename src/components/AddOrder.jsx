import { useState, useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { useNavigate } from "react-router-dom";

const AddOrder = () => {
 const [product, setProduct] = useState("");
 const [quantity, setQuantity] = useState("");
 const { addOrder } = useContext(OrderContext);
 const navigate = useNavigate();

 const handleSubmit = e => {
  e.preventDefault();
  addOrder(product, Number(quantity));
  navigate("/");
 };

 return (
  <div>
   <h1>Add Order</h1>

   <form onSubmit={handleSubmit}>
    <input
     placeholder="product name"
     value={product}
     onChange={e => setProduct(e.target.value)}
    />
    <input
     placeholder="quantity"
     type="number"
     value={quantity}
     onChange={e => setQuantity(e.target.value)}
    />
    <button type="submit">Submit</button>
   </form>
  </div>
 );
};

export default AddOrder;
