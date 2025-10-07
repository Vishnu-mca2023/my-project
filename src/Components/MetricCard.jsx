// src/components/MetricCard.jsx
import React from "react";

const MetricCard = ({ title, value, icon: Icon, bgColor, profileImg, name }) => {
  return (
    <div className={`p-4 rounded-xl shadow-sm ${bgColor} hover:shadow-md transition`}>
      <div className="flex items-center justify-between mb-3">
        <Icon className="w-8 h-8 text-gray-700" />
        <img
          src={profileImg}
          alt={name}
          className="w-10 h-10 rounded-full object-cover border border-white shadow"
        />
      </div>
      <h3 className="text-base font-medium text-gray-700">{title}</h3>
      <p className="text-xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">By {name}</p>
    </div>
  );
};

export default MetricCard;
