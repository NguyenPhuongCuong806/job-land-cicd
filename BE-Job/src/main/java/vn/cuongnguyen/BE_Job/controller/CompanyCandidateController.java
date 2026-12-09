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
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.CompanyCandidate;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.candidate.ResSearchCandidateDTO;
import vn.cuongnguyen.BE_Job.pks.CompanyCandidatePK;
import vn.cuongnguyen.BE_Job.service.CompanyCandidateService;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class CompanyCandidateController {
    private final CompanyCandidateService companyCandidateService;
    private final CompanyService companyService;
    private final UserService userService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @PostMapping("/candidates")
    @ApiMessage("save candidate success")
    public ResponseEntity<ResSearchCandidateDTO> handleSaveCandidate(@RequestBody CompanyCandidatePK companyCandidatePK)
            throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(companyCandidatePK.getCompany().getId());
        if (company == null) {
            throw new IdInvalidException("không tìm thấy công ty");
        }

        User user = this.userService.handleFetchUserById(companyCandidatePK.getUser().getId());
        if (user == null || user.getCompany() != null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        CompanyCandidate companyCandidate = this.companyCandidateService.handleSaveCandidate(company, user);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(this.companyCandidateService.convertCandidate(companyCandidate));
    }

    @GetMapping("/candidates")
    @ApiMessage("fetch all candidate")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllCandidate(
            @Filter Specification<CompanyCandidate> spec, Pageable pageable) {

        String email = this.getEmailUser();
        User user = this.userService.handleGetUserByUsername(email);

        return ResponseEntity.ok()
                .body(this.companyCandidateService.handleFetchAllCandidateSave(spec, pageable, user.getCompany()));
    }

    @DeleteMapping("/candidates/{companyId}/{userId}")
    @ApiMessage("delete saved candidate")
    public ResponseEntity<Void> handleDeleteCandidate(@PathVariable("companyId") long companyId,
            @PathVariable("userId") long userId) throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(companyId);
        if (company == null) {
            throw new IdInvalidException("không tìm thấy công ty");
        }

        User user = this.userService.handleFetchUserById(userId);
        if (user == null || user.getCompany() != null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        CompanyCandidatePK companyCandidatePK = new CompanyCandidatePK();
        companyCandidatePK.setCompany(company);
        companyCandidatePK.setUser(user);

        CompanyCandidate companyCandidate = this.companyCandidateService.handleFetchById(companyCandidatePK);
        if (companyCandidate == null) {
            throw new IdInvalidException("không tìm thấy candidate đã lưu");
        }

        return ResponseEntity.ok().body(this.companyCandidateService.handleDeleteSavedCandidate(companyCandidate));
    }
}
