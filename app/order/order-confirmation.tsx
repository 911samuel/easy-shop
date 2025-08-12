import { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { OrderData } from "@/types";

export default function OrderConfirmation() {
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrderData = () => {
      const lastOrder = localStorage.getItem("lastOrder");
      if (lastOrder) {
        setOrderData(JSON.parse(lastOrder));
      }
      setLoading(false);
    };

    loadOrderData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse text-center">
          <div className="h-8 bg-gray-300 rounded w-1/2 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/3 mx-auto mb-8"></div>
          <div className="h-32 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            No Order Found
          </h1>
          <p className="text-gray-600 mb-8">
            We couldn&apos;t find any recent order information.
          </p>
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Order Confirmation - ShopEasy</title>
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-lg text-gray-600">
            Thank you for your purchase. Your order has been successfully
            placed.
          </p>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Order Information
              </h2>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Order Number:</span>{" "}
                  {orderData.orderNumber}
                </p>
                <p>
                  <span className="font-medium">Customer:</span>{" "}
                  {orderData.customerName}
                </p>
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {orderData.customerEmail}
                </p>
                <p>
                  <span className="font-medium">Date:</span>{" "}
                  {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Delivery Information
              </h2>
              <div className="space-y-1 text-sm text-gray-600">
                <p>Standard Delivery: 3-5 business days</p>
                <p>You&apos;ll receive a tracking email shortly</p>
                <p>Free shipping on orders over $50</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Order Items
            </h2>
            <div className="space-y-3">
              {orderData.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">
                      {item.category}
                    </p>
                    <p className="text-sm text-gray-600">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-500">${item.price} each</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Total */}
            <div className="border-t mt-4 pt-4">
              <div className="flex justify-between text-lg font-semibold text-gray-900">
                <span>Total Paid</span>
                <span>${orderData.total.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                (Includes taxes and fees)
              </p>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">
            What&apos;s Next?
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-start">
              <span className="inline-block w-5 h-5 bg-blue-600 text-white rounded-full text-xs items-center justify-center mr-3 mt-0.5">
                1
              </span>
              <p>
                You&apos;ll receive an order confirmation email within the next few
                minutes
              </p>
            </div>
            <div className="flex items-start">
              <span className="inline-block w-5 h-5 bg-blue-600 text-white rounded-full text-xs items-center justify-center mr-3 mt-0.5">
                2
              </span>
              <p>
                Your order will be processed and shipped within 1-2 business
                days
              </p>
            </div>
            <div className="flex items-start">
              <span className="inline-block w-5 h-5 bg-blue-600 text-white rounded-full text-xs items-center justify-center mr-3 mt-0.5">
                3
              </span>
              <p>You&apos;ll receive tracking information once your order ships</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors text-center"
          >
            Continue Shopping
          </Link>
          <button
            onClick={() => window.print()}
            className="bg-gray-200 text-gray-800 px-6 py-3 rounded-md hover:bg-gray-300 transition-colors"
          >
            Print Receipt
          </button>
        </div>

        {/* Customer Support */}
        <div className="text-center mt-8 pt-8 border-t">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Need Help?</h3>
          <p className="text-gray-600 mb-4">
            If you have any questions about your order, please don&apos;t hesitate to
            contact us.
          </p>
          <div className="text-sm text-gray-600">
            <p>Email: support@shopeasy.com</p>
            <p>Phone: 1-800-SHOP-EASY</p>
            <p>Hours: Monday - Friday, 9 AM - 6 PM EST</p>
          </div>
        </div>
      </div>
    </>
  );
}
