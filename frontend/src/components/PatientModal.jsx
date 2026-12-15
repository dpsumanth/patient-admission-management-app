import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { STATUSES } from '../constants/hospitalOptions';
import { getTodayLocalISO, validateField, validatePatientForm } from '../utils/validation';

const createInitialState = (patient) => ({
  name: patient?.name || '',
  age: patient?.age !== undefined && patient?.age !== null ? String(patient.age) : '',
  gender: patient?.gender || '',
  ward: patient?.ward || '',
  department: patient?.department || '',
  doctor: patient?.doctor || '',
  admissionDate: patient?.admissionDate || getTodayLocalISO(),
  status: patient?.status || 'Admitted',
});

export default function PatientModal({
  isOpen,
  patient,
  options,
  onClose,
  onSubmit,
  submitting,
}) {
  const isEditMode = Boolean(patient);
  const [formData, setFormData] = useState(() => createInitialState(patient));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setFormData(createInitialState(patient));
      setErrors({});
      setServerError('');
    }
  }, [isOpen, patient]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const todayISO = getTodayLocalISO();

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setServerError('');
    if (errors[field]) {
      const nextErr = validateField(field, value, options);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field) => {
    const err = validateField(field, formData[field], options);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validatePatientForm(formData, options);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: formData.name.trim(),
      age: Number(formData.age),
      gender: formData.gender,
      ward: formData.ward,
      department: formData.department,
      doctor: formData.doctor,
      admissionDate: formData.admissionDate,
      status: isEditMode ? formData.status : 'Admitted',
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      }
      setServerError(err.message || 'Unable to save patient record');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="patient-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div className="modal-card modal-card--lg">
        <div className="modal-header">
          <div>
            <h2 id="patient-modal-title">
              {isEditMode ? 'Edit Patient Record' : 'Admit New Patient'}
            </h2>
            <p className="modal-subtitle">
              {isEditMode
                ? 'Update patient admission details below.'
                : 'Fill in all required details to register a patient admission.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Close modal"
            onClick={onClose}
            disabled={submitting}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="modal-form">
          {serverError && (
            <div className="form-alert" role="alert">
              {serverError}
            </div>
          )}

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="patient-name">
                Patient Name <span className="req">*</span>
              </label>
              <input
                id="patient-name"
                type="text"
                placeholder="e.g. Rahul"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                className={errors.name ? 'input-error' : ''}
                disabled={submitting}
                autoFocus
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="patient-age">
                Age <span className="req">*</span>
              </label>
              <input
                id="patient-age"
                type="number"
                min="0"
                max="120"
                step="1"
                placeholder="0 - 120"
                value={formData.age}
                onChange={(e) => handleChange('age', e.target.value)}
                onBlur={() => handleBlur('age')}
                className={errors.age ? 'input-error' : ''}
                disabled={submitting}
              />
              {errors.age && <span className="field-error">{errors.age}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="patient-gender">
                Gender <span className="req">*</span>
              </label>
              <select
                id="patient-gender"
                value={formData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                onBlur={() => handleBlur('gender')}
                className={errors.gender ? 'input-error' : ''}
                disabled={submitting}
              >
                <option value="">Select Gender</option>
                {options.genders.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              {errors.gender && <span className="field-error">{errors.gender}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="patient-ward">
                Ward <span className="req">*</span>
              </label>
              <select
                id="patient-ward"
                value={formData.ward}
                onChange={(e) => handleChange('ward', e.target.value)}
                onBlur={() => handleBlur('ward')}
                className={errors.ward ? 'input-error' : ''}
                disabled={submitting}
              >
                <option value="">Select Ward</option>
                {options.wards.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
              {errors.ward && <span className="field-error">{errors.ward}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="patient-department">
                Department <span className="req">*</span>
              </label>
              <select
                id="patient-department"
                value={formData.department}
                onChange={(e) => handleChange('department', e.target.value)}
                onBlur={() => handleBlur('department')}
                className={errors.department ? 'input-error' : ''}
                disabled={submitting}
              >
                <option value="">Select Department</option>
                {options.departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && <span className="field-error">{errors.department}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="patient-doctor">
                Doctor <span className="req">*</span>
              </label>
              <select
                id="patient-doctor"
                value={formData.doctor}
                onChange={(e) => handleChange('doctor', e.target.value)}
                onBlur={() => handleBlur('doctor')}
                className={errors.doctor ? 'input-error' : ''}
                disabled={submitting}
              >
                <option value="">Select Doctor</option>
                {options.doctors.map((doc) => (
                  <option key={doc} value={doc}>
                    {doc}
                  </option>
                ))}
              </select>
              {errors.doctor && <span className="field-error">{errors.doctor}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="patient-admission-date">
                Admission Date <span className="req">*</span>
              </label>
              <input
                id="patient-admission-date"
                type="date"
                max={todayISO}
                value={formData.admissionDate}
                onChange={(e) => handleChange('admissionDate', e.target.value)}
                onBlur={() => handleBlur('admissionDate')}
                className={errors.admissionDate ? 'input-error' : ''}
                disabled={submitting}
              />
              {errors.admissionDate && (
                <span className="field-error">{errors.admissionDate}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="patient-status">Status</label>
              {isEditMode ? (
                <select
                  id="patient-status"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  disabled={submitting}
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="patient-status"
                  type="text"
                  value="Admitted"
                  disabled
                  readOnly
                />
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? 'Saving...'
                : isEditMode
                ? 'Save Changes'
                : 'Admit Patient'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
