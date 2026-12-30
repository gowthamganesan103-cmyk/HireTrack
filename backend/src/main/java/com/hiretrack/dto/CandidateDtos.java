package com.hiretrack.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public class CandidateDtos {

    public static class CandidateRequest {
        @NotBlank(message = "Full name is required")
        @Size(max = 120, message = "Full name must not exceed 120 characters")
        public String fullName;

        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        @Size(max = 150, message = "Email must not exceed 150 characters")
        public String email;

        @Size(max = 30, message = "Phone must not exceed 30 characters")
        public String phone;
        @Size(max = 1000, message = "Skills must not exceed 1000 characters")
        public String skills;
        @Min(value = 0, message = "Experience years must be non-negative")
        public Integer experienceYears;
    }

    public static class CandidateResponse {
        public Long id;
        public String fullName;
        public String email;
        public String phone;
        public String skills;
        public Integer experienceYears;
        public String resumeUrl;
        public LocalDateTime createdAt;
    }
}
