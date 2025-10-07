// src/Components/ProductDetail.jsx
import React, { useState } from "react";
import {
  ChevronLeft,
  MoreHorizontal,
  Plus,
  Save,
} from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation

const boughtWithData = [
  { id: 1, name: "Apple Air Pods", price: "$500", image: "https://placehold.co/100x100/A650E6/FFFFFF?text=AirPods" },
  { id: 2, name: "Apple Monitor", price: "$500", image: "https://placehold.co/100x100/509DE6/FFFFFF?text=Monitor" },
  { id: 3, name: "Apple iPad 2022", price: "$500", image: "https://placehold.co/100x100/E65050/FFFFFF?text=iPad" },
  { id: 4, name: "Amazon Smart Speaker", price: "$500", image: "https://placehold.co/100x100/78E650/FFFFFF?text=Speaker" },
  { id: 5, name: "Apple Watch Sport 5", price: "$500", image: "https://placehold.co/100x100/E650C7/FFFFFF?text=Watch" },
  { id: 6, name: "Apple iPad 2022", price: "$500", image: "https://placehold.co/100x100/E69450/FFFFFF?text=iPad" },
];

const relatedProductsData = [
  { id: 7, name: "Apple iPad 2022", price: "$500", image: "https://placehold.co/100x100/E65050/FFFFFF?text=iPad" },
  { id: 8, name: "Apple iPad 2022", price: "$500", image: "https://placehold.co/100x100/50E6C2/FFFFFF?text=iPad" },
  { id: 9, name: "Apple iPad 2022", price: "$500", image: "https://placehold.co/100x100/A650E6/FFFFFF?text=iPad" },
  { id: 10, name: "Samsung Galaxy Tab New", price: "$500", image: "https://placehold.co/100x100/FFD700/FFFFFF?text=Tab" },
  { id: 11, name: "Apple Mac Book Pro", price: "$500", image: "https://placehold.co/100x100/00BFFF/FFFFFF?text=MacBook" },
  { id: 12, name: "Amazon Smart Speaker", price: "$500", image: "https://placehold.co/100x100/FF69B4/FFFFFF?text=Speaker" },
];

const tabs = ["Main", "Media", "Features", "Related Products", "Questions", "Reviews", "Statistics"];

// --- Components ---
const ProductItem = ({ product }) => (
  <div className="flex items-center justify-between p-3 border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <div className="flex items-center space-x-3">
      <img
        src={product.image}
        alt={product.name}
        className="w-10 h-10 object-contain p-1 rounded-md border border-gray-200 bg-white"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/100x100/94A3B8/FFFFFF?text=?";
        }}
      />
      <span className="text-sm font-medium text-gray-700 truncate">
        {product.name}
      </span>
    </div>
    <span className="text-sm text-gray-500">{product.price}</span>
  </div>
);

const ProductListColumn = ({ title, data }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full">
    <div className="flex justify-between items-center p-4 border-b border-gray-100">
      <h3 className="text-base font-semibold text-gray-800">{title}</h3>
      <button className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors">
        <MoreHorizontal className="w-5 h-5" />
      </button>
    </div>

    <div className="flex-grow overflow-y-auto">
      {data.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>

    <div className="p-4 border-t border-gray-100">
      <button className="w-full flex items-center justify-center space-x-2 text-blue-600 bg-blue-50 border border-blue-200 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
        <Plus className="w-4 h-4" />
        <span>Add Product</span>
      </button>
    </div>
  </div>
);

export default function ProductDetail() {
  const [activeTab, setActiveTab] = useState("Related Products");
  const navigate = useNavigate(); // ✅ Initialize navigate hook

  const PageHeader = () => (
    <div className="flex justify-between items-center py-4 px-8 border-b border-gray-200 bg-white">
      <div className="flex items-center space-x-4">
        <ChevronLeft className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700 transition-colors" />
        <h1 className="text-xl font-bold text-gray-800">Apple iPad Pro 2018 12.8</h1>
      </div>
      {/* ✅ Navigate on click */}
      <button
        onClick={() => navigate("/restaurant-card")}
        className="flex items-center px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg shadow-md hover:bg-purple-700 transition-colors"
      >
        <Save className="w-4 h-4 mr-2" />
        Save Product
      </button>
    </div>
  );

  const TabNavigation = () => (
    <div className="border-b border-gray-200 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-8 flex space-x-8 text-sm font-medium overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 whitespace-nowrap transition-colors ${
              activeTab === tab
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <PageHeader />
      <TabNavigation />

      {activeTab === "Related Products" && (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[75vh]">
            <ProductListColumn title="Bought with this item" data={boughtWithData} />
            <ProductListColumn title="Related Products" data={relatedProductsData} />
          </div>
        </div>
      )}

      {activeTab !== "Related Products" && (
        <div className="max-w-7xl mx-auto p-8 text-center text-gray-500">
          Content for the **{activeTab}** tab goes here.
        </div>
      )}
    </div>
  );
}
