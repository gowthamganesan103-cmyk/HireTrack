package com.hiretrack.service;

import com.hiretrack.dto.CandidateDtos.*;
import com.hiretrack.entity.Candidate;
import com.hiretrack.exception.BadRequestException;
import com.hiretrack.exception.ResourceNotFoundException;
import com.hiretrack.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class CandidateService {

    private final CandidateRepository candidateRepository;
    private final String uploadDir;

    public CandidateService(CandidateRepository candidateRepository,
                            @Value("${app.upload.dir:uploads/resumes}") String uploadDir) {
        this.candidateRepository = candidateRepository;
        this.uploadDir = uploadDir;
    }

    public Page<CandidateResponse> getCandidates(String search, Pageable pageable) {
        String s = (search == null || search.isBlank()) ? null : search.trim();
        return candidateRepository.searchCandidates(s, pageable).map(this::toResponse);
    }

    public CandidateResponse getById(Long id) {
        return toResponse(findCandidate(id));
    }

    public CandidateResponse create(CandidateRequest req) {
        if (candidateRepository.existsByEmail(req.email.toLowerCase())) {
            throw new BadRequestException("Candidate with this email already exists");
        }
        Candidate c = new Candidate();
        c.setFullName(req.fullName.trim());
        c.setEmail(req.email.toLowerCase().trim());
        c.setPhone(req.phone);
        c.setSkills(req.skills);
        c.setExperienceYears(req.experienceYears);
        return toResponse(candidateRepository.save(c));
    }

    public CandidateResponse update(Long id, CandidateRequest req) {
        Candidate c = findCandidate(id);
        c.setFullName(req.fullName.trim());
        c.setEmail(req.email.toLowerCase().trim());
        c.setPhone(req.phone);
        c.setSkills(req.skills);
        c.setExperienceYears(req.experienceYears);
        return toResponse(candidateRepository.save(c));
    }

    public void delete(Long id) {
        candidateRepository.delete(findCandidate(id));
    }

    public CandidateResponse uploadResume(Long id, MultipartFile file) {
        Candidate c = findCandidate(id);
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Resume file is required");
        }
        try {
            Path dir = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(dir);
            String filename = id + "_" + UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path target = dir.resolve(filename);
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            c.setResumeUrl("/" + uploadDir + "/" + filename);
            return toResponse(candidateRepository.save(c));
        } catch (IOException ex) {
            throw new BadRequestException("Failed to store resume file: " + ex.getMessage());
        }
    }

    private Candidate findCandidate(Long id) {
        return candidateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found with id: " + id));
    }

    private CandidateResponse toResponse(Candidate c) {
        CandidateResponse res = new CandidateResponse();
        res.id = c.getId();
        res.fullName = c.getFullName();
        res.email = c.getEmail();
        res.phone = c.getPhone();
        res.skills = c.getSkills();
        res.experienceYears = c.getExperienceYears();
        res.resumeUrl = c.getResumeUrl();
        res.createdAt = c.getCreatedAt();
        return res;
    }
}
