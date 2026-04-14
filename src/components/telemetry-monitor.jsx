import React, { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { Box, Text, Icon } from "zmp-ui";
import { activeRentalAtom, scootersAtom, updateScooterTelemetryAtom } from "../state";

const TelemetryMonitor = () => {
  const [activeRentalId] = useAtom(activeRentalAtom);
  const [scooters] = useAtom(scootersAtom);
  const [, updateTelemetry] = useAtom(updateScooterTelemetryAtom);
  
  const activeScooter = scooters.find(s => s.id === activeRentalId);

  useEffect(() => {
    if (!activeRentalId || !activeScooter) return;

    const interval = setInterval(() => {
      // Simulate minor GPS movement (drifting north) and battery drain
      const newLat = activeScooter.lat + 0.0001;
      const newLng = activeScooter.lng + 0.00005;
      const newSoc = activeScooter.soc - 0.1;

      updateTelemetry({
        id: activeRentalId,
        lat: newLat,
        lng: newLng,
        soc: parseFloat(newSoc.toFixed(1))
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [activeRentalId, activeScooter, updateTelemetry]);

  if (!activeScooter) return null;

  return (
    <Box className="w-full px-4 mt-2">
      <Box className="bg-gray-900 p-4 rounded-xl border border-gray-700 shadow-lg">
        <Box className="flex items-center justify-between mb-3 border-b border-gray-700 pb-2">
          <Text size="xxSmall" className="text-blue-400 font-bold uppercase tracking-widest flex items-center gap-1">
            <Icon icon="zi-play-solid" size={12} /> Live Telemetry
          </Text>
          <Text size="xxxSmall" className="text-gray-400">VinFast B2B Connected</Text>
        </Box>
        
        <Box className="grid grid-cols-2 gap-4">
          <Box className="flex flex-col">
            <Text size="xxxSmall" className="text-gray-500 uppercase font-bold">Location (Lat, Lng)</Text>
            <Text size="xSmall" className="text-white font-mono">{activeScooter.lat.toFixed(5)}, {activeScooter.lng.toFixed(5)}</Text>
          </Box>
          <Box className="flex flex-col">
            <Text size="xxxSmall" className="text-gray-500 uppercase font-bold">Battery SoC</Text>
            <Box className="flex items-center gap-2">
              <Text size="xSmall" className="text-white font-mono">{activeScooter.soc}%</Text>
              <Box className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                <Box 
                  className="h-full bg-green-500 transition-all duration-1000" 
                  style={{ width: `${activeScooter.soc}%` }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default TelemetryMonitor;
