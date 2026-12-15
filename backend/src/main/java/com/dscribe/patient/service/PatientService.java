package com.dscribe.patient.service;

import com.dscribe.patient.dto.PatientRequest;
import com.dscribe.patient.dto.PatientResponse;
import com.dscribe.patient.entity.PatientStatus;

import java.util.List;

/**
 * Service contract for managing hospital patient admission records.
 */
public interface PatientService {

    PatientResponse createPatient(PatientRequest request);

    List<PatientResponse> getAllPatients(String search, String ward, String department, String doctor, PatientStatus status);

    PatientResponse getPatientById(Long id);

    PatientResponse updatePatient(Long id, PatientRequest request);

    void deletePatient(Long id);

    PatientResponse dischargePatient(Long id);

    java.util.Map<String, Long> getAdmissionStats();
}
