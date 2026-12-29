package com.hiretrack.controller;

import com.hiretrack.dto.ApiResponse;
import com.hiretrack.dto.ApplicationDtos.*;
import com.hiretrack.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@Tag(name = "Applications", description = "Job application APIs with duplicate prevention")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    @Operation(summary = "Apply for a job")
    public ResponseEntity<ApiResponse<ApplicationResponse>> apply(@Valid @RequestBody ApplyRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Application submitted successfully", applicationService.apply(req)));
    }

    @GetMapping
    @Operation(summary = "Get all applications")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.getAll()));
    }

    @GetMapping("/job/{jobId}")
    @Operation(summary = "Get applications for a specific job")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getByJob(@PathVariable Long jobId) {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.getByJob(jobId)));
    }

    @GetMapping("/candidate/{candidateId}")
    @Operation(summary = "Get applications submitted by a candidate")
    public ResponseEntity<ApiResponse<List<ApplicationResponse>>> getByCandidate(@PathVariable Long candidateId) {
        return ResponseEntity.ok(ApiResponse.ok(applicationService.getByCandidate(candidateId)));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update application status (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<ApplicationResponse>> updateStatus(@PathVariable Long id,
                                                                         @Valid @RequestBody StatusUpdateRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Application status updated", applicationService.updateStatus(id, req)));
    }
}
