package com.hiretrack.exception;

import com.hiretrack.dto.ApiResponse;
import org.junit.jupiter.api.Test;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

    @Test
    void mapsNotFoundTo404() {
        ResponseEntity<ApiResponse<Void>> res = handler.handleNotFound(new ResourceNotFoundException("Missing"));
        assertEquals(HttpStatus.NOT_FOUND, res.getStatusCode());
        assertFalse(res.getBody().isSuccess());
        assertEquals("Missing", res.getBody().getMessage());
    }

    @Test
    void mapsDataIntegrityViolationTo409WithoutDetails() {
        ResponseEntity<ApiResponse<Void>> res =
                handler.handleConflict(new DataIntegrityViolationException("secret SQL constraint"));
        assertEquals(HttpStatus.CONFLICT, res.getStatusCode());
        assertEquals("The request conflicts with existing data", res.getBody().getMessage());
    }

    @Test
    void mapsMaxUploadSizeTo413() {
        ResponseEntity<ApiResponse<Void>> res = handler.handleMaxUploadSize(new MaxUploadSizeExceededException(1024));
        assertEquals(HttpStatus.PAYLOAD_TOO_LARGE, res.getStatusCode());
    }

    @Test
    void mapsAuthAndAccessDeniedProperly() {
        assertEquals(HttpStatus.UNAUTHORIZED,
                handler.handleBadCredentials(new BadCredentialsException("bad")).getStatusCode());
        assertEquals(HttpStatus.FORBIDDEN,
                handler.handleAccessDenied(new AccessDeniedException("denied")).getStatusCode());
    }

    @Test
    void hidesInternalExceptionDetailsOn500() {
        ResponseEntity<ApiResponse<Void>> res =
                handler.handleGeneric(new RuntimeException("internal database password leak"));
        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, res.getStatusCode());
        assertEquals("An unexpected error occurred", res.getBody().getMessage());
    }
}
