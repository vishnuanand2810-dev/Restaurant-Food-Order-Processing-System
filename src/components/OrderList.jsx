import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { Link } from "react-router-dom";

const OrderList = () => {
 const { orders } = useContext(OrderContext);

 return (
  <div>
   <h1>Order List</h1>

   <ul>
    {orders.map(order => (
     <li key={order.id}>
      <Link to={`/orders/${order.id}`}>
       {order.product}
      </Link>
     </li>
    ))}

    <li>
     <Link to="/orders/99999">Non-existent Order</Link>
    </li>
   </ul>
  </div>
 );
};

export default OrderList;
