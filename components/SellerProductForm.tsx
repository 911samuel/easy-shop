// components/SellerProductForm.tsx
import { Category, Product } from "@/types";
import { ChangeEvent, FormEvent, useState } from "react";

interface Props {
  onAdd: (product: Product) => void;
}

export default function SellerProductForm({ onAdd }: Props) {
  const [formData, setFormData] = useState({
    name: "",
    category: "shoes" as Category,
    price: "",
    imageUrl: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Validation
    if (parseFloat(formData.price) <= 0) {
      setMessage("Price must be greater than zero.");
      setSubmitting(false);
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      image: formData.imageUrl,
      description: formData.description,
    };

    onAdd(newProduct);

    setMessage("Product added successfully!");
    setFormData({
      name: "",
      category: "shoes",
      price: "",
      imageUrl: "",
      description: "",
    });

    setTimeout(() => setMessage(""), 3000);
    setSubmitting(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Add New Product
      </h2>

      {message && (
        <div
          className={`p-4 rounded-md mb-6 ${
            message.includes("successfully")
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          name="name"
          value={formData.name}
          required
          onChange={handleInputChange}
          placeholder="Product name"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="shoes">Shoes</option>
          <option value="clothes">Clothes</option>
          <option value="electronics">Electronics</option>
        </select>
        <input
          type="number"
          name="price"
          value={formData.price}
          min="0"
          step="0.01"
          required
          onChange={handleInputChange}
          placeholder="0.00"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
        <input
          type="url"
          name="imageUrl"
          value={formData.imageUrl}
          required
          onChange={handleInputChange}
          placeholder="https://example.com/image.jpg"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
        <textarea
          name="description"
          value={formData.description}
          rows={4}
          required
          onChange={handleInputChange}
          placeholder="Product description..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
        <button
          type="submit"
          disabled={submitting}
          className={`w-full py-3 px-4 rounded-md text-white font-medium ${
            submitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {submitting ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
