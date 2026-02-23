import { useState } from "react";
import { IndonesiaProvinces, type ProvinceFeature } from "./components/map";
import { ProvinceStatsPanel } from "./components/map/province-stats-panel";
import { Card } from "./components/ui/card";
import { Map, MapControls } from "./components/ui/map";

export function App() {
  const [hoveredProvince, setHoveredProvince] =
    useState<ProvinceFeature | null>(null);
  const [selectedProvince, setSelectedProvince] =
    useState<ProvinceFeature | null>(null);

  return (
    <div className="relative h-screen w-screen">
      <Card className="h-full p-0 overflow-hidden">
        <Map center={[117.0, -2.5]} zoom={4.3}>
          <IndonesiaProvinces
            onProvinceHover={setHoveredProvince}
            onProvinceClick={setSelectedProvince}
          />
          <MapControls />
        </Map>
      </Card>

      {/* Stats panel — muncul di kiri atas saat provinsi diklik */}
      <ProvinceStatsPanel
        province={selectedProvince}
        onClose={() => setSelectedProvince(null)}
      />

      {/* Hover tooltip — kiri bawah */}
      {hoveredProvince && (
        <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm border rounded-lg px-3 py-2 text-sm shadow-md pointer-events-none">
          <span className="font-medium">
            {hoveredProvince.properties.name}
          </span>
        </div>
      )}
    </div>
  );
}
