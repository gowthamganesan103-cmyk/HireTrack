package com.hiretrack.controller;

import com.hiretrack.dto.ApiResponse;
import com.hiretrack.dto.InterviewDtos.*;
import com.hiretrack.service.InterviewService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
@Tag(name = "Interviews", description = "Interview scheduling, cancellation, and feedback APIs")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @GetMapping
    @Operation(summary = "Get all interviews")
    public ResponseEntity<ApiResponse<List<InterviewResponse>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(interviewService.getAll()));
    }

    @GetMapping("/upcoming")
    @Operation(summary = "Get upcoming scheduled interviews")
    public ResponseEntity<ApiResponse<List<InterviewResponse>>> getUpcoming() {
        return ResponseEntity.ok(ApiResponse.ok(interviewService.getUpcoming()));
    }

    @PostMapping
    @Operation(summary = "Schedule an interview (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<InterviewResponse>> schedule(@Valid @RequestBody InterviewRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Interview scheduled successfully", interviewService.schedule(req)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update interview details (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<InterviewResponse>> update(@PathVariable Long id,
                                                                 @Valid @RequestBody InterviewRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Interview updated successfully", interviewService.update(id, req)));
    }

    @PatchMapping("/{id}/cancel")
    @Operation(summary = "Cancel an interview (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<InterviewResponse>> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Interview cancelled", interviewService.cancel(id)));
    }

    @PostMapping("/{id}/feedback")
    @Operation(summary = "Submit interview feedback (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<FeedbackResponse>> submitFeedback(@PathVariable Long id,
                                                                        @Valid @RequestBody FeedbackRequest req,
                                                                        Authentication auth) {
        String submittedBy = auth != null ? auth.getName() : "system";
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Feedback submitted", interviewService.submitFeedback(id, req, submittedBy)));
    }
}
