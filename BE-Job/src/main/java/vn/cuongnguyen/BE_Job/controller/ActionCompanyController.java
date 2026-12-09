package vn.cuongnguyen.BE_Job.controller;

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
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchJobDTO;
import vn.cuongnguyen.BE_Job.service.ActionCompanyService;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.RegisterCompanyService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class ActionCompanyController {

    private final CompanyService companyService;
    private final ActionCompanyService actionCompanyService;

    @PostMapping("/companies/action-pass-create")
    @ApiMessage("action pass a new company")
    public ResponseEntity<Company> handleActionPassJob(@RequestBody Company company)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Company currentCompany = this.companyService.handleFetchCompanyByID(company.getId());
        if (currentCompany == null) {
            throw new IdInvalidException("không tìm thấy company");
        }

        Company jobSave = this.actionCompanyService.handleActionPassJob(currentCompany);

        return ResponseEntity.ok().body(jobSave);
    }

    @DeleteMapping("/companies/action-reject-update/{id}")
    @ApiMessage("action reject update a company")
    public ResponseEntity<Void> handleActionRejectUpdateJob(@PathVariable("id") long id)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Company company = this.companyService.handleFetchCompanyByID(id);
        if (company == null) {
            throw new IdInvalidException("không tìm thấy company");
        }

        if (company.getAction() == null && company.getWaitActive() == null) {
            throw new IdInvalidException("company đã được duyệt");
        }
        this.actionCompanyService.handleRejectUpdateCompany(company);
        return ResponseEntity.ok().body(null);
    }

    @DeleteMapping("/companies/action-reject-delete/{id}")
    @ApiMessage("action reject delete a company")
    public ResponseEntity<Void> handleActionRejectDeleteJob(@PathVariable("id") long id)
            throws IdInvalidException, JsonMappingException, JsonProcessingException {
        Company company = this.companyService.handleFetchCompanyByID(id);
        if (company == null) {
            throw new IdInvalidException("không tìm thấy company");
        }

        if (company.getAction() == null && company.getWaitActive() == null) {
            throw new IdInvalidException("company đã được duyệt");
        }
        this.actionCompanyService.handleRejectDeleteCompany(company);
        return ResponseEntity.ok().body(null);
    }

}
