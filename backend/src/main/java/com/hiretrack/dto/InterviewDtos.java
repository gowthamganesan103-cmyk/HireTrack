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
        @jakarta.validation.constraints.Size(max = 60, message = "Interview type must not exceed 60 characters")
        public String interviewType;

        @NotBlank(message = "Interviewer name is required")
        @jakarta.validation.constraints.Size(max = 120, message = "Interviewer name must not exceed 120 characters")
        public String interviewerName;

        @jakarta.validation.constraints.Size(max = 500, message = "Meeting link must not exceed 500 characters")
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
