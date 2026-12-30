package com.hiretrack.service;

import com.hiretrack.dto.InterviewDtos.FeedbackRequest;
import com.hiretrack.dto.InterviewDtos.FeedbackResponse;
import com.hiretrack.dto.InterviewDtos.InterviewResponse;
import com.hiretrack.entity.Application;
import com.hiretrack.entity.Candidate;
import com.hiretrack.entity.Interview;
import com.hiretrack.entity.InterviewFeedback;
import com.hiretrack.entity.Job;
import com.hiretrack.enums.InterviewStatus;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.InterviewFeedbackRepository;
import com.hiretrack.repository.InterviewRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InterviewServiceTest {

    @Mock
    private InterviewRepository interviewRepository;
    @Mock
    private ApplicationRepository applicationRepository;
    @Mock
    private InterviewFeedbackRepository feedbackRepository;

    @InjectMocks
    private InterviewService interviewService;

    private Interview sampleInterview() {
        Candidate candidate = new Candidate();
        candidate.setFullName("Taylor Kim");
        Job job = new Job();
        job.setTitle("Data Analyst");
        Application app = new Application();
        app.setId(3L);
        app.setCandidate(candidate);
        app.setJob(job);

        Interview interview = new Interview();
        interview.setId(8L);
        interview.setApplication(app);
        interview.setStatus(InterviewStatus.SCHEDULED);
        return interview;
    }

    @Test
    void cancelMarksInterviewAsCancelled() {
        Interview interview = sampleInterview();
        when(interviewRepository.findById(8L)).thenReturn(Optional.of(interview));
        when(interviewRepository.save(interview)).thenReturn(interview);

        InterviewResponse res = interviewService.cancel(8L);

        assertEquals(InterviewStatus.CANCELLED, res.status);
        assertEquals("Taylor Kim", res.candidateName);
    }

    @Test
    void submitFeedbackRecordsSubmitterAndRating() {
        Interview interview = sampleInterview();
        FeedbackRequest req = new FeedbackRequest();
        req.rating = 4;
        req.feedback = "Good SQL skills";
        req.comments = "Proceed to panel";

        when(interviewRepository.findById(8L)).thenReturn(Optional.of(interview));
        when(feedbackRepository.save(any(InterviewFeedback.class))).thenAnswer(inv -> {
            InterviewFeedback fb = inv.getArgument(0);
            fb.setId(15L);
            return fb;
        });

        FeedbackResponse res = interviewService.submitFeedback(8L, req, "recruiter@hiretrack.dev");

        assertEquals(15L, res.id);
        assertEquals(8L, res.interviewId);
        assertEquals(4, res.rating);
        assertEquals("recruiter@hiretrack.dev", res.submittedBy);
    }
}
