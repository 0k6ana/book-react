"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

/* FIX ICONS */
const DefaultIcon = L.icon({
  iconUrl: "/marker-icon.png",
  shadowUrl: "/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

/* DATA */
type City = {
  name: string;
  coords: [number, number];
};

const cities: City[] = [
  { name: "Kyiv", coords: [50.4501, 30.5234] },
  { name: "Lviv", coords: [49.8397, 24.0297] },
  { name: "Kharkiv", coords: [49.9935, 36.2304] },
  { name: "Odesa", coords: [46.4825, 30.7233] },
  { name: "Dnipro", coords: [48.4647, 35.0462] },
];

export default function StoreMapInner() {
  return (
    <div id="map" style={{ width: "100%" }}>
      
      {/* HEADER */}
      <h2 style={{ margin: "30px 30px" }}>
        Карта магазинів 📍
      </h2>

      {/* MAP */}
      <div style={{ height: "500px", width: "100%" }}>
        <MapContainer
          center={[49, 31]}
          zoom={6}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {cities.map((c, i) => (
            <Marker key={i} position={c.coords}>
              <Popup>{c.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}