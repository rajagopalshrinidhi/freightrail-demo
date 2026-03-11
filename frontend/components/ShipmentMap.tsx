import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

interface Props {
  originCoords: [number, number];
  destinationCoords: [number, number];
  currentCoords: [number, number];
  originLabel: string;
  destinationLabel: string;
  currentLabel: string;
}

export default function ShipmentMap({
  originCoords,
  destinationCoords,
  currentCoords,
  originLabel,
  destinationLabel,
  currentLabel,
}: Props) {
  const center: [number, number] = [
    (originCoords[0] + destinationCoords[0]) / 2,
    (originCoords[1] + destinationCoords[1]) / 2,
  ];

  return (
    <MapContainer
      center={center}
      zoom={4}
      scrollWheelZoom={false}
      style={{ height: "320px", width: "100%", borderRadius: "12px" }}
      className="z-0"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />

      {/* Route line */}
      <Polyline
        positions={[originCoords, destinationCoords]}
        pathOptions={{ color: "#4ade80", weight: 2, opacity: 0.4, dashArray: "8 6" }}
      />

      {/* Travelled portion */}
      <Polyline
        positions={[originCoords, currentCoords]}
        pathOptions={{ color: "#22c55e", weight: 3, opacity: 0.9 }}
      />

      {/* Origin */}
      <CircleMarker center={originCoords} radius={7} pathOptions={{ color: "#94a3b8", fillColor: "#94a3b8", fillOpacity: 1, weight: 2 }}>
        <Tooltip permanent direction="top" offset={[0, -8]} className="leaflet-tooltip-dark">
          <span className="text-xs font-medium">{originLabel}</span>
        </Tooltip>
      </CircleMarker>

      {/* Destination */}
      <CircleMarker center={destinationCoords} radius={7} pathOptions={{ color: "#94a3b8", fillColor: "#0d1b2a", fillOpacity: 1, weight: 2 }}>
        <Tooltip permanent direction="top" offset={[0, -8]}>
          <span className="text-xs font-medium">{destinationLabel}</span>
        </Tooltip>
      </CircleMarker>

      {/* Current position — pulsing green dot */}
      <CircleMarker center={currentCoords} radius={9} pathOptions={{ color: "#22c55e", fillColor: "#22c55e", fillOpacity: 0.9, weight: 3 }}>
        <Tooltip permanent direction="top" offset={[0, -10]}>
          <span className="text-xs font-semibold text-green-400">📍 {currentLabel}</span>
        </Tooltip>
      </CircleMarker>
    </MapContainer>
  );
}
