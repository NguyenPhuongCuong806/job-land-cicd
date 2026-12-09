package vn.cuongnguyen.BE_Job.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;
import java.time.Instant;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.ResumeJob;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.request.ReqApplyJob;
import vn.cuongnguyen.BE_Job.domain.request.ReqResumeJobByJobAndEmail;
import vn.cuongnguyen.BE_Job.domain.request.ReqUpdateResumeApplyDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.resume.ResFetchResumeJobDTO;
import vn.cuongnguyen.BE_Job.service.EmailsService;
import vn.cuongnguyen.BE_Job.service.JobService;
import vn.cuongnguyen.BE_Job.service.ResumeJobService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.constant.ResumeEnum;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class ResumeJobController {
    private final ResumeJobService resumeJobService;
    private final JobService jobService;
    private final UserService userService;
    private final EmailsService emailsService;

    @PostMapping("/resume-apply-job")
    @ApiMessage("apply job is success")
    @Transactional
    public ResponseEntity<ResFetchResumeJobDTO> handleApplyJob(@RequestBody @Valid ReqApplyJob reqApplyJob)
            throws IdInvalidException {
        Job job = this.jobService.handleFetchJobById(reqApplyJob.getJob().getId());
        Instant currentTime = Instant.now();
        if (job == null) {
            throw new IdInvalidException("job không tồn tại");
        }
        User user = this.userService.handleGetUserByUsername(reqApplyJob.getEmail());
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }
        if (currentTime.isAfter(job.getEndDate()) || job.isActive() == false) {
            throw new IdInvalidException("job tạm dừng ứng tuyển");
        }
        if (reqApplyJob.getUrl() == null || reqApplyJob.getUrl() == "undefined") {
            throw new IdInvalidException("url không được để trống");
        }
        ResumeJob resumeJobSave = null;
        ResumeJob resumeJobCurrent = this.resumeJobService.handleFetchResumeJobByEmailAndJob(job,
                reqApplyJob.getEmail());
        if (resumeJobCurrent != null) {
            resumeJobCurrent.setEmail(reqApplyJob.getEmail());
            resumeJobCurrent.setUrl(reqApplyJob.getUrl());
            resumeJobCurrent.setName(reqApplyJob.getName());
            resumeJobCurrent.setLetter(reqApplyJob.getLetter());
            resumeJobCurrent.setJob(job);
            resumeJobSave = this.resumeJobService.handleApplyJob(resumeJobCurrent);
        } else {
            ResumeJob resumeJob = new ResumeJob();
            resumeJob.setEmail(reqApplyJob.getEmail());
            resumeJob.setUrl(reqApplyJob.getUrl());
            resumeJob.setName(reqApplyJob.getName());
            resumeJob.setLetter(reqApplyJob.getLetter());
            resumeJob.setJob(job);
            resumeJobSave = this.resumeJobService.handleApplyJob(resumeJob);
        }

        try {
            this.emailsService.sendEmailFromApplyTemplate(user.getEmail(),
                    "Bạn đã apply thành công",
                    "apply",
                    user.getName(),
                    resumeJobSave.getJob());
        } catch (Exception e) {
            throw new IdInvalidException("Không thể gửi email, giao dịch sẽ bị hủy");
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(this.resumeJobService.convertResumeJob(resumeJobSave));
    }

    @GetMapping("/resume-apply-job")
    @ApiMessage("fetch all resume applied job")
    public ResponseEntity<ResultPaginationDTO> handleFetchAll(@Filter Specification<ResumeJob> spec, Pageable pageable)
            throws IdInvalidException {
        String email = SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }
        return ResponseEntity.ok().body(this.resumeJobService.handleFetchAll(spec, pageable, user.getCompany()));
    }

    @PutMapping("/resume-apply-job")
    @ApiMessage("update resume applied")
    @Transactional
    public ResponseEntity<ResFetchResumeJobDTO> handleUpdateResumeJob(
            @RequestBody @Valid ReqUpdateResumeApplyDTO applyDTO) throws IdInvalidException {
        ResumeJob resumeJob = this.resumeJobService.handleFetchById(applyDTO.getId());
        if (resumeJob == null) {
            throw new IdInvalidException("không tìm thấy resume applied");
        }

        resumeJob.setStatus(applyDTO.getStatus());
        ResumeJob resumeJobSave = this.resumeJobService.handleUpdateResumeJob(resumeJob);

        if (resumeJobSave.getStatus() == ResumeEnum.REJECTED) {
            try {
                this.emailsService.sendEmailFromReviewTemplate(resumeJob.getEmail(),
                        "Nhà tuyển dụng đã đánh giá hồ sơ",
                        "reject",
                        resumeJob.getName(),
                        resumeJobSave);
            } catch (Exception e) {
                throw new IdInvalidException("Không thể gửi email, giao dịch sẽ bị hủy");
            }
        } else {
            try {
                this.emailsService.sendEmailFromRejectTemplate(resumeJob.getEmail(),
                        "Trạng thái hồ sơ đã apply",
                        "review",
                        resumeJob.getName(),
                        resumeJobSave);
            } catch (Exception e) {
                throw new IdInvalidException("Không thể gửi email, giao dịch sẽ bị hủy");
            }
        }

        return ResponseEntity.ok().body(this.resumeJobService.convertResumeJob(resumeJobSave));
    }

    @GetMapping("/resume-apply-job-client")
    @ApiMessage("fetch job apply by client")
    public ResponseEntity<ResultPaginationDTO> handleFetchJobAppliedByClient(
            @Filter Specification<ResumeJob> spec, Pageable pageable) throws IdInvalidException {
        String email = SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
        if (email == null) {
            throw new IdInvalidException("vui lòng login");
        }

        return ResponseEntity.ok().body(this.resumeJobService.handleFetchAllByEmail(spec, pageable, email));

    }

    @PostMapping("/resume-apply-job-client")
    @ApiMessage("fetch resume job by client")
    public ResponseEntity<ResFetchResumeJobDTO> handleFetchResumeJobByJobAndEmail(
            @RequestBody @Valid ReqResumeJobByJobAndEmail reqResumeJobByJobAndEmail) throws IdInvalidException {
        if (reqResumeJobByJobAndEmail.getJob() == null) {
            throw new IdInvalidException("job không tồn tại");
        }
        Job job = this.jobService.handleFetchJobById(reqResumeJobByJobAndEmail.getJob().getId());
        if (job == null) {
            throw new IdInvalidException("job không tồn tại");
        }

        User user = this.userService.handleGetUserByUsername(reqResumeJobByJobAndEmail.getEmail());
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }

        ResumeJob resumeJob = this.resumeJobService.handleFetchResumeJobByEmailAndJob(job,
                reqResumeJobByJobAndEmail.getEmail());
        return ResponseEntity.ok().body(this.resumeJobService.convertResumeJob(resumeJob));
    }

}
