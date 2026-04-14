import React, { useEffect } from "react";
import { openMiniApp } from "zmp-sdk";
import { Box, Button, Icon, Page, Text, List } from "zmp-ui";
import { useAtom, useSetAtom } from "jotai";
import { scootersAtom, loadingAtom, loadScootersAtom } from "../state";

import Clock from "../components/clock";
import Logo from "../components/logo";
import FleetMap from "../components/fleet-map";
import RentalAction from "../components/rental-action";
import TelemetryMonitor from "../components/telemetry-monitor";
import bg from "../static/bg.svg";

function HomePage() {
  const [scooters] = useAtom(scootersAtom);
  const [isLoading] = useAtom(loadingAtom);
  const fetchScooters = useSetAtom(loadScootersAtom);

  useEffect(() => {
    fetchScooters();
  }, [fetchScooters]);

  return (
    <Page
      className="flex flex-col items-center justify-start space-y-4 bg-cover bg-center bg-no-repeat bg-white dark:bg-black pt-10"
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <Box textAlign="center" className="space-y-1">
        <Text.Title size="xLarge">The Motorbike Station</Text.Title>
        <Text size="small" className="text-gray-500 font-medium tracking-wide uppercase">Da Nang Rental Fleet</Text>
        <Clock />
      </Box>

      <Box className="w-full px-4">
        {!isLoading && (
          <>
            <FleetMap scooters={scooters} />
            <RentalAction scooters={scooters} />
            <TelemetryMonitor />
          </>
        )}
      </Box>

      <Box className="w-full px-4">
        <Text.Title size="medium" className="mb-2">Fleet Status</Text.Title>
        {isLoading ? (
          <Text>Loading mock telemetry...</Text>
        ) : (
          <List>
            {scooters.map((scooter) => (
              <List.Item
                key={scooter.id}
                title={scooter.name}
                subTitle={`${scooter.status} | Battery: ${scooter.soc}%`}
                suffix={<Text className={scooter.soc < 20 ? "text-red-500 font-bold" : "text-green-500 font-bold"}>{scooter.soc}%</Text>}
              />
            ))}
          </List>
        )}
      </Box>

      <Button
        variant="primary"
        suffixIcon={<Icon icon="zi-more-grid" />}
        onClick={() => {
          openMiniApp({
            appId: "1070750904448149704", // ZaUI Components
          });
        }}
      >
        ZaUI Component Library
      </Button>
      <Logo className="fixed bottom-8" />
    </Page>
  );
}

export default HomePage;
