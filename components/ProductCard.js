import Link from "next/link";
import { useCart } from "./CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    addToCart(product);
    setClicked(true);
    setTimeout(() => setClicked(false), 200);
  };

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-300 flex flex-col max-w-xs mx-auto">
      <Link href={`/products/${product.id}`}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-40 sm:h-48 object-cover rounded cursor-pointer"
        />
      </Link>

      <div className="mt-3 flex-1 flex flex-col justify-between">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-gray-700 mt-1">${product.price}</p>

        <button
          onClick={handleClick}
          className={`mt-3 bg-blue-500 text-white px-3 py-2 rounded text-sm transform transition-transform duration-200
            ${clicked ? "scale-110" : "scale-100"} 
            hover:bg-blue-600`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
