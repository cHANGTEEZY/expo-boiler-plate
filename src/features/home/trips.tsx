import { createContext, use, useState, type ReactNode } from "react";

import type { Stay } from "./stays";

export type Trip = { stay: Stay; dates: string };

type TripState = {
  saved: Stay[];
  toggleSaved: (stay: Stay) => void;
  trips: Trip[];
  toggleTrip: (trip: Trip) => void;
};

const TripContext = createContext<TripState | null>(null);

export function TripProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Stay[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);

  function toggleSaved(stay: Stay) {
    setSaved((items) =>
      items.includes(stay) ? items.filter((item) => item !== stay) : [stay, ...items],
    );
  }

  function toggleTrip(trip: Trip) {
    setTrips((items) =>
      items.some((item) => item.stay === trip.stay)
        ? items.filter((item) => item.stay !== trip.stay)
        : [trip, ...items],
    );
  }

  return <TripContext value={{ saved, toggleSaved, trips, toggleTrip }}>{children}</TripContext>;
}

export function useTrips() {
  const state = use(TripContext);
  if (!state) throw new Error("TripProvider is missing");
  return state;
}
