package vn.cuongnguyen.BE_Job.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;
import java.util.List;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Resume;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.resume.ResCreateResumeDTO;
import vn.cuongnguyen.BE_Job.domain.response.resume.ResFindResumeDTO;
import vn.cuongnguyen.BE_Job.service.ResumeService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class ResumeController {
    private final ResumeService resumeService;
    private final UserService userService;

    @PostMapping("/resumes")
    @ApiMessage("create a new resume")
    public ResponseEntity<ResCreateResumeDTO> handleCreateResume(@RequestBody @Valid Resume resume)
            throws IdInvalidException {
        User user = this.userService.handleFetchUserById(resume.getUser().getId());
        if (user == null) {
            throw new IdInvalidException("Không tìm thấy user");
        }

        Resume resumeSave = null;

        Resume resumeCurrent = this.resumeService.handleFetchResumeByUser(user);
        if (resumeCurrent != null) {
            resumeSave = this.resumeService.handleUpdateURl(resumeCurrent, resume);
        } else {
            resume.setUser(user);
            resumeSave = this.resumeService.handleCreateResume(resume);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(this.resumeService.convertCreateResume(resumeSave));
    }

    @PutMapping("/resumes")
    @ApiMessage("update a new resume")
    public ResponseEntity<ResCreateResumeDTO> handleUpdateResume(@RequestBody @Valid Resume resume)
            throws IdInvalidException {
        Resume resumeCurrent = this.resumeService.handleFetchResumeById(resume.getId());
        if (resumeCurrent == null) {
            throw new IdInvalidException("resume không tồn tại");
        }

        Resume resumeSave = this.resumeService.handleUpdateResume(resumeCurrent, resume);
        return ResponseEntity.ok().body(this.resumeService.convertCreateResume(resumeSave));
    }

    @GetMapping("/resumes")
    @ApiMessage("fetch all resume")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllResume(@Filter Specification<Resume> spec,
            Pageable pageable) {
        return ResponseEntity.ok().body(this.resumeService.handleFetchAllResume(spec, pageable));
    }

    @GetMapping("/resumes/{id}")
    @ApiMessage("fetch a resume")
    public ResponseEntity<ResFindResumeDTO> handleFetchResumeById(@PathVariable("id") long id)
            throws IdInvalidException {
        Resume resume = this.resumeService.handleFetchResumeById(id);
        if (resume == null) {
            throw new IdInvalidException("resume không tồn tại");
        }

        return ResponseEntity.ok().body(this.resumeService.convertResume(resume));
    }

    @GetMapping("/resumes-by-user/{id}")
    @ApiMessage("fetch a resume by user")
    public ResponseEntity<ResFindResumeDTO> handleFetchResumeByUser(
            @PathVariable("id") long id) throws IdInvalidException {
        User user = this.userService.handleFetchUserById(id);
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }
        Resume resume = this.resumeService.handleFetchResumeByUser(user);

        return ResponseEntity.ok().body(this.resumeService.convertResume(resume));
    }
}
