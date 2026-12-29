package com.hiretrack.dto;

import com.hiretrack.enums.JobStatus;
import jakarta.validation.constraints.NotBlank;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class JobDtos {

    public static class JobRequest {
        @NotBlank(message = "Job title is required")
        public String title;
        public String description;
        @NotBlank(message = "Department is required")
        public String department;
        @NotBlank(message = "Location is required")
        public String location;
        public BigDecimal salary;
        @NotBlank(message = "Employment type is required")
        public String employmentType;
        public JobStatus status = JobStatus.ACTIVE;
    }

    public static class JobResponse {
        public Long id;
        public String title;
        public String description;
        public String department;
        public String location;
        public BigDecimal salary;
        public String employmentType;
        public JobStatus status;
        public long applicantCount;
        public LocalDateTime postedAt;
        public LocalDateTime updatedAt;
    }
}
