import React from "react";
function Product(props) {
  const Add = () => {
    props.addToCart({ name: props.name, price: props.price });
  }
  return (
    <div className="product">
      <img src={props.image} alt={props.name} className="image" />
      <h2>{props.name}</h2>
      <h3>Price: ${props.price}</h3>
      <button onClick={Add}>Add to Cart</button>
    </div>
  );
}
export default Product;

