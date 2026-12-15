package com.dscribe.patient.dto;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Standardized API error response containing an overall message and optional per-field errors.
 */
public record ApiErrorResponse(
        LocalDateTime timestamp,
        int status,
        String error,
        String message,
        Map<String, String> fieldErrors
) {
}
