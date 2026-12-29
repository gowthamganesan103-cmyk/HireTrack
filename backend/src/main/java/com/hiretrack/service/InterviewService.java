package com.hiretrack.service;

import com.hiretrack.dto.InterviewDtos.*;
import com.hiretrack.entity.Application;
import com.hiretrack.entity.Interview;
import com.hiretrack.entity.InterviewFeedback;
import com.hiretrack.enums.InterviewStatus;
import com.hiretrack.exception.ResourceNotFoundException;
import com.hiretrack.repository.ApplicationRepository;
import com.hiretrack.repository.InterviewFeedbackRepository;
import com.hiretrack.repository.InterviewRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final InterviewFeedbackRepository feedbackRepository;

    public InterviewService(InterviewRepository interviewRepository,
                            ApplicationRepository applicationRepository,
                            InterviewFeedbackRepository feedbackRepository) {
        this.interviewRepository = interviewRepository;
        this.applicationRepository = applicationRepository;
        this.feedbackRepository = feedbackRepository;
    }

    public List<InterviewResponse> getAll() {
        return interviewRepository.findAllByOrderByInterviewDateDescInterviewTimeDesc()
                .stream().map(this::toResponse).toList();
    }

    public List<InterviewResponse> getUpcoming() {
        return interviewRepository
                .findByStatusAndInterviewDateGreaterThanEqualOrderByInterviewDateAscInterviewTimeAsc(
                        InterviewStatus.SCHEDULED, LocalDate.now())
                .stream().map(this::toResponse).toList();
    }

    public InterviewResponse schedule(InterviewRequest req) {
        Application app = applicationRepository.findById(req.applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + req.applicationId));
        Interview interview = new Interview();
        interview.setApplication(app);
        applyRequest(interview, req);
        return toResponse(interviewRepository.save(interview));
    }

    public InterviewResponse update(Long id, InterviewRequest req) {
        Interview interview = findInterview(id);
        applyRequest(interview, req);
        return toResponse(interviewRepository.save(interview));
    }

    public InterviewResponse cancel(Long id) {
        Interview interview = findInterview(id);
        interview.setStatus(InterviewStatus.CANCELLED);
        return toResponse(interviewRepository.save(interview));
    }

    public FeedbackResponse submitFeedback(Long interviewId, FeedbackRequest req, String submittedBy) {
        Interview interview = findInterview(interviewId);
        InterviewFeedback fb = new InterviewFeedback();
        fb.setInterview(interview);
        fb.setRating(req.rating);
        fb.setFeedback(req.feedback);
        fb.setComments(req.comments);
        fb.setSubmittedBy(submittedBy);
        fb = feedbackRepository.save(fb);

        FeedbackResponse res = new FeedbackResponse();
        res.id = fb.getId();
        res.interviewId = interview.getId();
        res.rating = fb.getRating();
        res.feedback = fb.getFeedback();
        res.comments = fb.getComments();
        res.submittedBy = fb.getSubmittedBy();
        res.submittedAt = fb.getSubmittedAt();
        return res;
    }

    private Interview findInterview(Long id) {
        return interviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview not found with id: " + id));
    }

    private void applyRequest(Interview i, InterviewRequest req) {
        i.setInterviewDate(req.interviewDate);
        i.setInterviewTime(req.interviewTime);
        i.setInterviewType(req.interviewType);
        i.setInterviewerName(req.interviewerName);
        i.setMeetingLink(req.meetingLink);
        if (req.status != null) {
            i.setStatus(req.status);
        }
    }

    public InterviewResponse toResponse(Interview i) {
        InterviewResponse res = new InterviewResponse();
        res.id = i.getId();
        res.applicationId = i.getApplication().getId();
        res.candidateName = i.getApplication().getCandidate().getFullName();
        res.jobTitle = i.getApplication().getJob().getTitle();
        res.interviewDate = i.getInterviewDate();
        res.interviewTime = i.getInterviewTime();
        res.interviewType = i.getInterviewType();
        res.interviewerName = i.getInterviewerName();
        res.meetingLink = i.getMeetingLink();
        res.status = i.getStatus();
        return res;
    }
}
