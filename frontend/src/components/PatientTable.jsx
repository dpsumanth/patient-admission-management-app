import { CheckSquare, Edit3, Trash2, UserX } from 'lucide-react';
import { formatDisplayDate } from '../utils/validation';

export default function PatientTable({
  patients,
  loading,
  onEdit,
  onDeleteRequest,
  onDischarge,
  busyId,
}) {
  if (loading) {
    return (
      <section className="panel table-panel">
        <div className="empty-state">
          <div className="spinner" aria-hidden="true" />
          <p>Loading patient records...</p>
        </div>
      </section>
    );
  }

  if (patients.length === 0) {
    return (
      <section className="panel table-panel">
        <div className="empty-state">
          <UserX size={36} className="empty-icon" />
          <h3>No patient records found</h3>
          <p>Try adjusting your search or filter criteria, or admit a new patient.</p>
        </div>
      </section>
    );
  }

  const renderActions = (patient) => {
    const isAdmitted = patient.status === 'Admitted';
    const isBusy = busyId === patient.id;

    return (
      <div className="action-group">
        <button
          type="button"
          className="btn btn-outline btn-xs"
          onClick={() => onEdit(patient)}
          disabled={isBusy}
          title="Edit patient"
        >
          <Edit3 size={14} />
          <span>Edit</span>
        </button>

        {isAdmitted && (
          <button
            type="button"
            className="btn btn-success btn-xs"
            onClick={() => onDischarge(patient)}
            disabled={isBusy}
            title="Mark as Discharged"
          >
            <CheckSquare size={14} />
            <span>{isBusy ? 'Updating...' : 'Discharge'}</span>
          </button>
        )}

        <button
          type="button"
          className="btn btn-danger-outline btn-xs"
          onClick={() => onDeleteRequest(patient)}
          disabled={isBusy}
          title="Delete patient"
        >
          <Trash2 size={14} />
          <span>Delete</span>
        </button>
      </div>
    );
  };

  return (
    <section className="panel table-panel" aria-label="Patient records">
      <div className="table-header-bar">
        <h2>Patient Records</h2>
        <span className="record-count">
          {patients.length} {patients.length === 1 ? 'patient' : 'patients'}
        </span>
      </div>

      {/* Desktop and Tablet Table */}
      <div className="table-responsive">
        <table className="patient-table">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Ward</th>
              <th>Department</th>
              <th>Doctor</th>
              <th>Admission Date</th>
              <th>Status</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => {
              const isAdmitted = patient.status === 'Admitted';
              return (
                <tr key={patient.id}>
                  <td className="patient-name-cell">{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.ward}</td>
                  <td>{patient.department}</td>
                  <td>{patient.doctor}</td>
                  <td>{formatDisplayDate(patient.admissionDate)}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        isAdmitted ? 'status-badge--admitted' : 'status-badge--discharged'
                      }`}
                    >
                      {patient.status}
                    </span>
                  </td>
                  <td className="actions-col">{renderActions(patient)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <div className="mobile-card-list">
        {patients.map((patient) => {
          const isAdmitted = patient.status === 'Admitted';
          return (
            <article key={patient.id} className="patient-mobile-card">
              <div className="mobile-card-top">
                <div>
                  <h3>{patient.name}</h3>
                  <p className="mobile-subtext">
                    {patient.age} yrs &bull; {patient.gender}
                  </p>
                </div>
                <span
                  className={`status-badge ${
                    isAdmitted ? 'status-badge--admitted' : 'status-badge--discharged'
                  }`}
                >
                  {patient.status}
                </span>
              </div>

              <dl className="mobile-details-grid">
                <div>
                  <dt>Ward</dt>
                  <dd>{patient.ward}</dd>
                </div>
                <div>
                  <dt>Department</dt>
                  <dd>{patient.department}</dd>
                </div>
                <div>
                  <dt>Doctor</dt>
                  <dd>{patient.doctor}</dd>
                </div>
                <div>
                  <dt>Admitted On</dt>
                  <dd>{formatDisplayDate(patient.admissionDate)}</dd>
                </div>
              </dl>

              <div className="mobile-card-actions">{renderActions(patient)}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
