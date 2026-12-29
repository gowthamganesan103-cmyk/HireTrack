package com.hiretrack.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

public class CandidateDtos {

    public static class CandidateRequest {
        @NotBlank(message = "Full name is required")
        public String fullName;

        @NotBlank(message = "Email is required")
        @Email(message = "Valid email is required")
        public String email;

        public String phone;
        public String skills;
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
