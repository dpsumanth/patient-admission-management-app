package com.dscribe.patient.repository;

import com.dscribe.patient.entity.Patient;
import com.dscribe.patient.entity.PatientStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA repository for querying and persisting {@link Patient} entities.
 */
@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {

    long countByStatus(PatientStatus status);

    @Query("""
            SELECT p FROM Patient p
            WHERE (:search IS NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', :search, '%')))
              AND (:ward IS NULL OR LOWER(p.ward) = LOWER(:ward))
              AND (:department IS NULL OR LOWER(p.department) = LOWER(:department))
              AND (:doctor IS NULL OR LOWER(p.doctor) = LOWER(:doctor))
              AND (:status IS NULL OR p.status = :status)
            ORDER BY p.admissionDate DESC, p.id DESC
            """)
    List<Patient> findByFilters(
            @Param("search") String search,
            @Param("ward") String ward,
            @Param("department") String department,
            @Param("doctor") String doctor,
            @Param("status") PatientStatus status
    );
}
