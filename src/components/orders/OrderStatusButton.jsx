import { useContext } from "react";
import { OrderContext } from "../../context/OrderContext";

const OrderStatusButton = ({ id, status }) => {
  const { updateStatus } = useContext(OrderContext);

  if (status === "Served") return null;

  return (
    <button onClick={() => updateStatus(id)}>
      Move to Next Status
    </button>
  );
};

export default OrderStatusButton;
