package vn.cuongnguyen.BE_Job.controller;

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

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.Role;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.service.ActionCompanyService;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@AllArgsConstructor
@RequestMapping("api/v1")
public class CompanyController {
    private final CompanyService companyService;
    private final UserService userService;
    private final ActionCompanyService actionCompanyService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @PostMapping("/companies")
    @ApiMessage("create new company")
    public ResponseEntity<Company> handleCreateCompany(@RequestBody @Valid Company company)
            throws IdInvalidException {
        Company dbCompany = this.companyService.handleFetchCompanyByName(company.getName());
        if (dbCompany != null) {
            if (dbCompany.isStatus() == false) {
                dbCompany.setLogo(company.getLogo());
                dbCompany.setDescription(company.getDescription());
                return ResponseEntity.ok().body(this.companyService.handleActiveCompany(dbCompany));
            } else {
                throw new IdInvalidException("công ty đã tồn tại");
            }
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(this.companyService.handleCreateCompany(company));
    }

    @GetMapping("/companies")
    @ApiMessage("fetch all company")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllCompany(@Filter Specification<Company> spec,
            Pageable pageable) {
        return ResponseEntity.ok().body(this.companyService.handleFetchAllCompany(spec, pageable));
    }

    @GetMapping("/companies-wait")
    @ApiMessage("fetch all company wait")
    public ResponseEntity<ResultPaginationDTO> handleFetchWaitCompany(@Filter Specification<Company> spec,
            Pageable pageable) {
        return ResponseEntity.ok().body(this.companyService.handleFetchAllCompanyWait(spec, pageable));
    }

    @GetMapping("/companies/is-active")
    @ApiMessage("fetch all company is active")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllCompanyIsActive(@Filter Specification<Company> spec,
            Pageable pageable) {
        return ResponseEntity.ok().body(this.companyService.handleFetchAllCompanyIsActive(spec, pageable));
    }

    @DeleteMapping("/companies/{id}")
    @ApiMessage("delete company")
    public ResponseEntity<Void> handleDeActiveCompany(@PathVariable("id") long id) throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(id);
        if (company == null) {
            throw new IdInvalidException("công ty không tồn tại");
        }
        if (company.isStatus() == true) {
            throw new IdInvalidException("công ty còn hoạt động không thể xóa");
        }

        return ResponseEntity.ok().body(this.companyService.handleDeleteCompany(company));
    }

    @GetMapping("/companies/{id}")
    @ApiMessage("fetch one company by id")
    public ResponseEntity<Company> handleFetchCompanyById(@PathVariable("id") long id) throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(id);
        if (company == null) {
            throw new IdInvalidException("công ty không tồn tại");
        }

        return ResponseEntity.ok().body(company);
    }

    @PutMapping("/companies")
    @ApiMessage("update company")
    public ResponseEntity<Company> handleUpdateCompany(@RequestBody @Valid Company company) throws IdInvalidException {
        Company dbCompany = this.companyService.handleFetchCompanyByID(company.getId());
        if (dbCompany == null) {
            throw new IdInvalidException("công ty không tồn tại");
        }

        String email = this.getEmailUser();
        Company companyChange = null;
        if (email != null && !email.isEmpty()) {
            User user = this.userService.handleGetUserByUsername(email);
            if (user != null) {
                Role role = user.getRole();
                if (role != null) {
                    if (role.getName().equals("SUPER_ADMIN")) {
                        companyChange = this.companyService.handleUpdateCompany(dbCompany, company);
                    } else {
                        if (user.getCompany().getId() == dbCompany.getId()) {
                            companyChange = this.actionCompanyService.handleSendReqUpdateCompany(dbCompany, company);
                        } else {
                            throw new IdInvalidException("bạn không có quyền");
                        }
                    }
                } else {
                    throw new IdInvalidException("bạn không có quyền");
                }
            } else {
                throw new IdInvalidException("bạn không có quyền");
            }
        }

        return ResponseEntity.ok().body(companyChange);

    }

}
