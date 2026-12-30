package com.hiretrack.service;

import com.hiretrack.dto.CandidateDtos.CandidateRequest;
import com.hiretrack.dto.CandidateDtos.CandidateResponse;
import com.hiretrack.entity.Candidate;
import com.hiretrack.exception.BadRequestException;
import com.hiretrack.repository.CandidateRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.mock.web.MockMultipartFile;

import java.nio.file.Path;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class CandidateServiceTest {

    @TempDir
    Path tempDir;

    @Test
    void rejectsDisallowedResumeExtensions() {
        CandidateRepository repo = mock(CandidateRepository.class);
        CandidateService service = new CandidateService(repo, tempDir.toString());
        Candidate candidate = new Candidate();
        candidate.setId(7L);
        when(repo.findById(7L)).thenReturn(Optional.of(candidate));

        MockMultipartFile exe = new MockMultipartFile(
                "file", "malware.exe", "application/octet-stream", "bad".getBytes());

        assertThrows(BadRequestException.class, () -> service.uploadResume(7L, exe));
    }

    @Test
    void sanitizesTraversalFilenameAndSavesPdfResume() {
        CandidateRepository repo = mock(CandidateRepository.class);
        CandidateService service = new CandidateService(repo, tempDir.toString());
        Candidate candidate = new Candidate();
        candidate.setId(9L);
        when(repo.findById(9L)).thenReturn(Optional.of(candidate));
        when(repo.save(any(Candidate.class))).thenAnswer(inv -> inv.getArgument(0));

        MockMultipartFile pdf = new MockMultipartFile(
                "file", "../../evil path/resume.pdf", "application/pdf", "%PDF-1.4".getBytes());

        CandidateResponse response = service.uploadResume(9L, pdf);

        assertFalse(response.resumeUrl.contains(".."));
        assertTrue(response.resumeUrl.endsWith("_resume.pdf"));
    }

    @Test
    void updateRejectsEmailAlreadyUsedByAnotherCandidate() {
        CandidateRepository repo = mock(CandidateRepository.class);
        CandidateService service = new CandidateService(repo, tempDir.toString());
        Candidate existing = new Candidate();
        existing.setId(1L);
        existing.setEmail("first@example.com");

        CandidateRequest req = new CandidateRequest();
        req.fullName = "First Candidate";
        req.email = "SECOND@example.com";

        when(repo.findById(1L)).thenReturn(Optional.of(existing));
        when(repo.existsByEmail("second@example.com")).thenReturn(true);

        assertThrows(BadRequestException.class, () -> service.update(1L, req));
    }

    @Test
    void createNormalizesEmailAndTrimsFields() {
        CandidateRepository repo = mock(CandidateRepository.class);
        CandidateService service = new CandidateService(repo, tempDir.toString());
        CandidateRequest req = new CandidateRequest();
        req.fullName = "  Priya Nair  ";
        req.email = "  PRIYA@Example.com  ";
        req.skills = "  Java, React  ";

        when(repo.existsByEmail("priya@example.com")).thenReturn(false);
        when(repo.save(any(Candidate.class))).thenAnswer(inv -> inv.getArgument(0));

        CandidateResponse res = service.create(req);

        assertEquals("Priya Nair", res.fullName);
        assertEquals("priya@example.com", res.email);
        assertEquals("Java, React", res.skills);
    }
}
