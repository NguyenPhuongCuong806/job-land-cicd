package vn.cuongnguyen.BE_Job.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import jakarta.annotation.PostConstruct;

import java.io.IOException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.TimeCronResume;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchSubscriberByEmail;
import vn.cuongnguyen.BE_Job.repository.TimeCronRepository;
import vn.cuongnguyen.BE_Job.service.EmailsService;
import vn.cuongnguyen.BE_Job.service.FileService;
import vn.cuongnguyen.BE_Job.service.SubscriberService;
import vn.cuongnguyen.BE_Job.util.constant.CronEnum;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@Component
@AllArgsConstructor
public class ScheduledTasks {

    private static final Logger log = LoggerFactory.getLogger(ScheduledTasks.class);
    private final TimeCronRepository timeCronRepository;
    private final FileService fileService;
    private final SubscriberService subscriberService;
    private final EmailsService emailsService;

    @Scheduled(cron = "0 0 0 * * ?")
    @Transactional
    public void handleClearFileResume() throws IOException {
        TimeCronResume timeCronResume = this.timeCronRepository.findByCronEnum(CronEnum.NOTWORK);
        Instant currentTime = Instant.now();
        timeCronResume.setCreatedAt(currentTime);
        timeCronResume.setCronEnum(CronEnum.NOTWORK);
        this.timeCronRepository.save(timeCronResume);
        this.fileService.handleCronResume();

    }

    @Transactional
    public void handleCronResume() throws IOException {

        TimeCronResume timeCronResume = this.timeCronRepository.findByCronEnum(CronEnum.NOTWORK);
        if (timeCronResume == null) {
            TimeCronResume timeCronResumeSave = new TimeCronResume();
            timeCronResumeSave.setCronEnum(CronEnum.NOTWORK);
            timeCronResumeSave.setCreatedAt(Instant.now());
            this.timeCronRepository.save(timeCronResumeSave);
        } else {
            Instant currentTime = Instant.now();
            Instant timeDB = timeCronResume.getCreatedAt();

            Instant timeAfterFiveDays = timeDB.plus(5, ChronoUnit.DAYS);
            if (currentTime.isAfter(timeAfterFiveDays) || currentTime.equals(timeAfterFiveDays)) {
                timeCronResume.setCreatedAt(currentTime);
                this.timeCronRepository.save(timeCronResume);
                this.fileService.handleCronResume();
            }
        }

        log.info("The time resume is now {}");
    }

    @Transactional
    public void handleCronMail() throws IOException, IdInvalidException {
        TimeCronResume timeCronResume = this.timeCronRepository.findByCronEnum(CronEnum.MAIL);
        if (timeCronResume == null) {
            TimeCronResume timeCronResumeSave = new TimeCronResume();
            timeCronResumeSave.setCronEnum(CronEnum.MAIL);
            timeCronResumeSave.setCreatedAt(Instant.now());
            this.timeCronRepository.save(timeCronResumeSave);
        } else {
            Instant currentTime = Instant.now();
            Instant timeDB = timeCronResume.getCreatedAt();

            Instant timeAfterFiveDays = timeDB.plus(1, ChronoUnit.DAYS);
            if (currentTime.isAfter(timeAfterFiveDays) ||
                    currentTime.equals(timeAfterFiveDays)) {
                timeCronResume.setCreatedAt(currentTime);
                this.timeCronRepository.save(timeCronResume);
                List<ResFetchSubscriberByEmail> resFetchSubscriberByEmails = this.subscriberService
                        .handleSendMailSubscriber();
                for (ResFetchSubscriberByEmail resFetchSubscriberByEmail : resFetchSubscriberByEmails) {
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
            }
        }

        log.info("The time send mail is now {}");
    }

    @Scheduled(cron = "0 0 10 * * ?")
    @Transactional
    public void handleSendMail() throws IdInvalidException {
        TimeCronResume timeCronMail = this.timeCronRepository.findByCronEnum(CronEnum.MAIL);
        Instant currentTime = Instant.now();
        timeCronMail.setCreatedAt(currentTime);
        timeCronMail.setCronEnum(CronEnum.MAIL);
        this.timeCronRepository.save(timeCronMail);
        List<ResFetchSubscriberByEmail> resFetchSubscriberByEmails = this.subscriberService
                .handleSendMailSubscriber();
        for (ResFetchSubscriberByEmail resFetchSubscriberByEmail : resFetchSubscriberByEmails) {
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
    }

    @PostConstruct
    public void handleStart() throws IOException, IdInvalidException {
        TimeCronResume timeCronResume = this.timeCronRepository.findByCronEnum(CronEnum.NOTWORK);
        TimeCronResume timeCronMail = this.timeCronRepository.findByCronEnum(CronEnum.MAIL);
        Instant currentTime = Instant.now();
        if (timeCronResume == null
                || timeCronResume.getCreatedAt().plus(5, ChronoUnit.DAYS).isBefore(currentTime)) {
            log.info("Tác vụ không chạy vào lúc 00:00, chạy bù khi khởi động: {}", currentTime);
            handleCronResume();
        }
        if (timeCronMail == null
                || timeCronMail.getCreatedAt().plus(1, ChronoUnit.DAYS).isBefore(currentTime)) {
            handleCronMail();

        }

    }
}