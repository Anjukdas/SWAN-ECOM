import { useRouter } from "next/router";
import productsData from "../../data/products.json";

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;

  // Find the product by id
  const product = productsData.find(p => p.id === id);

  if (!product) {
    return <div className="text-center mt-10">Product not found!</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-xl text-gray-700 mb-4">${product.price}</p>
      <p className="text-gray-600 mb-6">{product.description}</p>
      <p className="text-sm text-gray-500 mb-6">Category: {product.category}</p>

      {/* Product Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {product.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`${product.name} ${idx + 1}`}
            className="w-full h-64 object-cover rounded"
          />
        ))}
      </div>

      {/* Add to Cart */}
      <button className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
        Add to Cart
      </button>
    </div>
  );
}
