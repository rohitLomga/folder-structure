import "../../css/components/ProductCard/style.css";
// import Button from "../Button/Button";
import { Link } from "react-router-dom";
import Button from "../Button";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <Link to={`/product/${product.id}`}>
        <Button label="View Details" />
      </Link>
    </div>
  );
};

export default ProductCard;
