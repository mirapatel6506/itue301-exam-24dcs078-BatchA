
import { Package, MapPin, Weight, IndianRupee, XCircle } from 'lucide-react';

const STATUS_COLORS = {
  booked: '#526987',
  'in-transit': '#B97983',
  'out-for-delivery': '#8172A9',
  delivered: '#287C78',
  cancelled: '#777777',
};

const STATUS_LABELS = {
  booked: 'Booked',
  'in-transit': 'In Transit',
  'out-for-delivery': 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div className="parcel-icon">
          <Package size={23} />
        </div>

        <div className="parcel-tracking">
          <span className="tracking-label">TRACKING ID</span>
          <h3>{trackingId}</h3>
        </div>

        <span
          className="status-pill"
          style={{
            backgroundColor: `${STATUS_COLORS[status] || '#777777'}20`,
            color: STATUS_COLORS[status] || '#777777',
          }}
        >
          {STATUS_LABELS[status] || status}
        </span>
      </div>

      <div className="parcel-card-details">
        <div className="parcel-detail">
          <MapPin size={18} />
          <div>
            <span>Destination</span>
            <strong>{destinationCity}</strong>
          </div>
        </div>

        <div className="parcel-detail">
          <Weight size={18} />
          <div>
            <span>Weight</span>
            <strong>{weightKg} kg</strong>
          </div>
        </div>

        <div className="parcel-detail">
          <IndianRupee size={18} />
          <div>
            <span>Delivery Charge</span>
            <strong>₹{charge}</strong>
          </div>
        </div>
      </div>

      <div className="parcel-card-footer">
        <div>
          <span className="service-label">SERVICE TYPE</span>
          <strong>{serviceType}</strong>
          {serviceType === 'express' && (
            <span className="express-tag">EXPRESS</span>
          )}
        </div>

        {status === 'booked' && (
          <button
            className="cancel-btn"
            onClick={() => onCancel(trackingId)}
          >
            <XCircle size={16} />
            Cancel Parcel
          </button>
        )}
      </div>
    </article>
  );
}
