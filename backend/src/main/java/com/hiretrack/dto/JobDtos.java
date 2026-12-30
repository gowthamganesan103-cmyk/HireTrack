package com.hiretrack.dto;

import com.hiretrack.enums.JobStatus;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class JobDtos {

    public static class JobRequest {
        @NotBlank(message = "Job title is required")
        @Size(max = 150, message = "Job title must not exceed 150 characters")
        public String title;
        @Size(max = 5000, message = "Description must not exceed 5000 characters")
        public String description;
        @NotBlank(message = "Department is required")
        @Size(max = 100, message = "Department must not exceed 100 characters")
        public String department;
        @NotBlank(message = "Location is required")
        @Size(max = 150, message = "Location must not exceed 150 characters")
        public String location;
        @DecimalMin(value = "0.0", message = "Salary must be non-negative")
        public BigDecimal salary;
        @NotBlank(message = "Employment type is required")
        @Size(max = 60, message = "Employment type must not exceed 60 characters")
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
