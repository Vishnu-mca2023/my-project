// src/Components/Employees.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import {
  LayoutGrid,
  List,
  Building,
  Mail,
  Phone,
  ListTodo,
  User,
} from "lucide-react";

// Mock data
const mockEmployees = [
  { id: 1, name: "Linnia Richardson", title: "Account Manager", company: "Apple Inc", email: "linnia@apple.com", phone: "(840) 574-8039", projects: 10, image: "https://placehold.co/150x150/A650E6/FFFFFF?text=LR" },
  { id: 2, name: "Carolina Medina", title: "Account Manager", company: "BMW Motors", email: "carolina@bmw.com", phone: "(840) 574-8039", projects: 8, image: "https://placehold.co/150x150/509DE6/FFFFFF?text=CM" },
  { id: 3, name: "Tyler Estrada", title: "Account Manager", company: "FedEx", email: "tyler@fedex.com", phone: "(840) 574-8039", projects: 12, image: "https://placehold.co/150x150/E65050/FFFFFF?text=TE" },
  { id: 4, name: "Elnura Musk", title: "Account Manager", company: "Samsung", email: "elnura@samsung.com", phone: "(840) 574-8039", projects: 9, image: "https://placehold.co/150x150/78E650/FFFFFF?text=EM" },
  { id: 5, name: "Eezie Atkins", title: "Account Manager", company: "Salesforce", email: "eezie@salesforce.com", phone: "(840) 574-8039", projects: 10, image: "https://placehold.co/150x150/E650C7/FFFFFF?text=EA" },
  { id: 6, name: "Terry Warner", title: "Account Manager", company: "Oil Corp", email: "terry@oil.com", phone: "(840) 574-8039", projects: 11, image: "https://placehold.co/150x150/E69450/FFFFFF?text=TW" },
  { id: 7, name: "Etta Underwood", title: "Account Manager", company: "Timber Co.", email: "etta@timber.com", phone: "(840) 574-8039", projects: 7, image: "https://placehold.co/150x150/50E6C2/FFFFFF?text=EU" },
  { id: 8, name: "Theresa Mendez", title: "Account Manager", company: "Kik Ltd", email: "theresa@kik.com", phone: "(840) 574-8039", projects: 13, image: "https://placehold.co/150x150/A650E6/FFFFFF?text=TM" },
  { id: 9, name: "John Doe", title: "Account Manager", company: "Tesla", email: "john@tesla.com", phone: "(840) 574-8040", projects: 6, image: "https://placehold.co/150x150/FFD700/FFFFFF?text=JD" },
  { id: 10, name: "Jane Smith", title: "Account Manager", company: "Amazon", email: "jane@amazon.com", phone: "(840) 574-8041", projects: 14, image: "https://placehold.co/150x150/00BFFF/FFFFFF?text=JS" },
  { id: 11, name: "Alice Brown", title: "Account Manager", company: "Google", email: "alice@google.com", phone: "(840) 574-8042", projects: 9, image: "https://placehold.co/150x150/FF69B4/FFFFFF?text=AB" },
  { id: 12, name: "Bob White", title: "Account Manager", company: "Microsoft", email: "bob@microsoft.com", phone: "(840) 574-8043", projects: 11, image: "https://placehold.co/150x150/8A2BE2/FFFFFF?text=BW" },
];

const EmployeeCard = ({ employee }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-4 text-xs">
      <div className="flex flex-col items-center mb-2">
        <img
          src={employee.image}
          alt={employee.name}
          className="w-16 h-16 rounded-full object-cover mb-2"
          onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150x150/94A3B8/FFFFFF?text=?"; }}
        />
        <h3 className="font-semibold text-gray-800 text-sm truncate">{employee.name}</h3>
        <p className="text-xs text-gray-500 truncate">{employee.title}</p>
        <div className="w-full border-t border-gray-200 mt-2"></div>
      </div>
      <div className="text-gray-600 text-xs space-y-1 mt-2">
        <p className="truncate flex items-center space-x-1"><Building className="w-3 h-3 text-gray-400"/> <span>{employee.company}</span></p>
        <p className="truncate flex items-center space-x-1"><Mail className="w-3 h-3 text-gray-400"/> <span>{employee.email}</span></p>
        <p className="truncate flex items-center space-x-1"><Phone className="w-3 h-3 text-gray-400"/> <span>{employee.phone}</span></p>
        <p className="flex items-center space-x-1"><ListTodo className="w-3 h-3 text-gray-400"/> <span>Projects: {employee.projects}</span></p>
      </div>
    </div>
  );
};

export default function Employees() {
  const [viewMode, setViewMode] = useState("grid");
  const navigate = useNavigate(); // Hook for navigation

  const TabBar = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
      <div className="flex space-x-8 text-sm font-medium">
        <button className="text-gray-500 hover:text-gray-800 transition-colors py-2 px-1 flex items-center">
          <Building className="w-4 h-4 mr-1"/> Companies
        </button>
        <button className="text-blue-600 border-b-2 border-blue-600 py-2 px-1 flex items-center">
          <User className="w-4 h-4 mr-1"/> Employees
        </button>
      </div>
      {/* Add Client Button */}
      <button
        className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors"
        onClick={() => navigate("/product-page")} // Navigate to next page
      >
        + Add Client
      </button>
    </div>
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <TabBar />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {mockEmployees.slice(0, 12).map(emp => (
          <EmployeeCard key={emp.id} employee={emp} />
        ))}
      </div>
    </main>
  );
}
