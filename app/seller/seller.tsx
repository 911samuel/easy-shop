import { ChangeEvent, FormEvent, useState } from "react";
import Head from "next/head";
import { dynamicProducts } from "../../data/products";
import Image from "next/image";

export default function SellerDashboard() {
  const [formData, setFormData] = useState({
    name: "",
    category: "shoes",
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
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Create new product
      const newProduct = {
        id: Date.now(), // Simple ID generation for demo
        name: formData.name,
        category: formData.category as "shoes" | "clothes" | "electronics",
        price: parseFloat(formData.price),
        image: formData.imageUrl,
        description: formData.description,
      };

      // Add to dynamic products array
      dynamicProducts.push(newProduct);

      // Notify homepage to refresh products
      window.dispatchEvent(new Event("productAdded"));

      setMessage("Product added successfully!");
      setFormData({
        name: "",
        category: "shoes",
        price: "",
        imageUrl: "",
        description: "",
      });

      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Error adding product. Please try again.");
        setTimeout(() => setMessage(""), 3000);
        console.log(error)
    }

    setSubmitting(false);
  };

  return (
    <>
      <Head>
        <title>Seller Dashboard - ShopEasy</title>
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Seller Dashboard
          </h1>
          <p className="text-gray-600">Add new products to your store</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Product Form */}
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
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Product Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="shoes">Shoes</option>
                  <option value="clothes">Clothes</option>
                  <option value="electronics">Electronics</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="price"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Price ($)
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label
                  htmlFor="imageUrl"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Image URL
                </label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  required
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Use a direct link to an image (JPG, PNG, etc.)
                </p>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter product description..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-3 px-4 rounded-md text-white font-medium transition-colors ${
                  submitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {submitting ? "Adding Product..." : "Add Product"}
              </button>
            </form>
          </div>

          {/* Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Preview
              </h2>

              {formData.name || formData.imageUrl || formData.price ? (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  {formData.imageUrl && (
                    <div className="h-48 bg-gray-100 flex items-center justify-center">
                      <Image
                        src={formData.imageUrl || "/placeholder.jpg"}
                        alt={formData.name || "Product preview"}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                        }}
                      />

                      <div className="hidden items-center justify-center h-full text-gray-400">
                        <span>Image not found</span>
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {formData.name || "Product Name"}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2 capitalize">
                      {formData.category}
                    </p>
                    <p className="text-xl font-bold text-blue-600 mb-3">
                      ${formData.price || "0.00"}
                    </p>
                    {formData.description && (
                      <p className="text-sm text-gray-600 mb-3">
                        {formData.description}
                      </p>
                    )}
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md cursor-not-allowed opacity-50">
                      View Details
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <p>Fill out the form to see a preview of your product</p>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Tips for Success
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Use high-quality images (recommended: 300x300px or larger)
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Write clear, descriptive product names
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Include detailed descriptions highlighting key features
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">•</span>
                  Price competitively based on market research
                </li>
              </ul>
            </div>

            {/* Current Products Count */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Your Products
              </h3>
              <p className="text-2xl font-bold text-blue-600">
                {dynamicProducts.length}
              </p>
              <p className="text-sm text-gray-600">
                Products added this session
              </p>
              {dynamicProducts.length > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  Note: Products are stored in memory and will be lost on page
                  refresh
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
