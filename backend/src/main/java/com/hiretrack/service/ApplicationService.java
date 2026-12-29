package com.hiretrack.service;

import com.hiretrack.dto.ApplicationDtos.*;
import com.hiretrack.entity.Application;
import com.hiretrack.entity.Candidate;
import com.hiretrack.entity.Job;
import com.hiretrack.exception.BadRequestException;
import com.hiretrack.exception.ResourceNotFoundException;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.CandidateRepository;
import com.hiretrack.repository.JobRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRepository jobRepository;

    public ApplicationService(ApplicationRepository applicationRepository,
                              CandidateRepository candidateRepository,
                              JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.candidateRepository = candidateRepository;
        this.jobRepository = jobRepository;
    }

    public ApplicationResponse apply(ApplyRequest req) {
        if (applicationRepository.existsByCandidateIdAndJobId(req.candidateId, req.jobId)) {
            throw new BadRequestException("Candidate has already applied for this job");
        }
        Candidate candidate = candidateRepository.findById(req.candidateId)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found with id: " + req.candidateId));
        Job job = jobRepository.findById(req.jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + req.jobId));

        Application app = new Application();
        app.setCandidate(candidate);
        app.setJob(job);
        app.setNotes(req.notes);
        return toResponse(applicationRepository.save(app));
    }

    public List<ApplicationResponse> getAll() {
        return applicationRepository.findAll().stream().map(this::toResponse).toList();
    }

    public List<ApplicationResponse> getByJob(Long jobId) {
        return applicationRepository.findByJobId(jobId).stream().map(this::toResponse).toList();
    }

    public List<ApplicationResponse> getByCandidate(Long candidateId) {
        return applicationRepository.findByCandidateId(candidateId).stream().map(this::toResponse).toList();
    }

    public ApplicationResponse updateStatus(Long id, StatusUpdateRequest req) {
        Application app = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        app.setStatus(req.status);
        if (req.notes != null) {
            app.setNotes(req.notes);
        }
        return toResponse(applicationRepository.save(app));
    }

    private ApplicationResponse toResponse(Application a) {
        ApplicationResponse res = new ApplicationResponse();
        res.id = a.getId();
        res.candidateId = a.getCandidate().getId();
        res.candidateName = a.getCandidate().getFullName();
        res.candidateEmail = a.getCandidate().getEmail();
        res.jobId = a.getJob().getId();
        res.jobTitle = a.getJob().getTitle();
        res.status = a.getStatus();
        res.notes = a.getNotes();
        res.applicationDate = a.getApplicationDate();
        return res;
    }
}
