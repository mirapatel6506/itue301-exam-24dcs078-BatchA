
import { Package, Truck, CheckCircle } from 'lucide-react';

export default function AgentPanel() {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">DELIVERY MANAGEMENT</p>
          <h1>Agent Dashboard</h1>
          <p className="page-subtitle">
            Manage parcel deliveries and update shipment status.
          </p>
        </div>
        <div className="heading-icon">
          <Truck size={28} />
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <Package size={25} />
          <h3>Assigned Parcels</h3>
          <p>0</p>
        </div>

        <div className="stat-card">
          <Truck size={25} />
          <h3>In Transit</h3>
          <p>0</p>
        </div>

        <div className="stat-card">
          <CheckCircle size={25} />
          <h3>Delivered</h3>
          <p>0</p>
        </div>
      </div>

      <div className="content-card">
        <h2>Parcel Management</h2>
        <p>
          Parcel status updates and delivery management will appear here.
        </p>
      </div>
    </div>
  );
}
