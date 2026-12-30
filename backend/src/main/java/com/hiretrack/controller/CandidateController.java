package com.hiretrack.controller;

import com.hiretrack.dto.ApiResponse;
import com.hiretrack.dto.CandidateDtos.*;
import com.hiretrack.service.CandidateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/candidates")
@Tag(name = "Candidates", description = "Candidate management APIs with search, pagination, and resume upload")
public class CandidateController {

    private final CandidateService candidateService;

    public CandidateController(CandidateService candidateService) {
        this.candidateService = candidateService;
    }

    @GetMapping
    @Operation(summary = "List and search candidates by name, email, or skills (paginated)")
    public ResponseEntity<ApiResponse<Page<CandidateResponse>>> getCandidates(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        PageRequest pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt"));
        return ResponseEntity.ok(ApiResponse.ok(candidateService.getCandidates(search, pageable)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get candidate by ID")
    public ResponseEntity<ApiResponse<CandidateResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(candidateService.getById(id)));
    }

    @PostMapping
    @Operation(summary = "Add a new candidate (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<CandidateResponse>> create(@Valid @RequestBody CandidateRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Candidate added successfully", candidateService.create(req)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update candidate details (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<CandidateResponse>> update(@PathVariable Long id, @Valid @RequestBody CandidateRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Candidate updated successfully", candidateService.update(id, req)));
    }

    @PostMapping("/{id}/resume")
    @Operation(summary = "Upload candidate resume (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<CandidateResponse>> uploadResume(@PathVariable Long id,
                                                                       @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(ApiResponse.ok("Resume uploaded successfully", candidateService.uploadResume(id, file)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete candidate (ADMIN / RECRUITER)")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        candidateService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Candidate deleted successfully", null));
    }
}
