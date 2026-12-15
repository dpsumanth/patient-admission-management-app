import { useCallback, useEffect, useState } from 'react';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import FilterBar from './components/FilterBar';
import Header from './components/Header';
import PatientModal from './components/PatientModal';
import PatientTable from './components/PatientTable';
import StatsCards from './components/StatsCards';
import Toast from './components/Toast';
import {
  DEPARTMENTS,
  DOCTORS,
  GENDERS,
  WARDS,
} from './constants/hospitalOptions';
import {
  createPatient,
  deletePatient,
  dischargePatient,
  fetchAdmissionStats,
  fetchHospitalOptions,
  fetchPatients,
  updatePatient,
} from './services/patientService';

const DEFAULT_OPTIONS = {
  genders: GENDERS,
  wards: WARDS,
  departments: DEPARTMENTS,
  doctors: DOCTORS,
};

const INITIAL_FILTERS = {
  search: '',
  ward: '',
  department: '',
  doctor: '',
  status: '',
};

export default function App() {
  const [patients, setPatients] = useState([]);
  const [stats, setStats] = useState({ total: 0, admitted: 0, discharged: 0 });
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deletingPatient, setDeletingPatient] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadStats = useCallback(async () => {
    try {
      const data = await fetchAdmissionStats();
      setStats({
        total: data.total ?? 0,
        admitted: data.admitted ?? 0,
        discharged: data.discharged ?? 0,
      });
    } catch {
      // Stats failure should not block the patient table if patients loaded.
    }
  }, []);

  const loadPatients = useCallback(async (activeFilters) => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await fetchPatients(activeFilters);
      setPatients(Array.isArray(data) ? data : []);
    } catch (err) {
      setLoadError(
        err.message || 'Unable to connect to the backend server. Please ensure Spring Boot and MySQL are running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHospitalOptions()
      .then((data) => {
        if (data && data.wards && data.departments && data.doctors) {
          setOptions({
            genders: data.genders || GENDERS,
            wards: data.wards,
            departments: data.departments,
            doctors: data.doctors,
          });
        }
      })
      .catch(() => {
        // Fallback to built-in default options.
      });
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadPatients(filters);
    }, 180);
    return () => clearTimeout(timer);
  }, [filters, loadPatients]);

  const refreshData = useCallback(async () => {
    await Promise.all([loadPatients(filters), loadStats()]);
  }, [filters, loadPatients, loadStats]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleOpenAdd = () => {
    setEditingPatient(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (patient) => {
    setEditingPatient(patient);
    setModalOpen(true);
  };

  const handleSavePatient = async (payload) => {
    setSubmitting(true);
    try {
      if (editingPatient) {
        await updatePatient(editingPatient.id, payload);
        showToast(`Updated ${payload.name}'s record`);
      } else {
        await createPatient(payload);
        showToast(`Admitted ${payload.name} successfully`);
      }
      setModalOpen(false);
      setEditingPatient(null);
      await refreshData();
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async (id) => {
    setDeleting(true);
    try {
      const name = deletingPatient?.name || 'Patient';
      await deletePatient(id);
      setDeletingPatient(null);
      showToast(`Deleted ${name}'s record`);
      await refreshData();
    } catch (err) {
      showToast(err.message || 'Failed to delete patient record', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleDischarge = async (patient) => {
    setBusyId(patient.id);
    try {
      await dischargePatient(patient.id);
      showToast(`${patient.name} marked as Discharged`);
      await refreshData();
    } catch (err) {
      showToast(err.message || 'Failed to discharge patient', 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="app-shell">
      <Header onAddClick={handleOpenAdd} />

      <main className="container main-content">
        <StatsCards stats={stats} />

        <FilterBar
          filters={filters}
          options={options}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        {loadError ? (
          <section className="panel error-banner" role="alert">
            <div>
              <strong>Connection Issue</strong>
              <p>{loadError}</p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={refreshData}
            >
              Retry
            </button>
          </section>
        ) : (
          <PatientTable
            patients={patients}
            loading={loading}
            onEdit={handleOpenEdit}
            onDeleteRequest={setDeletingPatient}
            onDischarge={handleDischarge}
            busyId={busyId}
          />
        )}
      </main>

      <PatientModal
        isOpen={modalOpen}
        patient={editingPatient}
        options={options}
        onClose={() => {
          if (!submitting) {
            setModalOpen(false);
            setEditingPatient(null);
          }
        }}
        onSubmit={handleSavePatient}
        submitting={submitting}
      />

      <DeleteConfirmModal
        patient={deletingPatient}
        deleting={deleting}
        onCancel={() => {
          if (!deleting) setDeletingPatient(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
