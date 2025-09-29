import React from 'react';

const FarmDashboard = ({ farms, onAddFarm }) => {
  const statusCards = [
    {
      title: 'Temperature',
      value: '25.5°C',
      status: 'Good',
      statusColor: 'bg-green-100 text-green-800',
      time: '20 min ago'
    },
    {
      title: 'Humidity Level',
      value: '55%',
      status: 'Optimal',
      statusColor: 'bg-blue-100 text-blue-800',
      time: '20 min ago'
    },
    {
      title: 'Soil Moisture',
      value: '10%',
      status: 'Critical',
      statusColor: 'bg-red-100 text-red-800',
      time: '20 min ago'
    }
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Farms</h1>
        </div>
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button
            onClick={onAddFarm}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Add Farm +
          </button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {statusCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              </div>
              <div className="text-right">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${card.statusColor}`}>
                  {card.status}
                </span>
                <p className="text-xs text-gray-500 mt-1">{card.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Farm Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {farms.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No farms added yet</h3>
            <p className="text-gray-500 mb-4">Get started by adding your first farm</p>
            <button
              onClick={onAddFarm}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Add Your First Farm
            </button>
          </div>
        ) : (
          farms.map((farm, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{farm.farmName}</h3>
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full capitalize">
                    {farm.farmType}
                  </span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {farm.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                    {farm.farmArea} acres
                  </div>
                </div>

                {/* Polyhouses */}
                {farm.polyhouses && farm.polyhouses.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Polyhouses</h4>
                    <div className="space-y-1">
                      {farm.polyhouses.slice(0, 2).map((polyhouse, pIndex) => (
                        <div key={pIndex} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">
                            {polyhouse.name || `Polyhouse ${pIndex + 1}`}
                          </span>
                          <span className="text-gray-500">
                            {polyhouse.area ? `${polyhouse.area} sq ft` : 'No area set'}
                          </span>
                        </div>
                      ))}
                      {farm.polyhouses.length > 2 && (
                        <p className="text-xs text-gray-500">
                          +{farm.polyhouses.length - 2} more polyhouses
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Reservoirs */}
                {farm.reservoirs && farm.reservoirs.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Reservoirs</h4>
                    <div className="space-y-1">
                      {farm.reservoirs.slice(0, 2).map((reservoir, rIndex) => (
                        <div key={rIndex} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">
                            {reservoir.name || `Reservoir ${rIndex + 1}`}
                          </span>
                          <span className="text-gray-500">
                            {reservoir.capacity ? `${reservoir.capacity}L` : 'No capacity set'}
                          </span>
                        </div>
                      ))}
                      {farm.reservoirs.length > 2 && (
                        <p className="text-xs text-gray-500">
                          +{farm.reservoirs.length - 2} more reservoirs
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200">
                      Edit
                    </button>
                    <button className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200">
                      View Details
                    </button>
                  </div>
                  <span className="text-xs text-gray-500">
                    Added {new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sample Farm Image */}
      {farms.length > 0 && (
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="aspect-w-16 aspect-h-9 bg-gray-100">
              <div className="flex items-center justify-center h-64 bg-gradient-to-br from-green-100 to-green-200">
                <div className="text-center">
                  <svg className="w-16 h-16 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <p className="text-lg font-medium text-gray-700">Farm Overview</p>
                  <p className="text-sm text-gray-500">Your agricultural operations at a glance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmDashboard;
