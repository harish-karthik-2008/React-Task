import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Cart({ cartItems }) {
  const navigate = useNavigate();
  const [Options, setOptions] = useState(false);
  const [payment, setPayment] = useState("");
  const BuyNow = () => {
    setOptions(true);
  };
  const Confirm = () => {
    if (payment) {
      navigate("/success");
    } else {
      alert("Please select a payment method");
    }
  };
  return (
    <div>
      <h1> Cart Page</h1>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                {item.name} — ${item.price}
              </li>
            ))}
          </ul>
          <h2>Total: ${cartItems.reduce((total, item) => total + item.price, 0)}</h2>
          {!Options && (
            <button onClick={BuyNow}>Buy Now</button>
          )}
          {Options && (
            <div style={{ marginTop: "20px" }}>
              <h3>Select Payment Method:</h3>
              <label>
                <input type="radio" name="payment" value="cod"
                  onChange={(e) => setPayment(e.target.value)}
                />
                Cash on Delivery
              </label>
              <br />
              <label>
                <input
                  type="radio" name="payment" value="gpay"
                  onChange={(e) => setPayment(e.target.value)}
                />
                Google Pay
              </label>
              <br />
              <button onClick={Confirm}>Confirm</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
export default Cart;


