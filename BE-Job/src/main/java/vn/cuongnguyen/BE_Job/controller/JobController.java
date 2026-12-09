package vn.cuongnguyen.BE_Job.controller;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.turkraft.springfilter.boot.Filter;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.Role;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResCreateJobDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchJobDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.service.ActionJobService;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.JobService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class JobController {
    private final JobService jobService;
    private final CompanyService companyService;
    private final UserService userService;
    private final ActionJobService actionJobService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @PostMapping("/jobs")
    @ApiMessage("create a new job")
    public ResponseEntity<ResCreateJobDTO> handleCreateJob(@RequestBody Job job) throws IdInvalidException {
        if (job.getAction() == null
                && (job.getName() == null || job.getLocation() == null || job.getDescription() == null
                        || job.getStartDate() == null || job.getEndDate() == null)) {
            throw new IdInvalidException("vui lòng nhập đủ thông tin để tạo job");
        }
        Instant timeAfterStartDate = job.getStartDate().plus(7, ChronoUnit.DAYS);
        if (job.getEndDate().isBefore(timeAfterStartDate)) {
            throw new IdInvalidException("Thời gian kết thúc phải sau thời gian bắt đầu ít nhất 7 ngày");
        }
        if (job.getCompany() != null) {
            Company company = this.companyService.handleFetchCompanyByID(job.getCompany().getId());
            if (company == null || company.isStatus() == false) {
                throw new IdInvalidException("không tìm thấy công ty");
            }

            job.setCompany(company);
        }
        String email = this.getEmailUser();
        Job jobSave = null;
        if ((email != null && !email.isEmpty())) {
            User user = this.userService.handleGetUserByUsername(email);
            if (user != null) {
                Role role = user.getRole();
                if (role != null) {
                    if (role.getName().equals("SUPER_ADMIN")) {
                        jobSave = this.jobService.handleCreateJob(job);
                    } else {
                        jobSave = this.actionJobService.handleSendReqCreateJob(job);
                    }
                } else {
                    throw new IdInvalidException("bạn không có quyền");
                }
            } else {
                throw new IdInvalidException("bạn không có quyền");
            }
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(this.jobService.convertJobDTO(jobSave));
    }

    @GetMapping("/jobs/{id}")
    @ApiMessage("fetch a job")
    public ResponseEntity<ResFetchJobDTO> handleFetchJobById(@PathVariable("id") long id) throws IdInvalidException {
        Job job = this.jobService.handleFetchJobById(id);
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }

        return ResponseEntity.ok().body(this.jobService.convertFetchJobDTO(job));
    }

    @GetMapping("/jobs")
    @ApiMessage("fetch all job")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllJob(
            @Filter Specification<Job> spec, Pageable pageable) throws IdInvalidException {
        String email = this.getEmailUser();
        ResultPaginationDTO paginationDTO = null;
        if ((email != null && !email.isEmpty())) {
            User user = this.userService.handleGetUserByUsername(email);
            if (user != null) {
                Role role = user.getRole();
                if (role != null) {
                    if (role.getName().equals("SUPER_ADMIN")) {
                        paginationDTO = this.jobService.handleFetchAllJob(spec, pageable, null);
                    } else {
                        paginationDTO = this.jobService.handleFetchAllJob(spec, pageable, user.getCompany());
                    }
                }
            } else {
                paginationDTO = this.jobService.handleFetchAllJob(spec, pageable, null);
            }
        }
        return ResponseEntity.ok().body(paginationDTO);
    }

    @GetMapping("/jobs-wait")
    @ApiMessage("fetch all job")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllJobWait(
            @Filter Specification<Job> spec, Pageable pageable) throws IdInvalidException {
        String email = this.getEmailUser();
        ResultPaginationDTO paginationDTO = null;
        if ((email != null && !email.isEmpty())) {
            User user = this.userService.handleGetUserByUsername(email);
            if (user != null) {
                Role role = user.getRole();
                if (role != null) {
                    if (role.getName().equals("SUPER_ADMIN")) {
                        paginationDTO = this.jobService.handleFetchAllJobWait(spec, pageable, null);
                    } else {
                        paginationDTO = this.jobService.handleFetchAllJobWait(spec, pageable, user.getCompany());
                    }
                } else {
                    throw new IdInvalidException("bạn không có quyền");
                }
            } else {
                throw new IdInvalidException("bạn không có quyền");
            }
        }
        return ResponseEntity.ok().body(paginationDTO);
    }

    @PutMapping("/jobs")
    @ApiMessage("update a job")
    public ResponseEntity<ResFetchJobDTO> handleUpdateJob(@RequestBody Job job) throws IdInvalidException {
        Job jobDB = this.jobService.handleFetchJobById(job.getId());
        if (jobDB == null) {
            throw new IdInvalidException("không tìm thấy job");
        }
        Instant timeAfterStartDate = job.getStartDate().plus(7, ChronoUnit.DAYS);
        if (job.getEndDate().isBefore(timeAfterStartDate)) {
            throw new IdInvalidException("Thời gian kết thúc phải sau thời gian bắt đầu ít nhất 7 ngày");
        }
        String email = this.getEmailUser();
        Job jobChange = null;
        if (email != null && !email.isEmpty()) {
            User user = this.userService.handleGetUserByUsername(email);
            if (user != null) {
                Role role = user.getRole();
                if (role != null) {
                    if (role.getName().equals("SUPER_ADMIN")) {
                        jobChange = this.jobService.handleUpdateJob(jobDB, job);
                    } else {
                        jobChange = this.actionJobService.handleSendReqUpdateJob(jobDB, job);
                    }
                } else {
                    throw new IdInvalidException("bạn không có quyền");
                }
            } else {
                throw new IdInvalidException("bạn không có quyền");
            }
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(this.jobService.convertFetchJobDTO(jobChange));
    }

    @DeleteMapping("/jobs/{id}")
    @ApiMessage("delete a job")
    public ResponseEntity<Void> handleDeleteJob(@PathVariable("id") long id) throws IdInvalidException {
        Job jobDB = this.jobService.handleFetchJobById(id);
        if (jobDB == null) {
            throw new IdInvalidException("không tìm thấy job");
        }

        String email = this.getEmailUser();
        if (email != null && !email.isEmpty()) {
            User user = this.userService.handleGetUserByUsername(email);
            if (user != null) {
                Role role = user.getRole();
                if (role != null) {
                    if (role.getName().equals("SUPER_ADMIN")) {
                        if (jobDB.isActive() == true) {
                            throw new IdInvalidException("job đang được sử dụng");
                        }
                        this.jobService.handleDeleteJob(jobDB);
                    } else {
                        this.actionJobService.handleSendReqDeleteJob(jobDB);
                    }
                } else {
                    throw new IdInvalidException("bạn không có quyền");
                }
            } else {
                throw new IdInvalidException("bạn không có quyền");
            }
        }

        return ResponseEntity.status(HttpStatus.OK).body(null);
    }

}
