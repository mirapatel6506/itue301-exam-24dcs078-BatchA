
import { useEffect, useState } from 'react';
import { Package, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ParcelCard from '../components/ParcelCard';
import { api } from '../api';

export default function MyParcelsPage() {
  const { token, logout } = useAuth();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');
  const [cancelingId, setCancelingId] = useState('');

  useEffect(() => {
    async function loadParcels() {
      try {
        setLoading(true);
        setError('');

        const data = await api('/parcels/my', { token });
        setParcels(data);

      } catch (err) {
        if (err.status === 401) {
          logout();
        } else {
          setError('Unable to load your parcels. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    }

    loadParcels();
  }, [token]);

  async function cancel(trackingId) {
    const parcel = parcels.find(
      (p) => p.trackingId === trackingId
    );

    if (!parcel) return;

    try {
      setCancelingId(parcel._id);
      setError('');

      const updated = await api(
        `/parcels/${parcel._id}/cancel`,
        {
          token,
          method: 'PATCH'
        }
      );

      // Update the existing list without fetching again
      setParcels((list) =>
        list.map((p) =>
          p._id === parcel._id ? updated : p
        )
      );

    } catch (err) {
      if (err.status === 401) {
        logout();
      } else {
        setError(err.message);
      }
    } finally {
      setCancelingId('');
    }
  }

  const shown = parcels.filter(
    (p) => filter === 'All' || p.status === filter
  );

  const statuses = [
    'All',
    'booked',
    'in-transit',
    'out-for-delivery',
    'delivered',
    'cancelled'
  ];

  if (loading) {
    return (
      <div className="page-container">
        <p className="loading-message">Loading your parcels...</p>
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR SHIPMENTS</p>
          <h1>My Parcels</h1>
          <p className="page-subtitle">
            View and manage all your parcel bookings.
          </p>
        </div>

        <div className="heading-icon">
          <Package size={28} />
        </div>
      </div>

      <div className="parcel-toolbar">
        <div className="parcel-count">
          <Package size={19} />
          <span>{parcels.length} Total Parcels</span>
        </div>

        <div className="filter-control">
          <Search size={18} />
          <select
            aria-label="Filter by status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === 'All'
                  ? 'All Statuses'
                  : status.replaceAll('-', ' ')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="status-message" role="alert">
          {error}
        </p>
      )}

      {!error && shown.length === 0 && (
        <div className="empty-state">
          <Package size={42} />
          <h2>No parcels found</h2>
          <p>
            {filter === 'All'
              ? 'You have not booked any parcels yet.'
              : `No parcels with ${filter} status.`}
          </p>
        </div>
      )}

      <div className="parcel-grid">
        {shown.map((p) => (
          <div key={p._id} className="parcel-wrapper">
            <ParcelCard
              {...p}
              onCancel={cancel}
            />

            {cancelingId === p._id && (
              <p className="loading-message">
                Cancelling parcel...
              </p>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
