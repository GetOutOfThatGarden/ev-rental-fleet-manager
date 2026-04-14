import { mockScooters } from "../data/mockScooters";

export const fetchScooters = () => {
  return new Promise((resolve) => {
    // Simulate a small network latency for a realistic feel
    setTimeout(() => {
      resolve(mockScooters);
    }, 500);
  });
};
