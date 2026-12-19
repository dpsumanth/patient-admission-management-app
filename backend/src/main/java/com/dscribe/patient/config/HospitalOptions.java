package com.dscribe.patient.config;

import java.util.List;

/**
 * Central registry of valid dropdown options for hospital admission fields.
 */
public final class HospitalOptions {

    public static final List<String> GENDERS = List.of(
            "Male",
            "Female",
            "Other"
    );

    public static final List<String> WARDS = List.of(
            "General Ward",
            "ICU",
            "Emergency",
            "Pediatric Ward",
            "Maternity Ward",
            "Surgical Ward",
            "Private Ward"
    );

    public static final List<String> DEPARTMENTS = List.of(
            "Cardiology",
            "Neurology",
            "Orthopedics",
            "Pediatrics",
            "General Medicine",
            "Oncology",
            "Dermatology",
            "ENT"
    );

    public static final List<String> DOCTORS = List.of(
            "Dr. Kumar",
            "Dr. Sharma",
            "Dr. Patel",
            "Dr. Reddy",
            "Dr. Nair",
            "Dr. Mehta",
            "Dr. Iyer",
            "Dr. Gupta",
            "Dr. Suresh",
            "DR. Girish"
    );

    private HospitalOptions() {
    }
}
