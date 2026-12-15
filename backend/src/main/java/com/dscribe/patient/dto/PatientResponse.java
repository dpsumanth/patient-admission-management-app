package com.dscribe.patient.dto;

import com.dscribe.patient.entity.Patient;
import com.dscribe.patient.entity.PatientStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response payload representing a persisted patient record.
 */
public record PatientResponse(
        Long id,
        String name,
        Integer age,
        String gender,
        String ward,
        String department,
        String doctor,
        LocalDate admissionDate,
        PatientStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    public static PatientResponse fromEntity(Patient patient) {
        return new PatientResponse(
                patient.getId(),
                patient.getName(),
                patient.getAge(),
                patient.getGender(),
                patient.getWard(),
                patient.getDepartment(),
                patient.getDoctor(),
                patient.getAdmissionDate(),
                patient.getStatus(),
                patient.getCreatedAt(),
                patient.getUpdatedAt()
        );
    }
}
