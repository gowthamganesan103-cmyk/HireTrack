package com.hiretrack.dto;

import com.hiretrack.enums.InterviewStatus;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public class InterviewDtos {

    public static class InterviewRequest {
        @NotNull(message = "Application ID is required")
        public Long applicationId;

        @NotNull(message = "Interview date is required")
        public LocalDate interviewDate;

        @NotNull(message = "Interview time is required")
        public LocalTime interviewTime;

        @NotBlank(message = "Interview type is required")
        public String interviewType;

        @NotBlank(message = "Interviewer name is required")
        public String interviewerName;

        public String meetingLink;
        public InterviewStatus status = InterviewStatus.SCHEDULED;
    }

    public static class FeedbackRequest {
        @NotNull(message = "Rating is required")
        @Min(1) @Max(5)
        public Integer rating;
        public String feedback;
        public String comments;
    }

    public static class InterviewResponse {
        public Long id;
        public Long applicationId;
        public String candidateName;
        public String jobTitle;
        public LocalDate interviewDate;
        public LocalTime interviewTime;
        public String interviewType;
        public String interviewerName;
        public String meetingLink;
        public InterviewStatus status;
    }

    public static class FeedbackResponse {
        public Long id;
        public Long interviewId;
        public Integer rating;
        public String feedback;
        public String comments;
        public String submittedBy;
        public LocalDateTime submittedAt;
    }
}
