package com.dscribe.patient.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Validates that a string field matches one of the predefined hospital dropdown options.
 */
@Documented
@Constraint(validatedBy = AllowedOptionValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER})
@Retention(RetentionPolicy.RUNTIME)
public @interface AllowedOption {

    OptionType type();

    String message() default "Invalid option selected";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};

    enum OptionType {
        GENDER,
        WARD,
        DEPARTMENT,
        DOCTOR
    }
}
