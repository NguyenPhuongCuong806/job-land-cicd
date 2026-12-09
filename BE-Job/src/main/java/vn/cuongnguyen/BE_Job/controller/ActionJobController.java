package vn.cuongnguyen.BE_Job.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchJobDTO;
import vn.cuongnguyen.BE_Job.service.ActionJobService;
import vn.cuongnguyen.BE_Job.service.JobService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class ActionJobController {
    private final JobService jobService;
    private final ActionJobService actionJobService;

    @PostMapping("/jobs/action-pass-create")
    @ApiMessage("action pass a new job")
    public ResponseEntity<ResFetchJobDTO> handleActionPassJob(@RequestBody Job job)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Job currentJob = this.jobService.handleFetchJobById(job.getId());
        if (currentJob == null) {
            throw new IdInvalidException("không tìm thấy job");
        }

        Job jobSave = this.actionJobService.handleActionPassJob(currentJob);

        return ResponseEntity.ok().body(this.jobService.convertFetchJobDTO(jobSave));
    }

    @DeleteMapping("/jobs/action-reject-create/{id}")
    @ApiMessage("action reject a job")
    public ResponseEntity<Void> handleActionRejectCreateJob(@PathVariable("id") long id)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Job job = this.jobService.handleFetchJobById(id);
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }

        if (job.getAction() == null && job.getWaitActive() == null) {
            throw new IdInvalidException("job đã được duyệt");
        }
        this.actionJobService.handleRejectCreateJob(job);
        return ResponseEntity.ok().body(null);
    }

    @DeleteMapping("/jobs/action-reject-update/{id}")
    @ApiMessage("action reject update a job")
    public ResponseEntity<Void> handleActionRejectUpdateJob(@PathVariable("id") long id)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Job job = this.jobService.handleFetchJobById(id);
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }

        if (job.getAction() == null && job.getWaitActive() == null) {
            throw new IdInvalidException("job đã được duyệt");
        }
        this.actionJobService.handleRejectUpdateJob(job);
        return ResponseEntity.ok().body(null);
    }

    @DeleteMapping("/jobs/action-reject-delete/{id}")
    @ApiMessage("action reject delete a job")
    public ResponseEntity<Void> handleActionRejectDeleteJob(@PathVariable("id") long id)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Job job = this.jobService.handleFetchJobById(id);
        if (job == null) {
            throw new IdInvalidException("không tìm thấy job");
        }

        if (job.getAction() == null && job.getWaitActive() == null) {
            throw new IdInvalidException("job đã được duyệt");
        }
        this.actionJobService.handleRejectDeleteJob(job);
        return ResponseEntity.ok().body(null);
    }

}
