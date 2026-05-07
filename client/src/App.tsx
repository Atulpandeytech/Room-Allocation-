import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Heart,
  Home,
  MapPin,
  Menu,
  Mountain,
  Search,
  ShieldCheck,
  Star,
  Sunrise,
  Waves,
  Wifi,
  X,
} from 'lucide-react';

type Property = {
  id: number;
  title: string;
  location: string;
  city: string;
  country: string;
  price: number;
  rating: number;
  reviews: number;
  type: string;
  guests: number;
  beds: number;
  baths: number;
  featured: boolean;
  image: string;
  tags: string[];
  host: string;
  description: string;
  amenities: string[];
};

const seedProperties: Property[] = [
  {
    id: 1,
    title: 'Glasshouse retreat with alpine views',
    location: 'Whistler',
    city: 'Whistler',
    country: 'Canada',
    price: 286,
    rating: 4.96,
    reviews: 128,
    type: 'Cabin',
    guests: 4,
    beds: 2,
    baths: 1,
    featured: true,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    tags: ['Mountain view', 'Hot tub', 'Fast Wi-Fi'],
    host: 'Mina',
    description: 'A warm, light-filled cabin with a panoramic deck, quiet work corner, and sauna access after ski days.',
    amenities: ['Wifi', 'Kitchen', 'Parking', 'Sauna'],
  },
  {
    id: 2,
    title: 'Minimal loft above the design district',
    location: 'Amsterdam',
    city: 'Amsterdam',
    country: 'Netherlands',
    price: 214,
    rating: 4.91,
    reviews: 87,
    type: 'Loft',
    guests: 2,
    beds: 1,
    baths: 1,
    featured: false,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    tags: ['Central', 'Studio desk', 'Bike friendly'],
    host: 'Noah',
    description: 'An urban hideaway with bold architecture, skylight brightness, and a walkable city-center location.',
    amenities: ['Wifi', 'Workspace', 'Elevator', 'Self check-in'],
  },
  {
    id: 3,
    title: 'Coastal suite with private plunge pool',
    location: 'Tulum',
    city: 'Tulum',
    country: 'Mexico',
    price: 352,
    rating: 4.98,
    reviews: 173,
    type: 'Villa',
    guests: 6,
    beds: 3,
    baths: 2,
    featured: true,
    image: 'https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Pool', 'Beach access', 'Chef ready'],
    host: 'Elena',
    description: 'Palm-lined villa living with a private pool, chef kitchen, and quiet courtyard for slow mornings.',
    amenities: ['Pool', 'Kitchen', 'Air conditioning', 'Outdoor shower'],
  },
  {
    id: 4,
    title: 'Architect cabin on a forest edge',
    location: 'Bend',
    city: 'Bend',
    country: 'United States',
    price: 198,
    rating: 4.88,
    reviews: 64,
    type: 'Cabin',
    guests: 3,
    beds: 2,
    baths: 1,
    featured: false,
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80',
    tags: ['Firepit', 'Trail access', 'Pet friendly'],
    host: 'Ari',
    description: 'A compact escape wrapped in pines, built for weekend resets and easy trail access.',
    amenities: ['Fireplace', 'Pets allowed', 'Parking', 'Heating'],
  },
  {
    id: 5,
    title: 'Skyline apartment for long stays',
    location: 'Dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    price: 421,
    rating: 4.95,
    reviews: 142,
    type: 'Apartment',
    guests: 5,
    beds: 3,
    baths: 2,
    featured: true,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    tags: ['High floor', 'Gym', 'Monthly discount'],
    host: 'Samir',
    description: 'Designed for longer city stays with a high-floor view, fast internet, and generous lounge space.',
    amenities: ['Wifi', 'Pool', 'Gym', 'Washer'],
  },
  {
    id: 6,
    title: 'Seaside cottage with sunrise deck',
    location: 'Auckland',
    city: 'Auckland',
    country: 'New Zealand',
    price: 229,
    rating: 4.9,
    reviews: 91,
    type: 'Cottage',
    guests: 4,
    beds: 2,
    baths: 1,
    featured: false,
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    tags: ['Ocean view', 'Kayaks', 'Quiet bay'],
    host: 'Lina',
    description: 'A calm coastal stay with soft light in the morning and direct access to the water at dusk.',
    amenities: ['Kitchen', 'Wifi', 'Kayaks', 'Balcony'],
  },
];

const filters = ['All', 'Cabin', 'Villa', 'Apartment', 'Loft', 'Cottage'];

const heroStats = [
  { label: 'verified stays', value: '12k+' },
  { label: 'guest rating', value: '4.9/5' },
  { label: 'cities covered', value: '280+' },
];

const searchPills = ['Mountain', 'Beach', 'City', 'Cabin', 'Monthly'];

function App() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [properties, setProperties] = useState<Property[]>(seedProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(seedProperties[0]);
  const [favorites, setFavorites] = useState<number[]>([1, 3]);

  useEffect(() => {
    let ignore = false;

    const loadProperties = async () => {
      try {
        const response = await fetch('/api/properties');

        if (!response.ok) {
          throw new Error('Failed to load properties');
        }

        const payload = (await response.json()) as { data: Property[] };

        if (!ignore && payload.data.length > 0) {
          setProperties(payload.data);
          setSelectedProperty((current) => current ?? payload.data[0]);
        }
      } catch {
        if (!ignore) {
          setProperties(seedProperties);
        }
      }
    };

    loadProperties();

    return () => {
      ignore = true;
    };
  }, []);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch = [property.title, property.location, property.type, property.tags.join(' ')]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesFilter = activeFilter === 'All' || property.type === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [query, activeFilter]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favorite) => favorite !== id) : [...current, id],
    );
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Home size={18} />
          </div>
          <div>
            <span className="brand-name">StayScape</span>
            <p>Airbnb-style rentals, designed for modern travel</p>
          </div>
        </div>
        <nav className="nav-links" aria-label="Primary">
          <a href="#explore">Explore</a>
          <a href="#hosting">Host</a>
          <a href="#bookings">Bookings</a>
        </nav>
        <button className="menu-button" type="button" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </header>

      <main>
        <section className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <Sunrise size={16} />
              New generation travel marketplace
            </div>
            <h1>Find stays that feel curated, not generic.</h1>
            <p className="hero-text">
              Search premium homes, manage bookings, and host your space in a beautifully designed MERN marketplace.
              This clone focuses on the experience travelers expect: search, trust, and style.
            </p>

            <div className="search-panel">
              <div className="search-row">
                <Search size={18} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search destinations, homes, or amenities"
                  aria-label="Search properties"
                />
                <button type="button" className="search-action">
                  Search
                </button>
              </div>
              <div className="pill-row" aria-label="Quick filters">
                {searchPills.map((pill) => (
                  <button key={pill} type="button" className="filter-pill" onClick={() => setQuery(pill)}>
                    {pill}
                  </button>
                ))}
              </div>
            </div>

            <div className="stats-row">
              {heroStats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-top">
              <span>Featured stay</span>
              <Heart size={18} className="accent-icon" />
            </div>
            <img src={selectedProperty?.image} alt={selectedProperty?.title} />
            <div className="hero-card-body">
              <div className="location-line">
                <MapPin size={16} />
                <span>
                  {selectedProperty?.city}, {selectedProperty?.country}
                </span>
              </div>
              <h2>{selectedProperty?.title}</h2>
              <p>{selectedProperty?.description}</p>
              <div className="price-line">
                <strong>${selectedProperty?.price}</strong>
                <span>per night</span>
              </div>
              <button type="button" className="primary-button" onClick={() => setSelectedProperty(properties[2])}>
                View luxury pick
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>

        <section className="section-header" id="explore">
          <div>
            <h3>Browse stays</h3>
            <p>Use filters to move between the most common home categories on the platform.</p>
          </div>
          <div className="filter-strip">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={filter === activeFilter ? 'segment active' : 'segment'}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        <section className="card-grid">
          {filteredProperties.map((property) => (
            <article className="listing-card" key={property.id} onClick={() => setSelectedProperty(property)}>
              <div className="image-wrap">
                <img src={property.image} alt={property.title} />
                <button
                  type="button"
                  className={favorites.includes(property.id) ? 'favorite active' : 'favorite'}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleFavorite(property.id);
                  }}
                  aria-label={`Toggle favorite for ${property.title}`}
                >
                  <Heart size={16} />
                </button>
                {property.featured && <span className="badge">Guest favorite</span>}
              </div>

              <div className="listing-body">
                <div className="listing-top">
                  <h4>{property.title}</h4>
                  <div className="rating">
                    <Star size={14} fill="currentColor" />
                    {property.rating}
                  </div>
                </div>
                <p className="meta-line">
                  <MapPin size={14} />
                  {property.location}
                </p>
                <div className="feature-line">
                  <span>
                    <BedDouble size={14} /> {property.beds} beds
                  </span>
                  <span>
                    <Bath size={14} /> {property.baths} baths
                  </span>
                  <span>
                    <Wifi size={14} /> Wifi
                  </span>
                </div>
                <div className="tag-row">
                  {property.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card-footer">
                  <strong>${property.price}</strong>
                  <span>night</span>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="dual-section" id="hosting">
          <div className="hosting-panel">
            <div className="panel-icon">
              <ShieldCheck size={18} />
            </div>
            <h3>Host dashboard</h3>
            <p>
              Track occupancy, update listings, and message guests from a simple dashboard built for revenue-aware hosts.
            </p>
            <ul>
              <li>Calendar-based availability</li>
              <li>Pricing rules and weekly discounts</li>
              <li>Identity verification for trust</li>
            </ul>
          </div>

          <div className="booking-panel" id="bookings">
            <div className="booking-header">
              <div>
                <span className="eyebrow subtle">Upcoming booking</span>
                <h3>{selectedProperty?.title}</h3>
              </div>
              <button className="icon-button" type="button" aria-label="Close booking card">
                <X size={16} />
              </button>
            </div>
            <div className="booking-grid">
              <div>
                <span>Stay dates</span>
                <strong>Aug 14 - Aug 19</strong>
              </div>
              <div>
                <span>Guests</span>
                <strong>{selectedProperty?.guests} guests</strong>
              </div>
              <div>
                <span>Host</span>
                <strong>{selectedProperty?.host}</strong>
              </div>
              <div>
                <span>Trip total</span>
                <strong>${(selectedProperty?.price ?? 0) * 5}</strong>
              </div>
            </div>
            <div className="booking-summary">
              <Mountain size={18} />
              <p>{selectedProperty?.description}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
