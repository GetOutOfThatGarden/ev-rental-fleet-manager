import React, { useState } from "react";
import { Map, Box, Tabs, Text } from "zmp-ui";
import { vGreenStations } from "../data/vGreenStations";

const FleetMap = ({ scooters }) => {
  const [activeTab, setActiveTab] = useState("fleet");
  
  // Center on Da Nang
  const center = {
    lat: 16.0544,
    lng: 108.2022,
  };

  const fleetMarkers = scooters.map((scooter) => ({
    id: scooter.id,
    latitude: scooter.lat,
    longitude: scooter.lng,
    title: `${scooter.name} (${scooter.soc}%)`,
  }));

  const infrastructureMarkers = vGreenStations.map((station) => ({
    id: station.id,
    latitude: station.lat,
    longitude: station.lng,
    title: `${station.name} - ${station.slots}`,
  }));

  const markers = activeTab === "fleet" ? fleetMarkers : infrastructureMarkers;

  return (
    <Box className="space-y-2">
      <Tabs
        scrollable
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key)}
        className="mb-1"
      >
        <Tabs.Tab key="fleet" label="Active Fleet" />
        <Tabs.Tab key="vgreen" label="V-Green Network" />
      </Tabs>
      
      <div style={{ width: "100%", height: "320px", borderRadius: "12px", overflow: "hidden", border: "1px solid #e5e7eb" }}>
        <Map
          latitude={center.lat}
          longitude={center.lng}
          zoom={12}
          markers={markers}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <Text size="xxxxSmall" className="text-gray-400 italic px-1 text-center block">
        {activeTab === "fleet" ? "Monitoring 5 units in Da Nang" : "Showing 3 V-Green infrastructure nodes"}
      </Text>
    </Box>
  );
};

export default FleetMap;
