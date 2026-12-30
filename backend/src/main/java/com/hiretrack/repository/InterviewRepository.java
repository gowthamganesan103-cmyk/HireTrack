package com.hiretrack.repository;

import com.hiretrack.entity.Interview;
import com.hiretrack.enums.InterviewStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface InterviewRepository extends JpaRepository<Interview, Long> {
    long countByStatus(InterviewStatus status);
    List<Interview> findByStatusAndInterviewDateGreaterThanEqualOrderByInterviewDateAscInterviewTimeAsc(
            InterviewStatus status, LocalDate date);
    List<Interview> findAllByOrderByInterviewDateDescInterviewTimeDesc();
}
