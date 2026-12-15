import { DEPARTMENTS, DOCTORS, GENDERS, STATUSES, WARDS } from '../constants/hospitalOptions';

const LETTERS_ONLY_REGEX = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

/**
 * Returns today's local date in YYYY-MM-DD format for date input max bounds and validation.
 */
export function getTodayLocalISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats an ISO YYYY-MM-DD date string into DD-MM-YYYY for display.
 */
export function formatDisplayDate(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '-';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

/**
 * Validates a single form field and returns an error message or empty string.
 */
export function validateField(name, value, options = {}) {
  const genders = options.genders || GENDERS;
  const wards = options.wards || WARDS;
  const departments = options.departments || DEPARTMENTS;
  const doctors = options.doctors || DOCTORS;

  switch (name) {
    case 'name': {
      const trimmed = typeof value === 'string' ? value.trim() : '';
      if (!trimmed) return 'Patient name is required';
      if (trimmed.length > 100) return 'Patient name must not exceed 100 characters';
      if (!LETTERS_ONLY_REGEX.test(trimmed)) return 'Patient name must contain letters only';
      return '';
    }
    case 'age': {
      if (value === '' || value === null || value === undefined) return 'Age is required';
      const str = String(value).trim();
      if (!/^-?\d+$/.test(str)) return 'Age must be a whole number between 0 and 120';
      const num = Number(str);
      if (num < 0 || num > 120) return 'Age must be between 0 and 120';
      return '';
    }
    case 'gender': {
      if (!value || !genders.includes(value)) return 'Please select a valid gender';
      return '';
    }
    case 'ward': {
      if (!value || !wards.includes(value)) return 'Please select a valid ward';
      return '';
    }
    case 'department': {
      if (!value || !departments.includes(value)) return 'Please select a valid department';
      return '';
    }
    case 'doctor': {
      if (!value || !doctors.includes(value)) return 'Please select a valid doctor';
      return '';
    }
    case 'admissionDate': {
      if (!value) return 'Admission date is required';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Admission date must be a valid date';
      if (value > getTodayLocalISO()) return 'Admission date cannot be a future date';
      return '';
    }
    case 'status': {
      if (value && !STATUSES.includes(value)) return 'Invalid status selected';
      return '';
    }
    default:
      return '';
  }
}

/**
 * Validates all patient form fields and returns a map of field errors.
 */
export function validatePatientForm(values, options = {}) {
  const fields = ['name', 'age', 'gender', 'ward', 'department', 'doctor', 'admissionDate'];
  const errors = {};

  for (const field of fields) {
    const error = validateField(field, values[field], options);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
