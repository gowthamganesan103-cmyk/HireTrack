package com.hiretrack.service;

import com.hiretrack.dto.ApplicationDtos.ApplicationResponse;
import com.hiretrack.dto.ApplicationDtos.ApplyRequest;
import com.hiretrack.dto.ApplicationDtos.StatusUpdateRequest;
import com.hiretrack.entity.Application;
import com.hiretrack.entity.Candidate;
import com.hiretrack.entity.Job;
import com.hiretrack.enums.ApplicationStatus;
import com.hiretrack.exception.BadRequestException;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.CandidateRepository;
import com.hiretrack.repository.JobRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ApplicationServiceTest {

    @Mock
    private ApplicationRepository applicationRepository;
    @Mock
    private CandidateRepository candidateRepository;
    @Mock
    private JobRepository jobRepository;

    @InjectMocks
    private ApplicationService applicationService;

    @Test
    void applyPreventsDuplicateCandidateJobApplication() {
        ApplyRequest req = new ApplyRequest();
        req.candidateId = 1L;
        req.jobId = 2L;
        when(applicationRepository.existsByCandidateIdAndJobId(1L, 2L)).thenReturn(true);

        assertThrows(BadRequestException.class, () -> applicationService.apply(req));
    }

    @Test
    void updateStatusUpdatesStageAndNotes() {
        Candidate candidate = new Candidate();
        candidate.setId(1L);
        candidate.setFullName("Jordan Lee");
        candidate.setEmail("jordan@example.com");

        Job job = new Job();
        job.setId(2L);
        job.setTitle("Product Designer");

        Application app = new Application();
        app.setId(10L);
        app.setCandidate(candidate);
        app.setJob(job);

        StatusUpdateRequest req = new StatusUpdateRequest();
        req.status = ApplicationStatus.OFFERED;
        req.notes = "Strong portfolio";

        when(applicationRepository.findById(10L)).thenReturn(Optional.of(app));
        when(applicationRepository.save(any(Application.class))).thenAnswer(inv -> inv.getArgument(0));

        ApplicationResponse res = applicationService.updateStatus(10L, req);

        assertEquals(ApplicationStatus.OFFERED, res.status);
        assertEquals("Strong portfolio", res.notes);
        assertEquals("Jordan Lee", res.candidateName);
    }
}
