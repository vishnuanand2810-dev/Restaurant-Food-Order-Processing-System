import OrderStatusButton from './OrderStatusButton';

export default function OrderItem({ order, role }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      marginBottom: '10px'
    }}>
      <h4>{order.item} × {order.quantity}</h4>
      <p><strong>Customer:</strong> {order.customer}</p>
      <p><strong>Order ID:</strong> {order.id}</p>
      <p><strong>Time:</strong> {order.time}</p>
      <p>
        <strong>Status:</strong>{' '}
        <span style={{ color: 'blue' }}>{order.status}</span>
      </p>

      {role === 'kitchen' && <OrderStatusButton id={order.id} />}
    </div>
  );
}
