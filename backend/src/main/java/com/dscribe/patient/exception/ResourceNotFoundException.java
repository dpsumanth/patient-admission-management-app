package com.dscribe.patient.exception;

/**
 * Thrown when a requested patient record does not exist in the database.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
