// components/ProductPreview.tsx
import { Category } from "@/types";
import { useState } from "react";
import Image from "next/image";

interface Props {
  name: string;
  category: Category;
  price: string;
  imageUrl: string;
  description: string;
}

export default function ProductPreview({
    name,
    category,
    price,
    imageUrl,
    description,
}: Props) {
    const [imageError, setImageError] = useState(false);

    return (
        <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold mb-4">Preview</h2>

            {name || imageUrl || price ? (
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    {!imageError ? (
                        <Image
                            src={imageUrl || "/placeholder.jpg"}
                            alt={name || "Preview"}
                            width={600}
                            height={192}
                            className="h-48 w-full object-cover"
                            onError={() => setImageError(true)}
                            unoptimized
                        />
                    ) : (
                        <div className="h-48 flex items-center justify-center text-gray-400">
                            Image not found
                        </div>
                    )}

                    <div className="p-4">
                        <h3 className="text-lg font-semibold">{name || "Product Name"}</h3>
                        <p className="text-sm text-gray-500 capitalize">{category}</p>
                        <p className="text-xl font-bold text-blue-600">
                            ${price || "0.00"}
                        </p>
                        {description && (
                            <p className="text-sm text-gray-600">{description}</p>
                        )}
                    </div>
                </div>
            ) : (
                <div className="text-center py-12 text-gray-400">
                    Fill out the form to see a preview
                </div>
            )}
        </div>
    );
}
