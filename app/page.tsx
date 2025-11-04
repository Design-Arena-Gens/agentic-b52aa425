"use client";

import { useState } from "react";
import VendorForm from "./components/VendorForm";
import VendorList from "./components/VendorList";

export default function Home() {
  const [vendors, setVendors] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(true);

  const handleVendorSubmit = (vendor: any) => {
    setVendors([...vendors, { ...vendor, id: Date.now() }]);
    setShowForm(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Vendor Resources Portal
          </h1>
          <p className="text-lg text-gray-600">
            Submit your resources and budget information
          </p>
        </div>

        <div className="mb-6 flex justify-center gap-4">
          <button
            onClick={() => setShowForm(true)}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              showForm
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Submit Resources
          </button>
          <button
            onClick={() => setShowForm(false)}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              !showForm
                ? "bg-indigo-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            View Submissions ({vendors.length})
          </button>
        </div>

        {showForm ? (
          <VendorForm onSubmit={handleVendorSubmit} />
        ) : (
          <VendorList vendors={vendors} />
        )}
      </div>
    </main>
  );
}
