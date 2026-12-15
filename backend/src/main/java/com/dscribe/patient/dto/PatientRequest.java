package com.dscribe.patient.dto;

import com.dscribe.patient.entity.PatientStatus;
import com.dscribe.patient.validation.AllowedOption;
import com.dscribe.patient.validation.AllowedOption.OptionType;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

/**
 * Request payload for creating or updating a patient admission record.
 */
public class PatientRequest {

    @NotBlank(message = "Patient name is required")
    @Size(max = 100, message = "Patient name must not exceed 100 characters")
    @Pattern(
            regexp = "^(?:|[A-Za-z]+(?:\\s+[A-Za-z]+)*)$",
            message = "Patient name must contain letters only"
    )
    private String name;

    @NotNull(message = "Age is required")
    @Min(value = 0, message = "Age must be between 0 and 120")
    @Max(value = 120, message = "Age must be between 0 and 120")
    private Integer age;

    @NotBlank(message = "Gender is required")
    @AllowedOption(
            type = OptionType.GENDER,
            message = "Gender must be selected from the allowed list (Male, Female, Other)"
    )
    private String gender;

    @NotBlank(message = "Ward is required")
    @AllowedOption(
            type = OptionType.WARD,
            message = "Ward must be selected from the allowed hospital wards"
    )
    private String ward;

    @NotBlank(message = "Department is required")
    @AllowedOption(
            type = OptionType.DEPARTMENT,
            message = "Department must be selected from the allowed departments"
    )
    private String department;

    @NotBlank(message = "Doctor is required")
    @AllowedOption(
            type = OptionType.DOCTOR,
            message = "Doctor must be selected from the allowed doctors"
    )
    private String doctor;

    @NotNull(message = "Admission date is required")
    @PastOrPresent(message = "Admission date cannot be a future date")
    private LocalDate admissionDate;

    private PatientStatus status;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name == null ? null : name.trim();
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender == null ? null : gender.trim();
    }

    public String getWard() {
        return ward;
    }

    public void setWard(String ward) {
        this.ward = ward == null ? null : ward.trim();
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department == null ? null : department.trim();
    }

    public String getDoctor() {
        return doctor;
    }

    public void setDoctor(String doctor) {
        this.doctor = doctor == null ? null : doctor.trim();
    }

    public LocalDate getAdmissionDate() {
        return admissionDate;
    }

    public void setAdmissionDate(LocalDate admissionDate) {
        this.admissionDate = admissionDate;
    }

    public PatientStatus getStatus() {
        return status;
    }

    public void setStatus(PatientStatus status) {
        this.status = status;
    }
}
