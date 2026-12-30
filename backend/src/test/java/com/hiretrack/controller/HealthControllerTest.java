package com.hiretrack.controller;

import com.hiretrack.dto.ApiResponse;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class HealthControllerTest {

    @Test
    void returnsUpStatusAndServiceName() {
        HealthController controller = new HealthController();

        ResponseEntity<ApiResponse<Map<String, String>>> response = controller.health();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue(response.getBody().isSuccess());
        assertEquals("UP", response.getBody().getData().get("status"));
        assertEquals("hiretrack-backend", response.getBody().getData().get("service"));
        assertNotNull(response.getBody().getData().get("timestamp"));
    }
}
