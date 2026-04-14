import { atom } from "jotai";
import { fetchScooters } from "./services/api";

export const scootersAtom = atom([]);
export const loadingAtom = atom(true);
export const activeRentalAtom = atom(null); // Stores the ID of the scooter being rented

// Action to update a specific scooter's telemetry
export const updateScooterTelemetryAtom = atom(
  null,
  (get, set, { id, lat, lng, soc }) => {
    const currentScooters = get(scootersAtom);
    const updatedScooters = currentScooters.map((s) =>
      s.id === id ? { ...s, lat, lng, soc: Math.max(0, soc) } : s
    );
    set(scootersAtom, updatedScooters);
  }
);

// Action-like atom to load initial data
export const loadScootersAtom = atom(
  (get) => get(scootersAtom),
  async (get, set) => {
    set(loadingAtom, true);
    try {
      const data = await fetchScooters();
      set(scootersAtom, data);
    } catch (error) {
      console.error("Failed to load scooters:", error);
    } finally {
      set(loadingAtom, false);
    }
  }
);
