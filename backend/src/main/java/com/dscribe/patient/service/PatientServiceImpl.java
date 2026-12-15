package com.dscribe.patient.service;

import com.dscribe.patient.config.HospitalOptions;
import com.dscribe.patient.dto.PatientRequest;
import com.dscribe.patient.dto.PatientResponse;
import com.dscribe.patient.entity.Patient;
import com.dscribe.patient.entity.PatientStatus;
import com.dscribe.patient.exception.ResourceNotFoundException;
import com.dscribe.patient.repository.PatientRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

/**
 * Implements patient admission CRUD, search/filtering, and discharge business logic.
 */
@Service
@Transactional
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;

    public PatientServiceImpl(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    @Override
    public PatientResponse createPatient(PatientRequest request) {
        Patient patient = new Patient();
        applyRequest(patient, request, true);
        Patient saved = patientRepository.save(patient);
        return PatientResponse.fromEntity(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PatientResponse> getAllPatients(
            String search,
            String ward,
            String department,
            String doctor,
            PatientStatus status
    ) {
        List<Patient> patients = patientRepository.findByFilters(
                normalizeFilter(search),
                normalizeFilter(ward),
                normalizeFilter(department),
                normalizeFilter(doctor),
                status
        );
        return patients.stream()
                .map(PatientResponse::fromEntity)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PatientResponse getPatientById(Long id) {
        return PatientResponse.fromEntity(findOrThrow(id));
    }

    @Override
    public PatientResponse updatePatient(Long id, PatientRequest request) {
        Patient patient = findOrThrow(id);
        applyRequest(patient, request, false);
        Patient updated = patientRepository.save(patient);
        return PatientResponse.fromEntity(updated);
    }

    @Override
    public void deletePatient(Long id) {
        Patient patient = findOrThrow(id);
        patientRepository.delete(patient);
    }

    @Override
    public PatientResponse dischargePatient(Long id) {
        Patient patient = findOrThrow(id);
        patient.setStatus(PatientStatus.DISCHARGED);
        Patient updated = patientRepository.save(patient);
        return PatientResponse.fromEntity(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> getAdmissionStats() {
        long total = patientRepository.count();
        long admitted = patientRepository.countByStatus(PatientStatus.ADMITTED);
        long discharged = patientRepository.countByStatus(PatientStatus.DISCHARGED);
        return Map.of(
                "total", total,
                "admitted", admitted,
                "discharged", discharged
        );
    }

    private Patient findOrThrow(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + id));
    }

    private void applyRequest(Patient patient, PatientRequest request, boolean isCreate) {
        // Collapse multiple internal spaces so stored names remain consistently formatted.
        String normalizedName = request.getName().trim().replaceAll("\\s+", " ");
        patient.setName(normalizedName);
        patient.setAge(request.getAge());
        patient.setGender(matchCanonicalOption(request.getGender(), HospitalOptions.GENDERS));
        patient.setWard(matchCanonicalOption(request.getWard(), HospitalOptions.WARDS));
        patient.setDepartment(matchCanonicalOption(request.getDepartment(), HospitalOptions.DEPARTMENTS));
        patient.setDoctor(matchCanonicalOption(request.getDoctor(), HospitalOptions.DOCTORS));
        patient.setAdmissionDate(request.getAdmissionDate());

        if (request.getStatus() != null) {
            patient.setStatus(request.getStatus());
        } else if (isCreate) {
            patient.setStatus(PatientStatus.ADMITTED);
        }
    }

    private String matchCanonicalOption(String input, List<String> allowed) {
        String trimmed = input.trim();
        return allowed.stream()
                .filter(option -> option.equalsIgnoreCase(trimmed))
                .findFirst()
                .orElse(trimmed);
    }

    private String normalizeFilter(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
