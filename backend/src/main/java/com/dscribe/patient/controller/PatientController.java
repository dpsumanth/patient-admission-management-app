package com.dscribe.patient.controller;

import com.dscribe.patient.config.HospitalOptions;
import com.dscribe.patient.dto.PatientRequest;
import com.dscribe.patient.dto.PatientResponse;
import com.dscribe.patient.entity.PatientStatus;
import com.dscribe.patient.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * REST controller exposing endpoints for patient admission CRUD, search, filtering, and discharge.
 */
@RestController
@RequestMapping("/api")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP"));
    }

    @GetMapping("/patients/options")
    public ResponseEntity<Map<String, List<String>>> getHospitalOptions() {
        return ResponseEntity.ok(Map.of(
                "genders", HospitalOptions.GENDERS,
                "wards", HospitalOptions.WARDS,
                "departments", HospitalOptions.DEPARTMENTS,
                "doctors", HospitalOptions.DOCTORS
        ));
    }

    @GetMapping("/patients/stats")
    public ResponseEntity<Map<String, Long>> getAdmissionStats() {
        return ResponseEntity.ok(patientService.getAdmissionStats());
    }

    @PostMapping("/patients")
    public ResponseEntity<PatientResponse> createPatient(@Valid @RequestBody PatientRequest request) {
        PatientResponse created = patientService.createPatient(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/patients")
    public ResponseEntity<List<PatientResponse>> getAllPatients(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String ward,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String doctor,
            @RequestParam(required = false) String status
    ) {
        PatientStatus parsedStatus = PatientStatus.fromValue(status);
        List<PatientResponse> patients = patientService.getAllPatients(search, ward, department, doctor, parsedStatus);
        return ResponseEntity.ok(patients);
    }

    @GetMapping("/patients/{id}")
    public ResponseEntity<PatientResponse> getPatientById(@PathVariable Long id) {
        return ResponseEntity.ok(patientService.getPatientById(id));
    }

    @PutMapping("/patients/{id}")
    public ResponseEntity<PatientResponse> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody PatientRequest request
    ) {
        return ResponseEntity.ok(patientService.updatePatient(id, request));
    }

    @DeleteMapping("/patients/{id}")
    public ResponseEntity<Map<String, String>> deletePatient(@PathVariable Long id) {
        patientService.deletePatient(id);
        return ResponseEntity.ok(Map.of("message", "Patient record deleted successfully"));
    }

    @PatchMapping("/patients/{id}/discharge")
    public ResponseEntity<PatientResponse> dischargePatient(@PathVariable Long id) {
        return ResponseEntity.ok(patientService.dischargePatient(id));
    }
}
