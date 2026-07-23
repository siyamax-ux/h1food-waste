import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  IoLocationOutline, 
  IoSearchOutline, 
  IoCompassOutline, 
  IoCallOutline,
  IoLeafOutline
} from 'react-icons/io5';

// Fix Leaflet marker icon asset issue by creating custom HTML/SVG icons
const createCustomIcon = (color = '#10B981') => {
  return new L.DivIcon({
    html: `<div style="background-color: ${color}; w-width: 24px; w-height: 24px; width: 28px; height: 28px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.25); display: flex; align-items: center; justify-content: center; color: white;">
            <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" height="14" width="14" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
           </div>`,
    className: 'custom-leaflet-marker-icon',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -30]
  });
};

// Component to dynamically focus/pan map when selected center changes
const RecenterMap = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 14, { animate: true });
    }
  }, [center, map]);
  return null;
};

const MapIntegration = () => {
  const { ngos } = useSelector((state) => state.donations);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNgo, setSelectedNgo] = useState(ngos[0]);
  const [mapCenter, setMapCenter] = useState([37.7749, -122.4194]); // default SF coordinates
  const [isSimulatingRoute, setIsSimulatingRoute] = useState(false);

  useEffect(() => {
    if (selectedNgo) {
      setMapCenter([selectedNgo.lat, selectedNgo.lng]);
    }
  }, [selectedNgo]);

  const filteredNgos = ngos.filter(ngo => 
    ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ngo.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const triggerSimulation = () => {
    setIsSimulatingRoute(true);
    setTimeout(() => {
      setIsSimulatingRoute(false);
      alert(`Navigation Route loaded for ${selectedNgo.name}. Distance: ${selectedNgo.distance}. Driving time estimation: 8 mins.`);
    }, 1500);
  };

  return (
    <div className="space-y-8 text-left">
      {/* Page Header */}
      <div className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-extrabold text-zinc-950 dark:text-white flex items-center gap-2">
          Eco Rescue Map
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Find nearby active food shelves, community banks, and matching NGOs. Select markers to view acceptance criteria and fetch pickup directions.
        </p>
      </div>

      <div className="glassmorphism rounded-3xl border border-zinc-200/50 dark:border-zinc-800/40 p-4 md:p-6 shadow-xl flex flex-col lg:flex-row gap-6 h-[600px] overflow-hidden">
        
        {/* NGO Search & Directory Sidebar (Col 4) */}
        <div className="w-full lg:w-80 flex flex-col space-y-4 flex-shrink-0 h-full">
          {/* Search bar */}
          <div className="flex items-center space-x-2 bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200/30 dark:border-zinc-700/30 rounded-xl px-3 py-2.5 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/10 transition-all duration-300">
            <IoSearchOutline className="text-zinc-400 text-lg" />
            <input 
              type="text" 
              placeholder="Search Zip Code or NGO..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-xs text-zinc-700 dark:text-zinc-200 placeholder-zinc-400 w-full"
            />
          </div>

          {/* Directory Listings */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {filteredNgos.length === 0 ? (
              <div className="py-8 text-center text-xs text-zinc-400">No centers match search.</div>
            ) : (
              filteredNgos.map((ngo) => (
                <div
                  key={ngo.id}
                  onClick={() => setSelectedNgo(ngo)}
                  className={`p-4 rounded-2xl text-left border cursor-pointer transition-all duration-300 ${
                    selectedNgo?.id === ngo.id
                      ? 'bg-emerald-500/5 dark:bg-emerald-500/5 border-emerald-500/30 shadow-xs' 
                      : 'bg-transparent border-zinc-200/20 dark:border-zinc-800/20 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/10'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-zinc-950 dark:text-white truncate max-w-[170px]">
                      {ngo.name}
                    </h4>
                    <span className="text-[9px] font-extrabold bg-emerald-500/10 text-emerald-500 rounded px-1.5 py-0.5">
                      {ngo.distance}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1 truncate">{ngo.address}</p>
                  
                  {/* Small tag checklist preview */}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {ngo.acceptedCategories.slice(0, 2).map((cat, i) => (
                      <span key={i} className="text-[8px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 px-1 rounded truncate">
                        {cat}
                      </span>
                    ))}
                    {ngo.acceptedCategories.length > 2 && (
                      <span className="text-[8px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 px-1 rounded">
                        +{ngo.acceptedCategories.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Map Canvas and floating details overlay (Col 8) */}
        <div className="flex-1 rounded-2xl overflow-hidden relative border border-zinc-200/30 dark:border-zinc-800/30 h-full z-10 bg-zinc-100 dark:bg-zinc-900">
          <MapContainer 
            center={mapCenter} 
            zoom={13} 
            scrollWheelZoom={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {/* Loop NGO pins */}
            {filteredNgos.map((ngo) => (
              <Marker 
                key={ngo.id} 
                position={[ngo.lat, ngo.lng]}
                icon={ngo.id === selectedNgo?.id ? createCustomIcon('#F97316') : createCustomIcon('#10B981')}
                eventHandlers={{
                  click: () => setSelectedNgo(ngo)
                }}
              >
                <Popup>
                  <div className="text-left font-sans p-1 text-xs max-w-xs space-y-1">
                    <span className="font-bold text-zinc-900 block">{ngo.name}</span>
                    <span className="text-zinc-500 block">{ngo.address}</span>
                    <span className="text-[10px] font-bold text-emerald-500 block mt-1">Accepts: {ngo.acceptedCategories.join(', ')}</span>
                  </div>
                </Popup>
              </Marker>
            ))}

            <RecenterMap center={mapCenter} />
          </MapContainer>

          {/* Details Overlay Card */}
          {selectedNgo && (
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md rounded-2xl p-4 border border-zinc-200/40 dark:border-zinc-800/50 shadow-2xl z-20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left">
              <div className="space-y-1 max-w-md">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-extrabold text-zinc-950 dark:text-white">{selectedNgo.name}</h3>
                  <span className="text-[9px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    Active Match Point
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                  <IoLocationOutline className="text-sm flex-shrink-0" /> {selectedNgo.address} &bull; <IoCallOutline className="text-sm flex-shrink-0" /> {selectedNgo.phone}
                </p>
                <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">
                  Accepts: {selectedNgo.acceptedCategories.join(', ')}
                </p>
              </div>

              <button
                onClick={triggerSimulation}
                disabled={isSimulatingRoute}
                className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-3 rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all self-stretch sm:self-auto justify-center"
              >
                {isSimulatingRoute ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-t-white border-emerald-300 animate-spin"></span>
                    <span>Mapping GPS...</span>
                  </>
                ) : (
                  <>
                    <IoCompassOutline className="text-base" />
                    <span>Get Directions</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default MapIntegration;
