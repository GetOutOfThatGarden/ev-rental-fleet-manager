import React, { useState } from "react";
import { Box, Button, Modal, Text, Checkbox, Icon, useSnackbar } from "zmp-ui";
import { useAtom } from "jotai";
import { activeRentalAtom } from "../state";

const RentalAction = ({ scooters }) => {
  const [activeRental, setActiveRental] = useAtom(activeRentalAtom);
  const [isScanning, setIsScanning] = useState(false);
  const [showDispatchCheck, setShowDispatchCheck] = useState(false);
  const [showReturnInvoice, setShowReturnInvoice] = useState(false);
  const [checklist, setChecklist] = useState({
    brakes: true,
    lights: true,
    tires: true,
    clean: true,
  });
  
  const { openSnackbar } = useSnackbar();

  const handleScan = () => {
    setIsScanning(true);
    // Simulate QR detection on the VinFast scooter
    setTimeout(() => {
      setIsScanning(false);
      setShowDispatchCheck(true);
    }, 1200);
  };

  const handleDispatch = () => {
    setActiveRental("VF001"); // Mocking dispatch of the first scooter
    setShowDispatchCheck(false);
    openSnackbar({
      type: "success",
      text: "VF001 Dispatched. Status updated to 'In Use'.",
      icon: <Icon icon="zi-check-circle" />,
    });
  };

  const handleReturn = () => {
    setShowReturnInvoice(true);
  };

  const confirmReturn = () => {
    setActiveRental(null);
    setShowReturnInvoice(false);
    openSnackbar({
      type: "success",
      text: "Return processed for VF001. Deposit released.",
    });
  };

  const activeScooter = scooters.find(s => s.id === activeRental);
  
  // Mock pricing logic for 3 days
  const rentalDays = 3;
  const baseRate = activeScooter?.baseRate || 150000;
  const subtotal = baseRate * rentalDays;
  const formattedSubtotal = subtotal.toLocaleString();

  if (activeRental) {
    return (
      <Box className="w-full px-4 mt-2">
        <Box className="bg-blue-50 p-4 rounded-xl border border-blue-200 flex items-center justify-between">
          <Box>
            <Text size="xxSmall" className="text-blue-800 font-bold uppercase tracking-widest mb-1">Stock Out (In Use)</Text>
            <Text.Title size="small">{activeScooter?.name} ({activeScooter?.id})</Text.Title>
            <Text size="xxxSmall" className="text-gray-500 italic">Dispatched from The Motorbike Station</Text>
          </Box>
          <Button size="small" variant="secondary" onClick={handleReturn}>
            Process Return
          </Button>
        </Box>

        <Modal
          visible={showReturnInvoice}
          title="Rental Settlement"
          onClose={() => setShowReturnInvoice(false)}
          verticalActions
        >
          <Box className="space-y-4 p-4">
            <Box className="bg-gray-100 p-4 rounded-lg border border-dashed border-gray-400">
              <Box className="flex justify-between items-start mb-2">
                <Box>
                  <Text size="small" className="text-gray-500 font-bold uppercase">Digital Invoice</Text>
                  <Text size="xxxSmall" className="text-gray-400">#TMS-DAN-{activeScooter?.id}-99</Text>
                </Box>
                <Text size="xxxSmall" className="bg-blue-100 text-blue-800 px-2 py-1 rounded">3 Days Rental</Text>
              </Box>

              <Box className="mt-2 space-y-1">
                <Box className="flex justify-between">
                  <Text size="xSmall">{activeScooter?.name}</Text>
                  <Text size="xSmall">{baseRate.toLocaleString()} / Day</Text>
                </Box>
                <Box className="flex justify-between border-t border-gray-300 pt-1 mt-1">
                  <Text size="small" className="font-bold">Total Settlement</Text>
                  <Text size="small" className="font-bold text-blue-600">{formattedSubtotal} VND</Text>
                </Box>
              </Box>
            </Box>
            <Box className="bg-blue-50 p-2 rounded text-center">
              <Text size="xxxSmall" className="text-blue-700 font-medium">Monthly Rate Lock: {activeScooter?.monthlyRate?.toLocaleString()} VND / 30 Days</Text>
            </Box>
            <Text size="xxxSmall" className="text-center text-gray-500 italic">Confirming return will release the customer's deposit held at The Motorbike Station.</Text>
            <Button fullWidth variant="primary" onClick={confirmReturn}>
              Confirm Return & Settle
            </Button>
          </Box>
        </Modal>
      </Box>
    );
  }

  return (
    <Box className="w-full px-4 mt-2">
      <Button
        fullWidth
        size="large"
        variant="primary"
        suffixIcon={<Icon icon="zi-qr-code" />}
        onClick={handleScan}
        loading={isScanning}
      >
        {isScanning ? "Scanning VIN..." : "Dispatch Vehicle (Scan QR)"}
      </Button>

      <Modal
        visible={showDispatchCheck}
        title="Inventory Check-Out"
        onClose={() => setShowDispatchCheck(false)}
        verticalActions
      >
        <Box className="space-y-4 p-4">
          <Text size="small" className="text-gray-500 font-medium">Pre-dispatch inspection for VinFast VF001:</Text>
          <Box className="space-y-2">
            <Checkbox label="Brakes verified (L/R)" checked={checklist.brakes} onChange={() => setChecklist({...checklist, brakes: !checklist.brakes})} />
            <Checkbox label="Full lighting check (LED)" checked={checklist.lights} onChange={() => setChecklist({...checklist, lights: !checklist.lights})} />
            <Checkbox label="Tire pressure 2.2 bar" checked={checklist.tires} onChange={() => setChecklist({...checklist, tires: !checklist.tires})} />
            <Checkbox label="Vehicle cleaned & sanitized" checked={checklist.clean} onChange={() => setChecklist({...checklist, clean: !checklist.clean})} />
          </Box>
          <Button fullWidth variant="primary" onClick={handleDispatch}>
            Confirm Dispatch
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default RentalAction;
