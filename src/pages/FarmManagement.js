import React, { useState } from "react";
import Layout from "../components/Layout";
import FarmDashboard from "../components/FarmDashboard";
import AddFarmModal from "../components/AddFarmModal";

const FarmManagement = () => {
  const [farms, setFarms] = useState([]);
  const [showAddFarmModal, setShowAddFarmModal] = useState(false);
  const [activeTab, setActiveTab] = useState("farms");
  const [successMessage, setSuccessMessage] = useState("");

  const handleAddFarm = (farmData) => {
    // Validate required fields
    if (!farmData.farmName || !farmData.location || !farmData.farmArea) {
      alert(
        "Please fill in all required fields (Farm Name, Location, Farm Area)"
      );
      return;
    }

    // Validate farm area is a number
    if (isNaN(farmData.farmArea) || parseFloat(farmData.farmArea) <= 0) {
      alert("Farm Area must be a valid positive number");
      return;
    }

    // Create farm object with all the data
    const newFarm = {
      id: Date.now(), // Simple ID generation
      farmName: farmData.farmName,
      farmType: farmData.farmType,
      farmArea: farmData.farmArea,
      location: farmData.location,
      selectOption: farmData.selectOption,
      reservoirs: farmData.reservoirs || [],
      polyhouses: farmData.polyhouses || [],
      zones: farmData.zones || {},
      createdAt: new Date().toISOString(),
    };

    setFarms([...farms, newFarm]);
    setShowAddFarmModal(false);
    setSuccessMessage("Farm added successfully!");

    // Clear success message after 3 seconds
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Layout activeTab={activeTab} onTabChange={handleTabChange}>
      {/* Success Message */}
      {successMessage && (
        <div className="fixed top-4 right-4 z-50 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded shadow-lg">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 mr-2"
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
            {successMessage}
          </div>
        </div>
      )}

      <FarmDashboard
        farms={farms}
        onAddFarm={() => setShowAddFarmModal(true)}
      />

      <AddFarmModal
        isOpen={showAddFarmModal}
        onClose={() => setShowAddFarmModal(false)}
        onSubmit={handleAddFarm}
      />
    </Layout>
  );
};

export default FarmManagement;
