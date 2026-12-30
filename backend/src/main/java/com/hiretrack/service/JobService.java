package com.hiretrack.service;

import com.hiretrack.dto.JobDtos.*;
import com.hiretrack.entity.Job;
import com.hiretrack.entity.User;
import com.hiretrack.enums.JobStatus;
import com.hiretrack.exception.ResourceNotFoundException;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.JobRepository;
import com.hiretrack.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    public JobService(JobRepository jobRepository,
                      ApplicationRepository applicationRepository,
                      UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    public Page<JobResponse> getJobs(String search, String department, String location, JobStatus status, Pageable pageable) {
        String s = (search == null || search.isBlank()) ? null : search.trim();
        String d = (department == null || department.isBlank()) ? null : department.trim();
        String l = (location == null || location.isBlank()) ? null : location.trim();
        return jobRepository.searchJobs(s, d, l, status, pageable).map(this::toResponse);
    }

    public JobResponse getById(Long id) {
        return toResponse(findJob(id));
    }

    public JobResponse create(JobRequest req, String creatorEmail) {
        Job job = new Job();
        applyRequest(job, req);
        if (creatorEmail != null) {
            User creator = userRepository.findByEmail(creatorEmail).orElse(null);
            job.setCreatedBy(creator);
        }
        return toResponse(jobRepository.save(job));
    }

    public JobResponse update(Long id, JobRequest req) {
        Job job = findJob(id);
        applyRequest(job, req);
        return toResponse(jobRepository.save(job));
    }

    public JobResponse updateStatus(Long id, JobStatus status) {
        Job job = findJob(id);
        job.setStatus(status);
        return toResponse(jobRepository.save(job));
    }

    public void delete(Long id) {
        Job job = findJob(id);
        jobRepository.delete(job);
    }

    private Job findJob(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found with id: " + id));
    }

    private void applyRequest(Job job, JobRequest req) {
        job.setTitle(req.title.trim());
        job.setDescription(req.description != null ? req.description.trim() : null);
        job.setDepartment(req.department.trim());
        job.setLocation(req.location.trim());
        job.setSalary(req.salary);
        job.setEmploymentType(req.employmentType.trim());
        if (req.status != null) {
            job.setStatus(req.status);
        }
    }

    public JobResponse toResponse(Job job) {
        JobResponse res = new JobResponse();
        res.id = job.getId();
        res.title = job.getTitle();
        res.description = job.getDescription();
        res.department = job.getDepartment();
        res.location = job.getLocation();
        res.salary = job.getSalary();
        res.employmentType = job.getEmploymentType();
        res.status = job.getStatus();
        res.applicantCount = applicationRepository.countByJobId(job.getId());
        res.postedAt = job.getPostedAt();
        res.updatedAt = job.getUpdatedAt();
        return res;
    }
}
