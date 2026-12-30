package com.hiretrack.service;

import com.hiretrack.dto.JobDtos.JobRequest;
import com.hiretrack.dto.JobDtos.JobResponse;
import com.hiretrack.entity.Job;
import com.hiretrack.enums.JobStatus;
import com.hiretrack.exception.ResourceNotFoundException;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.JobRepository;
import com.hiretrack.repository.UserRepository;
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
class JobServiceTest {

    @Mock
    private JobRepository jobRepository;
    @Mock
    private ApplicationRepository applicationRepository;
    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private JobService jobService;

    @Test
    void createTrimsJobFieldsAndCountsApplicants() {
        JobRequest req = new JobRequest();
        req.title = "  Backend Engineer  ";
        req.department = "  Engineering  ";
        req.location = "  Remote  ";
        req.employmentType = "  Full-time  ";
        req.description = "  Build APIs  ";

        when(jobRepository.save(any(Job.class))).thenAnswer(inv -> {
            Job saved = inv.getArgument(0);
            saved.setId(42L);
            return saved;
        });
        when(applicationRepository.countByJobId(42L)).thenReturn(3L);

        JobResponse res = jobService.create(req, null);

        assertEquals("Backend Engineer", res.title);
        assertEquals("Engineering", res.department);
        assertEquals("Remote", res.location);
        assertEquals("Full-time", res.employmentType);
        assertEquals("Build APIs", res.description);
        assertEquals(3L, res.applicantCount);
    }

    @Test
    void updateStatusTransitionsJobLifecycle() {
        Job job = new Job();
        job.setId(5L);
        job.setStatus(JobStatus.ACTIVE);
        when(jobRepository.findById(5L)).thenReturn(Optional.of(job));
        when(jobRepository.save(job)).thenReturn(job);

        JobResponse res = jobService.updateStatus(5L, JobStatus.CLOSED);

        assertEquals(JobStatus.CLOSED, res.status);
    }

    @Test
    void getByIdThrowsWhenJobMissing() {
        when(jobRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> jobService.getById(99L));
    }
}
