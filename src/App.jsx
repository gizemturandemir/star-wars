import { useEffect, useState } from "react";

import SearchBar from "./components/SearchBar";
import SpaceShipCard from "./components/SpaceShipCard";
import { getShips } from "./services/spaceShips";
import { ShipProvider } from "./ShipContext";

function App() {
  return (
    <ShipProvider>
      <SearchBar />
      <SpaceShipCard />
    </ShipProvider>
  );
}

export default App;
