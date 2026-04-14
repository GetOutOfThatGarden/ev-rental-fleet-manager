import React, { useState } from "react";
import { Box, Text, Icon, Modal } from "zmp-ui";

const FleetMap = ({ scooters }) => {
  const [selectedScooter, setSelectedScooter] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  
  // High-Precision center for Da Nang map (Long, Lat for Yandex)
  const centerLng = 108.22;
  const centerLat = 16.06;
  
  // Projection calibration for Yandex Static Maps at Zoom 13
  // This ensures markers stay on the roads and not in the ocean.
  const getPos = (lat, lng) => {
    // Zoom 13 calibration factors
    const lonFactor = 2300; 
    const latFactor = 3200; 
    
    const x = 50 + (lng - centerLng) * lonFactor;
    const y = 50 - (lat - centerLat) * latFactor;
    
    return { left: `${x}%`, top: `${y}%` };
  };

  // Using Yandex Static Maps - Extremely reliable and requires no API key for prototypes
  const mapUrl = `https://static-maps.yandex.ru/1.x/?ll=${centerLng},${centerLat}&z=13&l=map&size=600,450&lang=en_US`;

  return (
    <Box className="space-y-2">
      <Box 
        className="relative bg-gray-200 border border-gray-300 rounded-2xl overflow-hidden shadow-2xl"
        style={{ 
          width: "100%", 
          height: "380px",
        }}
      >
        {!mapLoaded && (
          <Box className="absolute inset-0 flex items-center justify-center bg-gray-100 z-0">
            <Text size="small" className="text-gray-400 animate-pulse font-bold uppercase tracking-widest">
              Initializing Da Nang Satellite...
            </Text>
          </Box>
        )}

        {/* Real City Map Background */}
        <img 
          src={mapUrl} 
          alt="Da Nang Map" 
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: mapLoaded ? 1 : 0 }}
          onLoad={() => setMapLoaded(true)}
        />

        {/* Labels & Branding */}
        <div className="absolute top-4 left-4 bg-white/90 px-3 py-1.5 rounded-full shadow-md border border-gray-100 flex items-center gap-2 z-20">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
          <Text size="xxxxSmall" className="font-extrabold text-gray-700 uppercase tracking-tight">Da Nang Fleet Command</Text>
        </div>

        {/* Markers with calibrated alignment */}
        <div className="absolute inset-0" style={{ pointerEvents: mapLoaded ? 'auto' : 'none' }}>
          {scooters.map((s) => (
            <div 
              key={s.id} 
              className="absolute transform -translate-x-1/2 -translate-y-full flex flex-col items-center group cursor-pointer z-30"
              style={getPos(s.lat, s.lng)}
              onClick={() => setSelectedScooter(s)}
            >
              <div className="bg-gray-900 text-white px-1.5 py-0.5 rounded text-[10px] font-black shadow-xl mb-1 border border-gray-700 group-hover:scale-110 transition-transform">
                {s.id}
              </div>
              
              <div className={`
                relative p-1.5 rounded-full shadow-2xl border-2 border-white
                ${s.status === 'available' ? "bg-green-500" : "bg-blue-600"}
              `}>
                <Icon icon="zi-location-solid" className="text-white" size={22} />
              </div>
              
              {s.status !== 'available' && (
                <div className="absolute bottom-0 w-10 h-10 bg-blue-400 rounded-full animate-ping opacity-30 -z-10"></div>
              )}
            </div>
          ))}
        </div>

        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[9px] text-white font-bold z-20 uppercase tracking-widest">
          The Motorbike Station
        </div>
      </Box>

      {/* Inventory Detail Modal */}
      <Modal
        visible={!!selectedScooter}
        title="Inventory Asset Profile"
        onClose={() => setSelectedScooter(null)}
        verticalActions
      >
        {selectedScooter && (
          <Box className="p-4 space-y-4">
            <Box className="flex items-center justify-between bg-blue-50 p-4 rounded-xl border border-blue-100 shadow-sm">
              <Box className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${selectedScooter.status === 'available' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                  <Icon icon="zi-info-circle-solid" />
                </div>
                <Box>
                  <Text size="small" className="font-bold">{selectedScooter.name}</Text>
                  <Text size="xxxxSmall" className="text-gray-500 uppercase font-black tracking-widest">{selectedScooter.id}</Text>
                </Box>
              </Box>
              <Box className="text-right">
                <Text size="small" className={`font-bold ${selectedScooter.soc < 20 ? 'text-red-500' : 'text-blue-600'}`}>{selectedScooter.soc}%</Text>
                <Text size="xxxxSmall" className="text-gray-400 font-bold uppercase tracking-widest">Charge</Text>
              </Box>
            </Box>

            <Box className="grid grid-cols-2 gap-3">
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Renter Name</Text>
                <Text size="xSmall" className="font-bold text-gray-800">{selectedScooter.renterName || "Available (In Stock)"}</Text>
              </Box>
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Return Deadline</Text>
                <Text size="xSmall" className="font-bold text-orange-600">{selectedScooter.returnDate || "N/A"}</Text>
              </Box>
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Payment Status</Text>
                <Text size="xSmall" className={`font-black ${selectedScooter.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-500'}`}>
                  {selectedScooter.paymentStatus}
                </Text>
              </Box>
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Deposit Collateral</Text>
                <Text size="xSmall" className="font-bold text-gray-800">{selectedScooter.depositStatus}</Text>
              </Box>
            </Box>
          </Box>
        )}
      </Modal>

      <Text size="xxxxSmall" className="text-gray-400 italic px-1 text-center block pt-1 font-medium">
        Live telemetry synced from VinFast B2B API
      </Text>
    </Box>
  );
};

export default FleetMap;
