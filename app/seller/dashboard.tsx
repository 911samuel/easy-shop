// pages/seller/dashboard.tsx
import Head from "next/head";
import SellerProductForm from "../../components/SellerProductForm";
import ProductPreview from "../../components/ProductPreview";
import { useProductStore } from "../../store/productStore";
import { useState } from "react";
import { Category } from "@/types";

export default function SellerDashboard() {
  const { products, addProduct } = useProductStore();
  const [previewData, setPreviewData] = useState({
    name: "",
    category: "shoes",
    price: "",
    imageUrl: "",
    description: "",
  });

  return (
    <>
      <Head>
        <title>Seller Dashboard</title>
      </Head>
      <div className="max-w-4xl mx-auto py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SellerProductForm
          onAdd={(p) => {
            addProduct(p);
            setPreviewData({
              name: p.name,
              category: p.category,
              price: p.price.toString(),
              imageUrl: p.image,
              description: p.description,
            });
          }}
        />
        <ProductPreview
          {...{ ...previewData, category: previewData.category as Category }}
        />

        <div className="col-span-2 bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold mb-2">Products Added</h3>
          <p>{products.length} products in store</p>
        </div>
      </div>
    </>
  );
}
