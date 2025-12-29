import { useOrders } from '../../context/OrderContext';
import OrderItem from './OrderItem';

export default function OrderList({ role }) {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return <p>No orders yet 🚫</p>;
  }

  return (
    <div>
      {orders.map(order => (
        <OrderItem key={order.id} order={order} role={role} />
      ))}
    </div>
  );
}
