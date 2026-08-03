import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const markers = [
  { name: "USA", coordinates: [-95, 37] },
  { name: "UK", coordinates: [-2, 54] },
  { name: "Bangladesh", coordinates: [90.35, 23.68] },
  { name: "India", coordinates: [78, 22] },
  { name: "Australia", coordinates: [134, -25] },
];

function WorldMap() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        🌍 Live Customer Locations
      </h2>

      <ComposableMap
        projectionConfig={{ scale: 145 }}
        className="w-full h-[350px]"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#1e293b"
                stroke="#475569"
              />
            ))
          }
        </Geographies>

        {markers.map(({ name, coordinates }) => (
          <Marker key={name} coordinates={coordinates}>
            <circle
              r={5}
              fill="#06b6d4"
              stroke="#fff"
              strokeWidth={1}
            />
            <text
              textAnchor="middle"
              y={-10}
              className="fill-white text-xs"
            >
              {name}
            </text>
          </Marker>
        ))}
      </ComposableMap>

    </div>
  );
}

export default WorldMap;