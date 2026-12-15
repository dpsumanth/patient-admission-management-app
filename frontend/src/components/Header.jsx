import { Hospital, UserPlus } from 'lucide-react';

export default function Header({ onAddClick }) {
  return (
    <header className="app-header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <Hospital size={24} />
          </div>
          <div>
            <h1>Patient Admission Management</h1>
            <p>Hospital Ward &amp; Patient Registry System</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          <UserPlus size={18} />
          <span>Add Patient</span>
        </button>
      </div>
    </header>
  );
}
