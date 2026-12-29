package com.hiretrack.config;

import com.hiretrack.entity.*;
import com.hiretrack.enums.ApplicationStatus;
import com.hiretrack.enums.InterviewStatus;
import com.hiretrack.enums.JobStatus;
import com.hiretrack.enums.Role;
import com.hiretrack.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final CandidateRepository candidateRepository;
    private final ApplicationRepository applicationRepository;
    private final InterviewRepository interviewRepository;
    private final InterviewFeedbackRepository feedbackRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           JobRepository jobRepository,
                           CandidateRepository candidateRepository,
                           ApplicationRepository applicationRepository,
                           InterviewRepository interviewRepository,
                           InterviewFeedbackRepository feedbackRepository,
                           NotificationRepository notificationRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
        this.candidateRepository = candidateRepository;
        this.applicationRepository = applicationRepository;
        this.interviewRepository = interviewRepository;
        this.feedbackRepository = feedbackRepository;
        this.notificationRepository = notificationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        // 1. Seed Users
        User admin = new User();
        admin.setFullName("Alex Morgan");
        admin.setEmail("admin@hiretrack.com");
        admin.setPassword(passwordEncoder.encode("Admin@123"));
        admin.setRole(Role.ADMIN);
        admin.setPhone("+1-555-0100");
        admin = userRepository.save(admin);

        User recruiter = new User();
        recruiter.setFullName("Maya Patel");
        recruiter.setEmail("recruiter@hiretrack.com");
        recruiter.setPassword(passwordEncoder.encode("Recruiter@123"));
        recruiter.setRole(Role.RECRUITER);
        recruiter.setPhone("+1-555-0101");
        recruiter = userRepository.save(recruiter);

        User candidateUser = new User();
        candidateUser.setFullName("Jordan Lee");
        candidateUser.setEmail("jordan.lee@example.com");
        candidateUser.setPassword(passwordEncoder.encode("Candidate@123"));
        candidateUser.setRole(Role.CANDIDATE);
        candidateUser.setPhone("+1-555-0201");
        candidateUser = userRepository.save(candidateUser);

        // 2. Seed Jobs
        Job j1 = createJob("Product Designer", "Design intuitive user experiences for HireTrack.", "Design", "Remote", new BigDecimal("115000"), "Full-time", JobStatus.ACTIVE, admin);
        Job j2 = createJob("Senior Software Engineer", "Build scalable Java/Spring Boot and React applications.", "Engineering", "Hybrid", new BigDecimal("145000"), "Full-time", JobStatus.ACTIVE, admin);
        Job j3 = createJob("Growth Marketing Lead", "Lead demand generation and product-led growth campaigns.", "Marketing", "On-site", new BigDecimal("120000"), "Full-time", JobStatus.IN_REVIEW, recruiter);
        Job j4 = createJob("Data Analyst", "Analyze hiring funnel metrics and create executive dashboards.", "Analytics", "Remote", new BigDecimal("95000"), "Full-time", JobStatus.ACTIVE, recruiter);
        jobRepository.saveAll(List.of(j1, j2, j3, j4));

        // 3. Seed Candidates
        Candidate c1 = createCandidate("Jordan Lee", "jordan.lee@example.com", "+1-555-0201", "Figma, UI/UX, Prototyping, Design Systems", 5, candidateUser);
        Candidate c2 = createCandidate("Sam Rivera", "sam.rivera@example.com", "+1-555-0202", "Java, Spring Boot, React, MySQL, AWS", 7, null);
        Candidate c3 = createCandidate("Taylor Kim", "taylor.kim@example.com", "+1-555-0203", "SEO, Paid Ads, HubSpot, Growth Strategy", 4, null);
        Candidate c4 = createCandidate("Priya Nair", "priya.nair@example.com", "+1-555-0204", "SQL, Python, Tableau, Excel", 3, null);
        Candidate c5 = createCandidate("David Chen", "david.chen@example.com", "+1-555-0205", "TypeScript, React, Node.js, Tailwind CSS", 6, null);
        candidateRepository.saveAll(List.of(c1, c2, c3, c4, c5));

        // 4. Seed Applications
        Application a1 = createApp(c1, j1, ApplicationStatus.INTERVIEW, "Strong portfolio.");
        Application a2 = createApp(c2, j2, ApplicationStatus.INTERVIEW, "Passed coding screen.");
        Application a3 = createApp(c3, j3, ApplicationStatus.SCREENING, "Reviewing campaign case studies.");
        Application a4 = createApp(c4, j4, ApplicationStatus.OFFERED, "Offer sent pending signature.");
        Application a5 = createApp(c5, j2, ApplicationStatus.HIRED, "Accepted offer and signed.");
        Application a6 = createApp(c1, j2, ApplicationStatus.APPLIED, "Cross-functional interest.");
        applicationRepository.saveAll(List.of(a1, a2, a3, a4, a5, a6));

        // 5. Seed Interviews
        Interview i1 = createInterview(a1, LocalDate.now().plusDays(1), LocalTime.of(10, 30), "Round 2 - Design Review", "Alex Morgan", "https://meet.hiretrack.com/design-1");
        Interview i2 = createInterview(a2, LocalDate.now().plusDays(1), LocalTime.of(13, 0), "Technical Interview", "Maya Patel", "https://meet.hiretrack.com/eng-2");
        Interview i3 = createInterview(a3, LocalDate.now().plusDays(2), LocalTime.of(15, 15), "Intro Call", "Maya Patel", "https://meet.hiretrack.com/mkt-3");
        interviewRepository.saveAll(List.of(i1, i2, i3));

        // 6. Seed Sample Feedback
        InterviewFeedback fb = new InterviewFeedback();
        fb.setInterview(i1);
        fb.setRating(5);
        fb.setFeedback("Excellent product thinking and communication.");
        fb.setComments("Recommended for final round.");
        fb.setSubmittedBy("Alex Morgan");
        feedbackRepository.save(fb);

        // 7. Seed Notifications
        Notification n1 = new Notification();
        n1.setUser(admin);
        n1.setTitle("New application received");
        n1.setMessage("Jordan Lee applied for Product Designer.");
        n1.setReadStatus(false);

        Notification n2 = new Notification();
        n2.setUser(admin);
        n2.setTitle("Interview scheduled");
        n2.setMessage("Technical interview with Sam Rivera is scheduled.");
        n2.setReadStatus(false);
        notificationRepository.saveAll(List.of(n1, n2));
    }

    private Job createJob(String title, String desc, String dept, String loc, BigDecimal salary, String type, JobStatus status, User creator) {
        Job j = new Job();
        j.setTitle(title);
        j.setDescription(desc);
        j.setDepartment(dept);
        j.setLocation(loc);
        j.setSalary(salary);
        j.setEmploymentType(type);
        j.setStatus(status);
        j.setCreatedBy(creator);
        return j;
    }

    private Candidate createCandidate(String name, String email, String phone, String skills, int exp, User user) {
        Candidate c = new Candidate();
        c.setFullName(name);
        c.setEmail(email);
        c.setPhone(phone);
        c.setSkills(skills);
        c.setExperienceYears(exp);
        c.setUser(user);
        return c;
    }

    private Application createApp(Candidate c, Job j, ApplicationStatus status, String notes) {
        Application a = new Application();
        a.setCandidate(c);
        a.setJob(j);
        a.setStatus(status);
        a.setNotes(notes);
        return a;
    }

    private Interview createInterview(Application a, LocalDate date, LocalTime time, String type, String interviewer, String link) {
        Interview i = new Interview();
        i.setApplication(a);
        i.setInterviewDate(date);
        i.setInterviewTime(time);
        i.setInterviewType(type);
        i.setInterviewerName(interviewer);
        i.setMeetingLink(link);
        i.setStatus(InterviewStatus.SCHEDULED);
        return i;
    }
}
