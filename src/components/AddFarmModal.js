import React, { useState } from "react";
import LabeledInput from "./LabeledInput";

const AddFarmModal = ({ isOpen, onClose, onSubmit }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [farmData, setFarmData] = useState({
    // Farm Details
    farmType: "open",
    farmName: "",
    farmArea: "",
    location: "",
    selectOption: "",

    // Reservoir
    reservoirs: [{ name: "", capacity: "", type: "" }],

    // Polyhouse
    polyhouses: [
      {
        name: "",
        area: "",
        structureLife: "",
        plasticLife: "",
        type: "",
        gutterHeight: "",
        topHeight: "",
        acfHafNumber: "",
        exhaustFanNumber: "",
        acfNumber: "",
      },
    ],

    // Zone Info
    zones: {
      "Zone A": {
        name: "",
        type: "",
        area: "",
        cultivationArea: "",
        cropInfo: "",
        rowCount: "",
        rowSpacing: "",
        plantSpacing: "",
        plantPerRow: "",
      },
      "Zone B": {
        name: "",
        type: "",
        area: "",
        cultivationArea: "",
        cropInfo: "",
        rowCount: "",
        rowSpacing: "",
        plantSpacing: "",
        plantPerRow: "",
      },
      "Zone C": {
        name: "",
        type: "",
        area: "",
        cultivationArea: "",
        cropInfo: "",
        rowCount: "",
        rowSpacing: "",
        plantSpacing: "",
        plantPerRow: "",
      },
      "Zone D": {
        name: "",
        type: "",
        area: "",
        cultivationArea: "",
        cropInfo: "",
        rowCount: "",
        rowSpacing: "",
        plantSpacing: "",
        plantPerRow: "",
      },
    },
    activeZone: "Zone A",
  });

  const steps = [
    { id: 1, name: "Farm Details", completed: currentStep > 1 },
    { id: 2, name: "Add Reservoir", completed: currentStep > 2 },
    { id: 3, name: "Add Polyhouse", completed: currentStep > 3 },
    { id: 4, name: "Zone Info", completed: currentStep > 4 },
  ];

  const isPositiveNumber = (val) => {
    if (val === null || val === undefined || val === "") return false;
    const num = Number(val);
    return !Number.isNaN(num) && num > 0;
  };

  const isStepValid = (step) => {
    if (step === 1) {
      return (
        farmData.farmName.trim().length > 0 &&
        isPositiveNumber(farmData.farmArea) &&
        farmData.location.trim().length > 0
      );
    }
    if (step === 2) {
      if (!farmData.reservoirs || farmData.reservoirs.length === 0)
        return false;
      const first = farmData.reservoirs[0];
      return (
        (first.name || "").trim().length > 0 && isPositiveNumber(first.capacity)
      );
    }
    if (step === 3) {
      if (!farmData.polyhouses || farmData.polyhouses.length === 0)
        return false;
      const first = farmData.polyhouses[0];
      return (
        (first.name || "").trim().length > 0 && isPositiveNumber(first.area)
      );
    }
    // Step 4 has optional fields for now
    return true;
  };

  const handleInputChange = (section, field, value, index = null) => {
    if (index !== null) {
      const newArray = [...farmData[section]];
      newArray[index][field] = value;
      setFarmData({ ...farmData, [section]: newArray });
    } else if (section === "zones") {
      setFarmData({
        ...farmData,
        zones: {
          ...farmData.zones,
          [farmData.activeZone]: {
            ...farmData.zones[farmData.activeZone],
            [field]: value,
          },
        },
      });
    } else {
      setFarmData({ ...farmData, [field]: value });
    }
  };

  const addReservoir = () => {
    setFarmData({
      ...farmData,
      reservoirs: [
        ...farmData.reservoirs,
        { name: "", capacity: "", type: "" },
      ],
    });
  };

  const removeReservoir = (index) => {
    const newReservoirs = farmData.reservoirs.filter((_, i) => i !== index);
    setFarmData({ ...farmData, reservoirs: newReservoirs });
  };

  const addPolyhouse = () => {
    setFarmData({
      ...farmData,
      polyhouses: [
        ...farmData.polyhouses,
        {
          name: "",
          area: "",
          structureLife: "",
          plasticLife: "",
          type: "",
          gutterHeight: "",
          topHeight: "",
          acfHafNumber: "",
          exhaustFanNumber: "",
          acfNumber: "",
        },
      ],
    });
  };

  const removePolyhouse = (index) => {
    const newPolyhouses = farmData.polyhouses.filter((_, i) => i !== index);
    setFarmData({ ...farmData, polyhouses: newPolyhouses });
  };

  const nextStep = () => {
    if (currentStep < 4 && isStepValid(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(farmData);
    // Reset form data
    setFarmData({
      farmType: "open",
      farmName: "",
      farmArea: "",
      location: "",
      selectOption: "",
      reservoirs: [{ name: "", capacity: "", type: "" }],
      polyhouses: [
        {
          name: "",
          area: "",
          structureLife: "",
          plasticLife: "",
          type: "",
          gutterHeight: "",
          topHeight: "",
          acfHafNumber: "",
          exhaustFanNumber: "",
          acfNumber: "",
        },
      ],
      zones: {
        "Zone A": {
          name: "",
          type: "",
          area: "",
          cultivationArea: "",
          cropInfo: "",
          rowCount: "",
          rowSpacing: "",
          plantSpacing: "",
          plantPerRow: "",
        },
        "Zone B": {
          name: "",
          type: "",
          area: "",
          cultivationArea: "",
          cropInfo: "",
          rowCount: "",
          rowSpacing: "",
          plantSpacing: "",
          plantPerRow: "",
        },
        "Zone C": {
          name: "",
          type: "",
          area: "",
          cultivationArea: "",
          cropInfo: "",
          rowCount: "",
          rowSpacing: "",
          plantSpacing: "",
          plantPerRow: "",
        },
        "Zone D": {
          name: "",
          type: "",
          area: "",
          cultivationArea: "",
          cropInfo: "",
          rowCount: "",
          rowSpacing: "",
          plantSpacing: "",
          plantPerRow: "",
        },
      },
      activeZone: "Zone A",
    });
    setCurrentStep(1);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-11/12 max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Add Farm</h2>
            <p className="text-gray-600">Share your project with your team!</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.completed
                      ? "bg-green-600 text-white"
                      : currentStep === step.id
                      ? "bg-purple-600 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {step.completed ? "✓" : step.id}
                </div>
                <span
                  className={`ml-2 text-sm font-medium ${
                    currentStep >= step.id ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {step.name}
                </span>
                {index < steps.length - 1 && (
                  <div className="w-16 h-0.5 bg-gray-300 mx-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Farm Details
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Farm Type *
                </label>
                <div className="flex space-x-4">
                  {["open", "closed", "both"].map((type) => (
                    <label key={type} className="flex items-center">
                      <input
                        type="radio"
                        name="farmType"
                        value={type}
                        checked={farmData.farmType === type}
                        onChange={(e) =>
                          handleInputChange(null, "farmType", e.target.value)
                        }
                        className="mr-2"
                      />
                      <span className="capitalize">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <LabeledInput
                label="Farm Name"
                required
                placeholder="Ex, farm ABC"
                value={farmData.farmName}
                onChange={(e) =>
                  handleInputChange(null, "farmName", e.target.value)
                }
                error={farmData.farmName.trim() === "" ? "Required" : undefined}
              />

              <LabeledInput
                label="Farm Area (acres)"
                required
                type="number"
                placeholder="Ex. 20"
                value={farmData.farmArea}
                onChange={(e) =>
                  handleInputChange(null, "farmArea", e.target.value)
                }
                error={
                  farmData.farmArea !== "" &&
                  !isPositiveNumber(farmData.farmArea)
                    ? "Enter a positive number"
                    : undefined
                }
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search or Set location"
                    value={farmData.location}
                    onChange={(e) =>
                      handleInputChange(null, "location", e.target.value)
                    }
                    className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <svg
                    className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Input
                </label>
                <select
                  value={farmData.selectOption}
                  onChange={(e) =>
                    handleInputChange(null, "selectOption", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Option</option>
                  <option value="option1">Option 1</option>
                  <option value="option2">Option 2</option>
                </select>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Add Reservoir
              </h3>

              {farmData.reservoirs.map((reservoir, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-md font-medium text-gray-900">
                      Reservoir {index + 1}
                    </h4>
                    <button
                      onClick={() => removeReservoir(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <LabeledInput
                      label="Reservoir Name"
                      required
                      placeholder="Enter name"
                      value={reservoir.name}
                      onChange={(e) =>
                        handleInputChange(
                          "reservoirs",
                          "name",
                          e.target.value,
                          index
                        )
                      }
                      error={
                        (reservoir.name || "").trim() === ""
                          ? "Required"
                          : undefined
                      }
                    />
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Capacity (Liters) *
                      </label>
                      <input
                        type="number"
                        placeholder="Select Option"
                        value={reservoir.capacity}
                        onChange={(e) =>
                          handleInputChange(
                            "reservoirs",
                            "capacity",
                            e.target.value,
                            index
                          )
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                      {reservoir.capacity !== "" &&
                        !isPositiveNumber(reservoir.capacity) && (
                          <p className="mt-1 text-xs text-red-600">
                            Enter a positive number
                          </p>
                        )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reservoir Type
                      </label>
                      <div className="relative">
                        <select
                          value={reservoir.type}
                          onChange={(e) =>
                            handleInputChange(
                              "reservoirs",
                              "type",
                              e.target.value,
                              index
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                          <option value="">Select Option</option>
                          <option value="pond">Pond</option>
                          <option value="tank">Tank</option>
                          <option value="well">Well</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={addReservoir}
                className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-green-500 hover:text-green-600"
              >
                + Add Reservoir
              </button>
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex space-x-6">
              {/* Polyhouses List */}
              <div className="w-1/3">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Polyhouses
                </h4>
                <div className="space-y-2">
                  {farmData.polyhouses.map((polyhouse, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                    >
                      <span className="text-sm font-medium">
                        Polyhouse {index + 1}
                      </span>
                      <button
                        onClick={() => removePolyhouse(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={addPolyhouse}
                    className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-green-500 hover:text-green-600"
                  >
                    + Add Polyhouse
                  </button>
                </div>
              </div>

              {/* Polyhouse Form */}
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Polyhouse 1 : Add Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <LabeledInput
                    label="Polyhouse Name"
                    required
                    placeholder="Enter Name"
                    value={farmData.polyhouses[0]?.name || ""}
                    onChange={(e) =>
                      handleInputChange("polyhouses", "name", e.target.value, 0)
                    }
                    error={
                      (farmData.polyhouses[0]?.name || "").trim() === ""
                        ? "Required"
                        : undefined
                    }
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Polyhouse Area (sq ft) *
                    </label>
                    <input
                      type="number"
                      placeholder="Enter Area"
                      value={farmData.polyhouses[0]?.area || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "area",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    {farmData.polyhouses[0]?.area !== "" &&
                      !isPositiveNumber(farmData.polyhouses[0]?.area) && (
                        <p className="mt-1 text-xs text-red-600">
                          Enter a positive number
                        </p>
                      )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Structure Life (Years)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      value={farmData.polyhouses[0]?.structureLife || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "structureLife",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plastic Life *
                    </label>
                    <select
                      value={farmData.polyhouses[0]?.plasticLife || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "plasticLife",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Option</option>
                      <option value="1">1 Year</option>
                      <option value="2">2 Years</option>
                      <option value="3">3 Years</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Polyhouse Type
                    </label>
                    <select
                      value={farmData.polyhouses[0]?.type || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "type",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Option</option>
                      <option value="glass">Glass</option>
                      <option value="plastic">Plastic</option>
                      <option value="polycarbonate">Polycarbonate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gutter Height *
                    </label>
                    <select
                      value={farmData.polyhouses[0]?.gutterHeight || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "gutterHeight",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Option</option>
                      <option value="3">3 ft</option>
                      <option value="4">4 ft</option>
                      <option value="5">5 ft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Top Height *
                    </label>
                    <select
                      value={farmData.polyhouses[0]?.topHeight || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "topHeight",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Option</option>
                      <option value="8">8 ft</option>
                      <option value="10">10 ft</option>
                      <option value="12">12 ft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      AcF/HAF/Exose Number *
                    </label>
                    <input
                      type="text"
                      placeholder="Select Option"
                      value={farmData.polyhouses[0]?.acfHafNumber || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "acfHafNumber",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Exhaust Fan Number *
                    </label>
                    <input
                      type="text"
                      placeholder="Select Option"
                      value={farmData.polyhouses[0]?.exhaustFanNumber || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "exhaustFanNumber",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ACF Number *
                    </label>
                    <input
                      type="text"
                      placeholder="Select Option"
                      value={farmData.polyhouses[0]?.acfNumber || ""}
                      onChange={(e) =>
                        handleInputChange(
                          "polyhouses",
                          "acfNumber",
                          e.target.value,
                          0
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="flex space-x-6">
              {/* Zone Tabs */}
              <div className="w-1/3">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Polyhouses
                </h4>
                <div className="space-y-2">
                  {farmData.polyhouses.map((polyhouse, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                    >
                      <span className="text-sm font-medium">
                        Polyhouse {index + 1}
                      </span>
                      <svg
                        className="w-4 h-4 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zone Information */}
              <div className="flex-1">
                <div className="flex space-x-1 mb-6">
                  {["Zone A", "Zone B", "Zone C", "Zone D"].map((zone) => (
                    <button
                      key={zone}
                      onClick={() =>
                        setFarmData({ ...farmData, activeZone: zone })
                      }
                      className={`px-4 py-2 rounded-md text-sm font-medium ${
                        farmData.activeZone === zone
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>

                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  {farmData.activeZone} Information
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Zone Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Name"
                      value={farmData.zones[farmData.activeZone].name}
                      onChange={(e) =>
                        handleInputChange("zones", "name", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Zone Type
                    </label>
                    <div className="relative">
                      <select
                        value={farmData.zones[farmData.activeZone].type}
                        onChange={(e) =>
                          handleInputChange("zones", "type", e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        <option value="">Select Option</option>
                        <option value="vegetable">Vegetable</option>
                        <option value="flower">Flower</option>
                        <option value="herb">Herb</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Area
                    </label>
                    <input
                      type="text"
                      placeholder="Enter Area"
                      value={farmData.zones[farmData.activeZone].area}
                      onChange={(e) =>
                        handleInputChange("zones", "area", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cultivation Area
                    </label>
                    <select
                      value={
                        farmData.zones[farmData.activeZone].cultivationArea
                      }
                      onChange={(e) =>
                        handleInputChange(
                          "zones",
                          "cultivationArea",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select Option</option>
                      <option value="indoor">Indoor</option>
                      <option value="outdoor">Outdoor</option>
                      <option value="greenhouse">Greenhouse</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crop Info
                    </label>
                    <textarea
                      placeholder="Enter a description..."
                      value={farmData.zones[farmData.activeZone].cropInfo}
                      onChange={(e) =>
                        handleInputChange("zones", "cropInfo", e.target.value)
                      }
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Row Count
                    </label>
                    <input
                      type="text"
                      placeholder="Count"
                      value={farmData.zones[farmData.activeZone].rowCount}
                      onChange={(e) =>
                        handleInputChange("zones", "rowCount", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Row Spacing
                    </label>
                    <input
                      type="text"
                      placeholder="Count"
                      value={farmData.zones[farmData.activeZone].rowSpacing}
                      onChange={(e) =>
                        handleInputChange("zones", "rowSpacing", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plant Spacing
                    </label>
                    <input
                      type="text"
                      placeholder="Count"
                      value={farmData.zones[farmData.activeZone].plantSpacing}
                      onChange={(e) =>
                        handleInputChange(
                          "zones",
                          "plantSpacing",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plant Per Row
                    </label>
                    <input
                      type="text"
                      placeholder="Count"
                      value={farmData.zones[farmData.activeZone].plantPerRow}
                      onChange={(e) =>
                        handleInputChange(
                          "zones",
                          "plantPerRow",
                          e.target.value
                        )
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <a
            href="#"
            className="flex items-center text-sm text-gray-600 hover:text-gray-900"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Help Center
          </a>

          <div className="flex space-x-3">
            {currentStep > 1 && (
              <button
                onClick={prevStep}
                className="px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Back
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700"
              >
                Save & Continue
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700"
              >
                Add Farm
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFarmModal;
