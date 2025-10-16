// import products from "../data/products";
// import ProductCard from "../components/ProductCard";
import ProductCard from "../../components/ProductCard";
import "../../css/pages/Home/style.css";

const Home = () => {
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

  return (
    <div className="page">
      <h2>Featured Products</h2>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
