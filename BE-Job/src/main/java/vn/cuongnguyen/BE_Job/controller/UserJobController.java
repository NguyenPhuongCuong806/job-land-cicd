package vn.cuongnguyen.BE_Job.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.UserJob;
import vn.cuongnguyen.BE_Job.domain.response.ResUserJob;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.pks.UserJobPK;
import vn.cuongnguyen.BE_Job.service.JobService;
import vn.cuongnguyen.BE_Job.service.UserJobService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class UserJobController {
    private final UserJobService userJobService;
    private final UserService userService;
    private final JobService jobService;

    @PostMapping("/user-job")
    @ApiMessage("user save job success")
    public ResponseEntity<ResUserJob> handleSaveJob(@RequestBody UserJobPK userJobPK) throws IdInvalidException {
        Job job = this.jobService.handleFetchJobById(userJobPK.getJob().getId());
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }
        User user = this.userService.handleFetchUserById(userJobPK.getUser().getId());
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        UserJob userJob = this.userJobService.handleSaveJob(user, job);

        return ResponseEntity.status(HttpStatus.CREATED).body(this.userJobService.convertUserJob(userJob));
    }

    @DeleteMapping("/user-job/{userId}/{jobId}")
    @ApiMessage("delete job save success")
    public ResponseEntity<Void> handleDeleteJobSave(@PathVariable("userId") long userId,
            @PathVariable("jobId") long jobId) throws IdInvalidException {
        UserJobPK userJobPK = new UserJobPK();
        Job job = this.jobService.handleFetchJobById(jobId);
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }
        User user = this.userService.handleFetchUserById(userId);
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        userJobPK.setUser(user);
        userJobPK.setJob(job);
        UserJob userJob = this.userJobService.handleFetchSaveJobById(userJobPK);
        if (userJob == null) {
            throw new IdInvalidException("không tìm thấy job đã lưu");
        }

        return ResponseEntity.ok().body(this.userJobService.handleDeleteSaveJob(userJob));
    }

    @GetMapping("/user-job")
    @ApiMessage("fetch all job save success")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllJobSave(
            @Filter Specification<UserJob> spec, Pageable pageable) throws IdInvalidException {
        String email = SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
        if (email == null) {
            throw new IdInvalidException("vui lòng login");
        }
        return ResponseEntity.ok().body(this.userJobService.handleFetchAllByEmail(spec, pageable, email));
    }

    @GetMapping("/user-job/{userId}/{jobId}")
    @ApiMessage("fetch a job save success")
    public ResponseEntity<ResUserJob> handleFetchJobSaveById(@PathVariable("userId") long userId,
            @PathVariable("jobId") long jobId) throws IdInvalidException {
        UserJobPK userJobPK = new UserJobPK();
        Job job = this.jobService.handleFetchJobById(jobId);
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }
        User user = this.userService.handleFetchUserById(userId);
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        userJobPK.setUser(user);
        userJobPK.setJob(job);
        UserJob userJob = this.userJobService.handleFetchSaveJobById(userJobPK);
        if (userJob == null) {
            throw new IdInvalidException("không tìm thấy job đã lưu");
        }

        return ResponseEntity.ok().body(this.userJobService.convertUserJob(userJob));
    }
}
