package com.dscribe.patient.validation;

import com.dscribe.patient.config.HospitalOptions;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.List;

/**
 * Constraint validator that verifies a field belongs to its allowed {@link HospitalOptions} list.
 */
public class AllowedOptionValidator implements ConstraintValidator<AllowedOption, String> {

    private List<String> allowedValues;

    @Override
    public void initialize(AllowedOption constraintAnnotation) {
        this.allowedValues = switch (constraintAnnotation.type()) {
            case GENDER -> HospitalOptions.GENDERS;
            case WARD -> HospitalOptions.WARDS;
            case DEPARTMENT -> HospitalOptions.DEPARTMENTS;
            case DOCTOR -> HospitalOptions.DOCTORS;
        };
    }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        // Null/blank values are handled by @NotBlank so only non-empty values are checked here.
        if (value == null || value.trim().isEmpty()) {
            return true;
        }
        String trimmed = value.trim();
        return allowedValues.stream().anyMatch(option -> option.equalsIgnoreCase(trimmed));
    }
}
