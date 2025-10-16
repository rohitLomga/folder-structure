// import "./Button.css";
import "../../css/components/Button/style.css";

const Button = ({ label, onClick }) => {
  return (
    <button className="primary-btn" onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
