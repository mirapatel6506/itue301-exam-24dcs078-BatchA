
import { useEffect, useState } from 'react';
import { Package, MapPin, Weight, Truck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

export default function BookParcelPage() {
  const { token, logout } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [originHubId, setHub] = useState('');
  const [destinationCity, setCity] = useState('');
  const [weightKg, setWeight] = useState('');
  const [serviceType, setType] = useState('standard');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api('/hubs')
      .then(setHubs)
      .catch((e) => setMsg(e.message));
  }, []);

  // Calculate estimated charge while the user enters details
  const estimate =
    Number(weightKg) > 0
      ? Math.round(
          (50 + 20 * Number(weightKg)) *
            (serviceType === 'express' ? 1.5 : 1)
        )
      : '---';

  async function submit(e) {
    e.preventDefault();
    setMsg('');
    setLoading(true);

    try {
      const p = await api('/parcels', {
        token,
        method: 'POST',
        body: {
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType
        }
      });

      setMsg(`Parcel booked successfully! Tracking ID: ${p.trackingId}`);

      setHub('');
      setCity('');
      setWeight('');
      setType('standard');

    } catch (err) {
      if (err.status === 401) {
        logout();
      } else {
        setMsg(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">SWIFTPARCEL SERVICES</p>
          <h1>Book a Parcel</h1>
          <p className="page-subtitle">
            Send your parcel safely and track it every step of the way.
          </p>
        </div>

        <div className="heading-icon">
          <Package size={28} />
        </div>
      </div>

      <div className="booking-layout">
        <form className="booking-form content-card" onSubmit={submit}>
          <h2>Shipment Details</h2>
          <p className="form-description">
            Enter the details below to book your delivery.
          </p>

          <label className="form-label">
            <span><MapPin size={17} /> Origin Hub</span>
            <select
              required
              value={originHubId}
              onChange={(e) => setHub(e.target.value)}
            >
              <option value="">Select a hub</option>
              {hubs.map((h) => (
                <option
                  key={h._id}
                  value={h._id}
                  disabled={!h.isOperational}
                >
                  {h.name}
                  {!h.isOperational && ' (Closed)'}
                </option>
              ))}
            </select>
          </label>

          <label className="form-label">
            <span><MapPin size={17} /> Destination City</span>
            <input
              required
              type="text"
              placeholder="Enter destination city"
              value={destinationCity}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>

          <label className="form-label">
            <span><Weight size={17} /> Parcel Weight (kg)</span>
            <input
              required
              type="number"
              min="0.1"
              max="30"
              step="0.1"
              placeholder="Example: 2.5"
              value={weightKg}
              onChange={(e) => setWeight(e.target.value)}
            />
          </label>

          <label className="form-label">
            <span><Truck size={17} /> Delivery Service</span>
            <select
              value={serviceType}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="standard">Standard Delivery</option>
              <option value="express">Express Delivery</option>
            </select>
          </label>

          <div className="estimate-box">
            <div>
              <p>Estimated Delivery Charge</p>
              <small>
                {serviceType === 'express'
                  ? 'Express service · 1.5× charge'
                  : 'Standard service'}
              </small>
            </div>
            <h2>₹{estimate}</h2>
          </div>

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>

          {msg && (
            <p className="status-message" role="status">
              {msg}
            </p>
          )}
        </form>

        <div className="booking-info">
          <div className="info-icon">
            <Package size={30} />
          </div>
          <h2>Simple. Safe. Swift.</h2>
          <p>
            Book your parcel with SwiftParcel and get a unique tracking ID
            to follow your shipment.
          </p>

          <div className="info-divider" />

          <h3>Our Pricing</h3>
          <p>Base charge: ₹50</p>
          <p>Weight charge: ₹20 per kg</p>
          <p>Express service: 1.5× standard charge</p>
        </div>
      </div>
    </div>
  );
}
