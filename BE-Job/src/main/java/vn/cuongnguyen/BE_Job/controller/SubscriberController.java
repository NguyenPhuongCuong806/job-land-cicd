package vn.cuongnguyen.BE_Job.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchSubscriber;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchSubscriberByEmail;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.service.EmailsService;
import vn.cuongnguyen.BE_Job.service.SubscriberService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class SubscriberController {
    private final SubscriberService subscriberService;
    private final UserService userService;
    private final EmailsService emailsService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @GetMapping("/subscribers")
    @ApiMessage("fetch all subscribers")
    public ResponseEntity<ResFetchSubscriber> handleFetchAllSubscriber() throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }

        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);

        return ResponseEntity.ok().body(this.subscriberService.convertSkillSubscriber(subscriber));

    }

    @GetMapping("/subscribers/job")
    @ApiMessage("fetch all job by subscriber")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllJobBySubscriber(
            @Filter Specification<Job> spec, Pageable pageable) throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }

        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);

        return ResponseEntity.ok().body(this.subscriberService.handleFetchAllByEmail(spec, pageable, subscriber));

    }

    @GetMapping("/subscribers/mail")
    @ApiMessage("fetch all job by subscriber and send mail")
    @Transactional
    public ResponseEntity<List<ResFetchSubscriberByEmail>> handleFetchSubscriberSendMail(
            @Filter Specification<Job> spec, Pageable pageable) throws IdInvalidException {
        List<Subscriber> subscribers = this.subscriberService.handleFetchAllSubscriber();
        List<Subscriber> subscribersFilter = subscribers.stream()
                .filter(x -> x.getSkillSubscribers().size() > 0 || x.getCompanySubscribers().size() > 0)
                .collect(Collectors.toList());

        List<ResFetchSubscriberByEmail> resUserJobs = subscribersFilter.stream()
                .map(x -> this.subscriberService.convertFetchSubscriberMailDTO(x))
                .collect(Collectors.toList());
        for (ResFetchSubscriberByEmail resFetchSubscriberByEmail : resUserJobs) {
            try {
                this.emailsService.sendEmailFromJobTemplate(resFetchSubscriberByEmail.getEmail(),
                        "Các công việc dành cho bạn",
                        "job",
                        resFetchSubscriberByEmail.getName(),
                        resFetchSubscriberByEmail.getUserJobs());
            } catch (Exception e) {
                throw new IdInvalidException("Không thể gửi email, giao dịch sẽ bị hủy");
            }
        }

        return ResponseEntity.ok().body(resUserJobs);
    }

}
