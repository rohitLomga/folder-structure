import { useParams } from "react-router-dom";
// import products from "../data/products";
// import Button from "../components/Button";
import "../../css/pages/Home/style.css";
import Button from "../../components/Button";

const ProductDetails = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2999,
      image: "https://via.placeholder.com/200",
      description: "High-quality wireless headphones with noise cancellation.",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 4999,
      image: "https://via.placeholder.com/200",
      description: "Water-resistant smartwatch with health tracking.",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 1999,
      image: "https://via.placeholder.com/200",
      description: "Portable Bluetooth speaker with long battery life.",
    },
  ];

  // export default products;

  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found!</h2>;

  return (
    <div className="page">
      <img src={product.image} alt={product.name} style={{ width: "250px" }} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>Price: ₹{product.price}</h3>
      <Button label="Add to Cart" />
    </div>
  );
};

export default ProductDetails;
