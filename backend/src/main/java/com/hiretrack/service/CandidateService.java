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
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
public class CandidateService {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(".pdf", ".doc", ".docx");
    private static final long MAX_RESUME_BYTES = 5L * 1024L * 1024L;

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
        String normalizedEmail = req.email.trim().toLowerCase(Locale.ROOT);
        if (candidateRepository.existsByEmail(normalizedEmail)) {
            throw new BadRequestException("Candidate with this email already exists");
        }
        Candidate c = new Candidate();
        c.setFullName(req.fullName.trim());
        c.setEmail(normalizedEmail);
        c.setPhone(req.phone != null ? req.phone.trim() : null);
        c.setSkills(req.skills != null ? req.skills.trim() : null);
        c.setExperienceYears(req.experienceYears);
        return toResponse(candidateRepository.save(c));
    }

    public CandidateResponse update(Long id, CandidateRequest req) {
        Candidate c = findCandidate(id);
        String normalizedEmail = req.email.trim().toLowerCase(Locale.ROOT);
        if (!normalizedEmail.equalsIgnoreCase(c.getEmail()) && candidateRepository.existsByEmail(normalizedEmail)) {
            throw new BadRequestException("Candidate with this email already exists");
        }
        c.setFullName(req.fullName.trim());
        c.setEmail(normalizedEmail);
        c.setPhone(req.phone != null ? req.phone.trim() : null);
        c.setSkills(req.skills != null ? req.skills.trim() : null);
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
        if (file.getSize() > MAX_RESUME_BYTES) {
            throw new BadRequestException("Resume file must not exceed 5 MB");
        }

        String originalName = file.getOriginalFilename();
        if (originalName == null || originalName.isBlank()) {
            throw new BadRequestException("Resume filename is required");
        }
        String baseName = Paths.get(originalName).getFileName().toString().replaceAll("[^a-zA-Z0-9._-]", "_");
        int dotIndex = baseName.lastIndexOf('.');
        String extension = dotIndex >= 0 ? baseName.substring(dotIndex).toLowerCase(Locale.ROOT) : "";
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new BadRequestException("Only PDF, DOC, and DOCX resume files are allowed");
        }

        try {
            Path dir = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(dir);
            String filename = id + "_" + UUID.randomUUID() + "_" + baseName;
            Path target = dir.resolve(filename).normalize();
            if (!target.startsWith(dir)) {
                throw new BadRequestException("Invalid resume storage path");
            }
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            c.setResumeUrl("/" + uploadDir + "/" + filename);
            return toResponse(candidateRepository.save(c));
        } catch (IOException ex) {
            throw new BadRequestException("Failed to store resume file");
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
