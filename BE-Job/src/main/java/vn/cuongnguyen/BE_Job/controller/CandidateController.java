package vn.cuongnguyen.BE_Job.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.candidate.ResSearchCandidateDTO;
import vn.cuongnguyen.BE_Job.service.CandidateService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class CandidateController {
    private final CandidateService candidateService;
    private final UserService userService;

    @GetMapping("/candidates/search")
    @ApiMessage("search candidate success")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllSubBySkill(
            @Filter Specification<User> spec, Pageable pageable) {
        return ResponseEntity.ok().body(this.candidateService.handleFetchAllSubBySkill(spec, pageable));
    }

    @GetMapping("/candidates/search/{id}")
    @ApiMessage("fetch candidate search by id")
    public ResponseEntity<ResSearchCandidateDTO> handleFetchCandidateSearchById(@PathVariable("id") long id) {
        User user = this.userService.handleFetchUserById(id);
        return ResponseEntity.ok().body(this.candidateService.convertCandidateSearch(user));
    }
}
