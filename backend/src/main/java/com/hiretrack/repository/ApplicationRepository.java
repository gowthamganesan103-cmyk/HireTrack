package com.hiretrack.repository;

import com.hiretrack.entity.Application;
import com.hiretrack.enums.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    boolean existsByCandidateIdAndJobId(Long candidateId, Long jobId);
    long countByJobId(Long jobId);
    long countByStatus(ApplicationStatus status);
    List<Application> findByJobId(Long jobId);
    List<Application> findByCandidateId(Long candidateId);
    List<Application> findByStatus(ApplicationStatus status);
}
