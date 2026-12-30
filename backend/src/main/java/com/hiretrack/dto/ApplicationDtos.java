package com.hiretrack.dto;

import com.hiretrack.enums.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public class ApplicationDtos {

    public static class ApplyRequest {
        @NotNull(message = "Candidate ID is required")
        public Long candidateId;

        @NotNull(message = "Job ID is required")
        public Long jobId;

        public String notes;
    }

    public static class StatusUpdateRequest {
        @NotNull(message = "Status is required")
        public ApplicationStatus status;
        public String notes;
    }

    public static class ApplicationResponse {
        public Long id;
        public Long candidateId;
        public String candidateName;
        public String candidateEmail;
        public Long jobId;
        public String jobTitle;
        public ApplicationStatus status;
        public String notes;
        public LocalDateTime applicationDate;
    }
}
