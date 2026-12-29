package com.hiretrack.repository;

import com.hiretrack.entity.Job;
import com.hiretrack.enums.JobStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
    long countByStatus(JobStatus status);

    List<Job> findTop5ByOrderByPostedAtDesc();

    @Query("SELECT j FROM Job j WHERE " +
           "(:search IS NULL OR LOWER(j.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(j.department) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(j.location) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
           "(:department IS NULL OR LOWER(j.department) = LOWER(:department)) AND " +
           "(:location IS NULL OR LOWER(j.location) = LOWER(:location)) AND " +
           "(:status IS NULL OR j.status = :status)")
    Page<Job> searchJobs(@Param("search") String search,
                         @Param("department") String department,
                         @Param("location") String location,
                         @Param("status") JobStatus status,
                         Pageable pageable);
}
