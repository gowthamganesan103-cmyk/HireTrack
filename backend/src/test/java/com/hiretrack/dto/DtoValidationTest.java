package com.hiretrack.dto;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DtoValidationTest {

    @Test
    void rejectsInvalidRegisterRequestFields() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            AuthDtos.RegisterRequest req = new AuthDtos.RegisterRequest();
            req.fullName = "A";
            req.email = "not-an-email";
            req.password = "123";

            var violations = validator.validate(req);
            assertFalse(violations.isEmpty());
        }
    }

    @Test
    void acceptsValidJobRequestAndRejectsNegativeSalary() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            JobDtos.JobRequest req = new JobDtos.JobRequest();
            req.title = "Frontend Engineer";
            req.department = "Engineering";
            req.location = "Remote";
            req.employmentType = "Full-time";
            req.salary = new BigDecimal("120000");

            assertTrue(validator.validate(req).isEmpty());

            req.salary = new BigDecimal("-1");
            assertFalse(validator.validate(req).isEmpty());
        }
    }

    @Test
    void rejectsNegativeCandidateExperience() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            CandidateDtos.CandidateRequest req = new CandidateDtos.CandidateRequest();
            req.fullName = "Jane Doe";
            req.email = "jane@example.com";
            req.experienceYears = -2;

            assertFalse(validator.validate(req).isEmpty());
        }
    }

    @Test
    void validatesInterviewFeedbackRatingBounds() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            InterviewDtos.FeedbackRequest req = new InterviewDtos.FeedbackRequest();
            req.rating = 6;
            assertFalse(validator.validate(req).isEmpty());

            req.rating = 5;
            assertTrue(validator.validate(req).isEmpty());
        }
    }

    @Test
    void rejectsOversizedInterviewFields() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            Validator validator = factory.getValidator();
            InterviewDtos.InterviewRequest req = new InterviewDtos.InterviewRequest();
            req.applicationId = 1L;
            req.interviewDate = LocalDate.now();
            req.interviewTime = LocalTime.of(10, 0);
            req.interviewType = "Video";
            req.interviewerName = "X".repeat(121);

            assertFalse(validator.validate(req).isEmpty());
        }
    }
}
