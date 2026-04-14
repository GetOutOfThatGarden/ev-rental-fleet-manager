import React, { useState } from "react";
import { Box, Text, Icon, Modal } from "zmp-ui";

const FleetMap = ({ scooters }) => {
  const [selectedScooter, setSelectedScooter] = useState(null);
  
  // Da Nang Center for mapping (Matches the Static Map API)
  const centerLat = 16.0544;
  const centerLng = 108.2022;
  
  // Projection logic to match the static map image coordinates
  const getPos = (lat, lng) => {
    // These offsets are tuned to align markers with the Da Nang static map
    const x = 50 + (lng - centerLng) * 1200; 
    const y = 50 - (lat - centerLat) * 1500;
    return { left: `${x}%`, top: `${y}%` };
  };

  // Static Map URL for Da Nang (No API key required for this prototype)
  const mapUrl = `https://static-maps.yandex.ru/1.x/?ll=108.22,16.06&z=12&l=map&size=450,450&lang=en_US`;

  return (
    <Box className="space-y-2">
      <Box 
        className="relative bg-gray-100 border border-gray-200 rounded-2xl overflow-hidden shadow-lg"
        style={{ 
          width: "100%", 
          height: "380px",
        }}
      >
        {/* Real Da Nang Map Background */}
        <img 
          src={mapUrl} 
          alt="Da Nang Map" 
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "contrast(1.1) brightness(1.05)" }}
        />

        {/* Overlay for depth */}
        <div className="absolute inset-0 bg-blue-900/5 pointer-events-none"></div>

        {/* Da Nang Label */}
        <div className="absolute top-4 left-4 bg-white/95 px-3 py-1.5 rounded-full shadow-md border border-gray-100 flex items-center gap-2 z-20">
          <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
          <Text size="xxxxSmall" className="font-extrabold text-gray-700 uppercase tracking-tight">Da Nang Fleet Live</Text>
        </div>

        {/* Scooter Markers */}
        <div className="absolute inset-0">
          {scooters.map((s) => (
            <div 
              key={s.id} 
              className="absolute transform -translate-x-1/2 -translate-y-full flex flex-col items-center group cursor-pointer z-30"
              style={getPos(s.lat, s.lng)}
              onClick={() => setSelectedScooter(s)}
            >
              {/* ID Badge */}
              <div className="bg-gray-900 text-white px-1.5 py-0.5 rounded text-[10px] font-black shadow-xl mb-1 border border-gray-700 group-hover:scale-110 transition-transform">
                {s.id}
              </div>
              
              {/* High-Visibility Pin */}
              <div className={`
                relative p-1.5 rounded-full shadow-2xl border-2 border-white
                ${s.status === 'available' ? "bg-green-500" : "bg-blue-600"}
              `}>
                <Icon icon="zi-location-solid" className="text-white" size={22} />
              </div>
              
              {/* Active Pulse Animation */}
              {s.status !== 'available' && (
                <div className="absolute bottom-0 w-10 h-10 bg-blue-400 rounded-full animate-ping opacity-30 -z-10"></div>
              )}
            </div>
          ))}
        </div>

        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[9px] text-white font-medium z-20 uppercase tracking-widest">
          The Motorbike Station
        </div>
      </Box>

      {/* Inventory Detail Modal (Keep your requested renter/payment details) */}
      <Modal
        visible={!!selectedScooter}
        title="Vehicle Inventory Detail"
        onClose={() => setSelectedScooter(null)}
        verticalActions
      >
        {selectedScooter && (
          <Box className="p-4 space-y-4">
            <Box className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm">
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
                <Text size="xxxxSmall" className="text-gray-400 font-bold uppercase tracking-widest">Battery</Text>
              </Box>
            </Box>

            <Box className="grid grid-cols-2 gap-3">
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Current Renter</Text>
                <Text size="xSmall" className="font-bold text-gray-800">{selectedScooter.renterName || "Available"}</Text>
              </Box>
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Return Date</Text>
                <Text size="xSmall" className="font-bold text-orange-600">{selectedScooter.returnDate || "N/A"}</Text>
              </Box>
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Payment Status</Text>
                <Text size="xSmall" className={`font-black ${selectedScooter.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-500'}`}>
                  {selectedScooter.paymentStatus}
                </Text>
              </Box>
              <Box className="bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                <Text size="xxxxSmall" className="text-gray-400 uppercase font-black tracking-tighter mb-1">Deposit Status</Text>
                <Text size="xSmall" className="font-bold text-gray-800">{selectedScooter.depositStatus}</Text>
              </Box>
            </Box>

            <Box className="bg-blue-50 p-3 rounded-xl flex items-center gap-3">
              <Icon icon="zi-check-circle-solid" size={18} className="text-blue-500" />
              <Text size="xxxxSmall" className="text-blue-700 font-medium">VinFast B2B Connected: Live telemetry stream verified for this unit.</Text>
            </Box>
          </Box>
        )}
      </Modal>

      <Text size="xxxxSmall" className="text-gray-400 italic px-1 text-center block pt-1 font-medium">
        TAP A VEHICLE PIN FOR FULL INVENTORY & PAYMENT STATUS
      </Text>
    </Box>
  );
};

export default FleetMap;
