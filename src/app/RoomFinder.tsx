
"use client";

import { useMemo, useState } from "react";
import {
  MapPin, Search, SlidersHorizontal, ArrowUpRight,
  Users, BedDouble, Wallet, Building2,ArrowRight
} from "lucide-react";

type Room = {
  type: string;
  sharing: string;
  price: number;
  panorama: string;
};

type Property = {
  id: number;
  name: string;
  city: string;
  area: string;
  gender: string;
  image: string;
  rooms: Room[];
};

const properties: Property[] = [
  {
    id: 1,
    name: "Aasha Residence 01",
    city: "Delhi",
    area: "Janakpuri",
    gender: "Boys",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    rooms: [
      { type: "Single sharing", sharing: "Single", price: 16000, panorama: "demo" },
      { type: "Double sharing", sharing: "Double", price: 11000, panorama: "demo" },
      { type: "Triple sharing", sharing: "Triple", price: 8500, panorama: "demo" },
    ],
  },
  {
    id: 2,
    name: "Aasha Residence 02",
    city: "Delhi",
    area: "Janakpuri",
    gender: "Girls",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
    rooms: [
      { type: "Single sharing", sharing: "Single", price: 17000, panorama: "demo" },
      { type: "Double sharing", sharing: "Double", price: 12000, panorama: "demo" },
    ],
  },
  {
    id: 3,
    name: "Aasha Residence 03",
    city: "Delhi",
    area: "Janakpuri",
    gender: "Boys",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    rooms: [
      { type: "Double sharing", sharing: "Double", price: 10500, panorama: "demo" },
      { type: "Triple sharing", sharing: "Triple", price: 8000, panorama: "demo" },
    ],
  },
  {
    id: 4,
    name: "Aasha Residence 04",
    city: "Delhi",
    area: "Dwarka",
    gender: "Girls",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    rooms: [
      { type: "Single sharing", sharing: "Single", price: 15500, panorama: "demo" },
      { type: "Double sharing", sharing: "Double", price: 10500, panorama: "demo" },
    ],
  },
];

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function RoomFinder({
  onTour,
  onEnquire,
}: {
  onTour: (property: string) => void;
  onEnquire: (property: string) => void;
}) {
  const [city, setCity] = useState("Delhi");
  const [area, setArea] = useState("All areas");
  const [gender, setGender] = useState("Any");
  const [sharing, setSharing] = useState("Any");
  const [budget, setBudget] = useState("Any");
  const [search, setSearch] = useState("");

  const areas = useMemo(
    () => ["All areas", ...Array.from(new Set(
      properties.filter(p => p.city === city).map(p => p.area)
    ))],
    [city]
  );

  const results = properties.filter(property => {
    const matchesCity = property.city === city;
    const matchesArea = area === "All areas" || property.area === area;
    const matchesGender = gender === "Any" || property.gender === gender;
    const matchesSearch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.area.toLowerCase().includes(search.toLowerCase());

    const matchingRooms = property.rooms.filter(room => {
      const matchesSharing = sharing === "Any" || room.sharing === sharing;
      const matchesBudget =
        budget === "Any" ||
        (budget === "Below ₹10,000" && room.price < 10000) ||
        (budget === "₹10,000 – ₹15,000" && room.price >= 10000 && room.price <= 15000) ||
        (budget === "Above ₹15,000" && room.price > 15000);

      return matchesSharing && matchesBudget;
    });

    return matchesCity && matchesArea && matchesGender && matchesSearch && matchingRooms.length > 0;
  }).map(property => ({
    ...property,
    visibleRooms: property.rooms.filter(room => {
      const matchesSharing = sharing === "Any" || room.sharing === sharing;
      const matchesBudget =
        budget === "Any" ||
        (budget === "Below ₹10,000" && room.price < 10000) ||
        (budget === "₹10,000 – ₹15,000" && room.price >= 10000 && room.price <= 15000) ||
        (budget === "Above ₹15,000" && room.price > 15000);
      return matchesSharing && matchesBudget;
    }),
  }));

  return (
    <section className="room-finder" id="room-finder">
      <div className="rf-heading">
        <div>
          <span className="rf-eyebrow">DISCOVER YOUR NEXT ADDRESS / 02</span>
          <h2>Find your <em>space.</em></h2>
          <p>Different hostels. Different rooms. One place to find your fit.</p>
        </div>
        <div className="rf-heading-mark">A.</div>
      </div>

      <div className="rf-search-panel">
        <div className="rf-search-top">
          <div>
            <span className="rf-search-kicker">AASHA ROOM FINDER</span>
            <h3>Where would you like to stay?</h3>
          </div>
          <SlidersHorizontal size={21}/>
        </div>

        <div className="rf-search-grid">
          <label className="rf-field">
            <span><MapPin size={14}/> CITY</span>
            <select value={city} onChange={e => {
              setCity(e.target.value);
              setArea("All areas");
            }}>
              <option>Delhi</option>
            </select>
          </label>

          <label className="rf-field">
            <span><Building2 size={14}/> AREA</span>
            <select value={area} onChange={e => setArea(e.target.value)}>
              {areas.map(a => <option key={a}>{a}</option>)}
            </select>
          </label>

          <label className="rf-field">
            <span><Users size={14}/> ACCOMMODATION</span>
            <select value={gender} onChange={e => setGender(e.target.value)}>
              <option value="Any">Boys & Girls</option>
              <option value="Boys">Boys hostel</option>
              <option value="Girls">Girls hostel</option>
            </select>
          </label>

          <label className="rf-field">
            <span><BedDouble size={14}/> ROOM SHARING</span>
            <select value={sharing} onChange={e => setSharing(e.target.value)}>
              <option value="Any">Any room type</option>
              <option value="Single">Single sharing</option>
              <option value="Double">Double sharing</option>
              <option value="Triple">Triple sharing</option>
            </select>
          </label>

          <label className="rf-field">
            <span><Wallet size={14}/> MONTHLY BUDGET</span>
            <select value={budget} onChange={e => setBudget(e.target.value)}>
              <option value="Any">Any budget</option>
              <option>Below ₹10,000</option>
              <option>₹10,000 – ₹15,000</option>
              <option>Above ₹15,000</option>
            </select>
          </label>

          <label className="rf-field">
            <span><Search size={14}/> SEARCH PROPERTY</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search hostel or area"
            />
          </label>
        </div>

        <div className="rf-search-bottom">
          <span>Explore sample properties and room options</span>
          <button onClick={() => {
            setArea("All areas");
            setGender("Any");
            setSharing("Any");
            setBudget("Any");
            setSearch("");
          }}>
            RESET FILTERS ↺
          </button>
        </div>
      </div>

      <div className="rf-results-heading">
        <div>
          <span className="rf-eyebrow">YOUR SEARCH RESULTS</span>
          <h3>{results.length} properties <span>to explore</span></h3>
        </div>
        <span className="rf-demo-tag">SAMPLE DATA</span>
      </div>

      {results.length === 0 ? (
        <div className="rf-empty">
          <Search size={30}/>
          <h3>No matching rooms found</h3>
          <p>Try changing your filters to explore other options.</p>
          <button onClick={() => {
            setArea("All areas");
            setGender("Any");
            setSharing("Any");
            setBudget("Any");
            setSearch("");
          }}>Clear all filters</button>
        </div>
      ) : (
        <div className="rf-property-list">
          {results.map(property => (
            <article className="rf-property-card" key={property.id}>
              <div className="rf-property-image">
                <img src={property.image} alt="Illustrative hostel interior"/>
                <span className="rf-property-number">PROPERTY / 0{property.id}</span>
              </div>

              <div className="rf-property-details">
                <div className="rf-property-location">
                  <MapPin size={13}/> {property.area}, {property.city}
                </div>
                <h4>{property.name}</h4>
                <span className="rf-gender-tag">{property.gender.toUpperCase()} ACCOMMODATION</span>

                <div className="rf-room-options">
                  {property.visibleRooms.map(room => (
                    <div className="rf-room-row" key={room.type}>
                      <div>
                        <strong>{room.type}</strong>
                        <span>Sample monthly price</span>
                      </div>
                      <div className="rf-room-price">
                        <strong>{formatPrice(room.price)}</strong>
                        <span>/ month</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rf-property-actions">
                 <button
  className="rf-tour-button"
  onClick={() => onTour(property.name)}
>
  EXPLORE 360° TOUR <ArrowUpRight size={16}/>
</button>
                  <button
  className="rf-enquire-button"
  onClick={() => onEnquire(property.name)}
>
  ENQUIRE <ArrowRight size={15}/>
</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="rf-disclaimer">
        All properties, room options and prices shown are illustrative demonstration data,
        not verified Aasha inventory or live availability.
      </p>
    </section>
  );
}
