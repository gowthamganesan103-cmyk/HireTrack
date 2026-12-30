package com.hiretrack.controller;

import com.hiretrack.dto.ApiResponse;
import com.hiretrack.dto.JobDtos.*;
import com.hiretrack.enums.JobStatus;
import com.hiretrack.service.JobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
@Tag(name = "Jobs", description = "Job management APIs with search, filter, and pagination")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    @Operation(summary = "List, search, and filter jobs (paginated)")
    public ResponseEntity<ApiResponse<Page<JobResponse>>> getJobs(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) JobStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        PageRequest pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "postedAt"));
        return ResponseEntity.ok(ApiResponse.ok(jobService.getJobs(search, department, location, status, pageable)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get job by ID")
    public ResponseEntity<ApiResponse<JobResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(jobService.getById(id)));
    }

    @PostMapping
    @Operation(summary = "Create a new job (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<JobResponse>> create(@Valid @RequestBody JobRequest req, Authentication auth) {
        String email = auth != null ? auth.getName() : null;
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Job created successfully", jobService.create(req, email)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update job details (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<JobResponse>> update(@PathVariable Long id, @Valid @RequestBody JobRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Job updated successfully", jobService.update(id, req)));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Activate or close a job opening (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<JobResponse>> updateStatus(@PathVariable Long id, @RequestParam JobStatus status) {
        return ResponseEntity.ok(ApiResponse.ok("Job status updated", jobService.updateStatus(id, status)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a job (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        jobService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Job deleted successfully", null));
    }
}
