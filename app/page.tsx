"use client"
import { useState, useEffect, useRef } from "react"
import Head from "next/head"
import Link from "next/link"
import ProductCard from "../components/ProductCard"
import { mockProducts, dynamicProducts } from "../data/products"
import type { Product } from "@/types"
import Layout from "../components/Layout"

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({})

  const heroRef = useRef<HTMLElement | null>(null)
  const statsRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const allProducts = [...mockProducts, ...dynamicProducts]
    setProducts(allProducts)
  }, [])

  useEffect(() => {
    const handleProductAdded = () => {
      const allProducts = [...mockProducts, ...dynamicProducts]
      setProducts(allProducts)
    }

    window.addEventListener("productAdded", handleProductAdded)
    return () => window.removeEventListener("productAdded", handleProductAdded)
  }, [])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: true,
          }))
        }
      })
    }, observerOptions)

    const sections = document.querySelectorAll<HTMLElement>("[data-animate]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [products, selectedCategory]) // Add selectedCategory dependency

  // Get all unique categories from products
  const allCategories = Array.from(new Set(products.map(p => p.category.toLowerCase())))

  // Add 'all' as the first category
  const categories = ['all', ...allCategories]

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(product =>
        product.category.toLowerCase() === selectedCategory.toLowerCase()
      )

  // Dynamically create groupedProducts based on available categories
  const groupedProducts = allCategories.reduce((acc, category) => {
    acc[category] = products.filter(p =>
      p.category.toLowerCase() === category.toLowerCase()
    )
    return acc
  }, {} as Record<string, Product[]>)

  // Default icons for known categories with fallback to a generic icon
  const categoryIcons: Record<string, string> = {
    shoes: "👟",
    clothes: "👔",
    electronics: "📱",
    books: "📚",
    home: "🏠",
    sports: "⚽",
    beauty: "💄",
    toys: "🧸",
  }

  // Ensure all categories have an icon, using default or a generic one
  allCategories.forEach(category => {
    if (!(category in categoryIcons)) {
      categoryIcons[category] = "🛍️" // Generic shopping bag icon as fallback
    }
  })

  const stats = [
    { number: "50K+", label: "Happy Customers", icon: "😊" },
    { number: "1000+", label: "Premium Products", icon: "🛍️" },
    { number: "24/7", label: "Customer Support", icon: "🎧" },
    { number: "99.9%", label: "Satisfaction Rate", icon: "⭐" },
  ]

  // Remove console logs in production
  if (process.env.NODE_ENV === 'development') {
    console.log('Selected Category:', selectedCategory);
    console.log('Filtered Products Count:', filteredProducts.length);
    console.log('Available Categories:', categories);
  }

  return (
    <Layout>
      <Head>
        <title>ShopEasy - Premium Shopping Experience</title>
        <meta
          name="description"
          content="Discover premium shoes, clothes, electronics, books, home goods, sports equipment, beauty products, and toys at ShopEasy. Quality items with unbeatable prices and exceptional service."
        />
      </Head>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div
            className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="fade-in-up">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-semibold border border-white/20 mb-6">
                ✨ Premium Shopping Experience
              </span>
            </div>
            <h1 className="heading-xl mb-8 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Welcome to ShopEasy
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-light leading-relaxed max-w-3xl mx-auto">
              Discover premium products that elevate your lifestyle. From fashion to electronics, we curate the finest
              selection just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="#products"
                className="group relative overflow-hidden bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-white/20"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Explore Collection</span>
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              </Link>
              <Link
                href="/seller"
                className="px-8 py-4 rounded-2xl font-bold text-lg border-2 border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:border-white/50"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-sm">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        ref={statsRef}
        data-animate
        id="stats"
        className={`py-24 bg-white transition-all duration-1000 ${isVisible.stats ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-md text-slate-900 mb-4">Trusted by Thousands</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Join our growing community of satisfied customers who choose quality and excellence.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center p-8 rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 hover-lift transition-all duration-1000`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="text-4xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</div>
                <div className="text-slate-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="products" className="bg-gradient-to-br from-slate-50 via-white to-indigo-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          {/* Section Header */}
          <div
            data-animate
            id="products-header"
            className={`text-center mb-20 transition-all duration-1000 ${isVisible["products-header"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
          >
            <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold mb-6">
              🛍️ Premium Collections
            </span>
            <h2 className="heading-lg text-slate-900 mb-6">Curated Just for You</h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Handpicked products across our most popular categories, designed to meet your every need with
              uncompromising style and quality.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center mb-16">
            <div className="inline-flex bg-white/80 backdrop-blur-sm rounded-3xl p-3 shadow-xl border border-white/60 flex-wrap gap-2 max-w-4xl">
              {categories.map((category, index) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 text-sm font-bold rounded-2xl transition-all duration-300 ${selectedCategory === category
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105"
                    : "text-slate-700 hover:text-indigo-700 hover:bg-indigo-50"
                    }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {categoryIcons[category] && <span className="mr-2 text-lg">{categoryIcons[category]}</span>}
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="space-y-24">
            {selectedCategory === "all" ? (
              // Show all categories with headers
              Object.entries(groupedProducts).map(
                ([category, categoryProducts], categoryIndex) =>
                  categoryProducts.length > 0 && (
                    <div
                      key={category}
                      data-animate
                      id={`category-${category}`}
                      className={`transition-all duration-1000 ${isVisible[`category-${category}`] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                        }`}
                      style={{ transitionDelay: `${categoryIndex * 200}ms` }}
                    >
                      <div className="flex items-center mb-12">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <span className="text-2xl">{categoryIcons[category]}</span>
                          </div>
                          <div>
                            <h3 className="text-3xl font-bold text-slate-900 capitalize">{category}</h3>
                            <p className="text-slate-600">Premium {category} collection ({categoryProducts.length} items)</p>
                          </div>
                        </div>
                        <div className="flex-1 h-px bg-gradient-to-r from-slate-300 via-slate-200 to-transparent ml-8"></div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categoryProducts.map((product, productIndex) => (
                          <div
                            key={product.id}
                            className="fade-in-up"
                            style={{
                              animationDelay: `${productIndex * 100}ms`,
                              animationFillMode: "forwards",
                            }}
                          >
                            <ProductCard product={product} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ),
              )
            ) : (
              // Show filtered category
              <div
                className="opacity-100 translate-y-0 transition-all duration-500"
                key={selectedCategory} // Add key to force re-render on category change
              >
                <div className="flex items-center mb-12">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl">{categoryIcons[selectedCategory]}</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-slate-900 capitalize">{selectedCategory}</h3>
                      <p className="text-slate-600">Premium {selectedCategory} collection ({filteredProducts.length} items)</p>
                    </div>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-slate-300 via-slate-200 to-transparent ml-8"></div>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product, index) => (
                      <div
                        key={product.id}
                        className="fade-in-up"
                        style={{
                          animationDelay: `${index * 100}ms`,
                          animationFillMode: "forwards",
                        }}
                      >
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-24">
                    <div className="text-8xl mb-6">🔍</div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">No products found</h3>
                    <p className="text-xl text-slate-600 mb-8">We couldn't find any products in the {selectedCategory} category yet.</p>
                    <button
                      onClick={() => setSelectedCategory("all")}
                      className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                      View All Products
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold mb-6">
              ✨ Why Choose ShopEasy
            </span>
            <h2 className="heading-lg text-slate-900 mb-6">Premium Shopping Experience</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We're committed to providing you with the best shopping experience through quality products and
              exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚚",
                title: "Free Fast Shipping",
                description: "Free shipping on orders over $50. Get your products delivered within 2-3 business days.",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: "🔒",
                title: "Secure Payments",
                description: "Your payment information is protected with bank-level security and encryption.",
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: "↩️",
                title: "Easy Returns",
                description: "Not satisfied? Return any item within 30 days for a full refund, no questions asked.",
                color: "from-purple-500 to-pink-500",
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 hover-lift"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                >
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-bold text-white border border-white/20 mb-6">
              🎉 Ready to Start Shopping?
            </span>
          </div>
          <h2 className="heading-lg text-white mb-8">Join Thousands of Happy Customers</h2>
          <p className="text-xl text-blue-100 mb-12 leading-relaxed">
            Experience premium shopping with unbeatable prices, fast shipping, and exceptional customer service.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/cart"
              className="inline-flex items-center px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-white/20"
            >
              <span>View Your Cart</span>
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v4a2 2 0 01-2 2H9a2 2 0 01-2-2v-4m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                />
              </svg>
            </Link>
            <Link
              href="/seller"
              className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <span>Start Selling</span>
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}