package com.hiretrack.controller;

import com.hiretrack.dto.ApiResponse;
import com.hiretrack.entity.Job;
import com.hiretrack.enums.ApplicationStatus;
import com.hiretrack.enums.InterviewStatus;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.InterviewRepository;
import com.hiretrack.repository.JobRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@Tag(name = "Reports", description = "Recruitment analytics and report APIs")
public class ReportController {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final InterviewRepository interviewRepository;

    public ReportController(ApplicationRepository applicationRepository,
                            JobRepository jobRepository,
                            InterviewRepository interviewRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.interviewRepository = interviewRepository;
    }

    @GetMapping("/applications")
    @Operation(summary = "Total applications report")
    public ResponseEntity<ApiResponse<Map<String, Object>>> totalApplicationsReport() {
        Map<String, Object> report = new LinkedHashMap<>();
        report.put("totalApplications", applicationRepository.count());
        return ResponseEntity.ok(ApiResponse.ok(report));
    }

    @GetMapping("/jobs")
    @Operation(summary = "Job-wise applicant report")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> jobWiseReport() {
        List<Map<String, Object>> rows = jobRepository.findAll().stream().map((Job job) -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("jobId", job.getId());
            m.put("title", job.getTitle());
            m.put("department", job.getDepartment());
            m.put("status", job.getStatus());
            m.put("applicantCount", applicationRepository.countByJobId(job.getId()));
            return m;
        }).toList();
        return ResponseEntity.ok(ApiResponse.ok(rows));
    }

    @GetMapping("/pipeline")
    @Operation(summary = "Hiring pipeline report")
    public ResponseEntity<ApiResponse<Map<String, Long>>> pipelineReport() {
        Map<String, Long> pipeline = new LinkedHashMap<>();
        for (ApplicationStatus status : ApplicationStatus.values()) {
            pipeline.put(status.name(), applicationRepository.countByStatus(status));
        }
        return ResponseEntity.ok(ApiResponse.ok(pipeline));
    }

    @GetMapping("/interviews")
    @Operation(summary = "Interview status report")
    public ResponseEntity<ApiResponse<Map<String, Long>>> interviewReport() {
        Map<String, Long> report = new LinkedHashMap<>();
        for (InterviewStatus status : InterviewStatus.values()) {
            report.put(status.name(), interviewRepository.countByStatus(status));
        }
        return ResponseEntity.ok(ApiResponse.ok(report));
    }

    @GetMapping("/outcomes")
    @Operation(summary = "Selected (hired/offered) and rejected candidate report")
    public ResponseEntity<ApiResponse<Map<String, Long>>> outcomesReport() {
        Map<String, Long> report = new LinkedHashMap<>();
        report.put("offered", applicationRepository.countByStatus(ApplicationStatus.OFFERED));
        report.put("hired", applicationRepository.countByStatus(ApplicationStatus.HIRED));
        report.put("rejected", applicationRepository.countByStatus(ApplicationStatus.REJECTED));
        return ResponseEntity.ok(ApiResponse.ok(report));
    }
}
