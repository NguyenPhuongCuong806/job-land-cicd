package vn.cuongnguyen.BE_Job.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.RegisterCompany;
import vn.cuongnguyen.BE_Job.domain.Role;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.request.ReqCreateCompany;
import vn.cuongnguyen.BE_Job.domain.request.mail.ReqMailAccountDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.EmailsService;
import vn.cuongnguyen.BE_Job.service.RegisterCompanyService;
import vn.cuongnguyen.BE_Job.service.RoleService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class RegisterCompanyController {

    private final RegisterCompanyService registerCompanyService;
    private final CompanyService companyService;
    private final UserService userService;
    private final RoleService roleService;
    private final EmailsService emailsService;

    @GetMapping("/register-company")
    @ApiMessage("fetch all register company")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllRegisterCompany(
            @Filter Specification<RegisterCompany> spec, Pageable pageable) {
        return ResponseEntity.ok().body(this.registerCompanyService.handleFetchAllRegisterCompany(spec, pageable));
    }

    @GetMapping("/register-company/{id}")
    @ApiMessage("fetch register company by id")
    @Transactional
    public ResponseEntity<RegisterCompany> handleFetchById(@PathVariable("id") long id) throws IdInvalidException {
        RegisterCompany registerCompany = this.registerCompanyService.handleFetchById(id);
        if (registerCompany == null) {
            throw new IdInvalidException("không tìm thấy register company");
        }
        User userDB = this.userService.handleGetUserByUsername(registerCompany.getEmail());
        if (userDB != null) {
            throw new IdInvalidException("Tài khoản đã tồn tại");
        }
        Company companyDB = this.companyService.handleFetchCompanyByName(registerCompany.getNameCompany());
        if (companyDB != null) {
            throw new IdInvalidException("Công ty đã tồn tại");
        }
        Role role = this.roleService.handleFetchRoleByName("HR");
        if (role == null) {
            throw new IdInvalidException("Bạn chưa thêm role cho HR");
        }

        int LENGTH = 6;
        String passWord = this.registerCompanyService.generateRandomString(LENGTH);

        Company company = new Company();
        company.setName(registerCompany.getNameCompany());
        company.setAddress(registerCompany.getAddressCompany());
        company.setStatus(false);
        Company companySave = this.companyService.handleSendReqCompany(company);

        User user = new User();
        user.setEmail(registerCompany.getEmail());
        user.setName(registerCompany.getName());
        user.setVerify(true);
        user.setActive(true);
        user.setType("CREDENTIAL");
        user.setPassword(passWord);
        user.setCompany(companySave);
        user.setRole(role);
        User userSave = this.userService.handleCreateUserByReq(user);
        RegisterCompany registerCompanyUpdate = this.registerCompanyService
                .handleVerifyRegisterCompany(registerCompany);

        ReqMailAccountDTO mailAccountDTO = new ReqMailAccountDTO(userSave.getEmail(), passWord);

        try {
            this.emailsService.sendEmailFromAccountTemplate(userSave.getEmail(),
                    "Xác thực thông tin nhà tuyển dụng",
                    "account",
                    userSave.getName(),
                    mailAccountDTO);
        } catch (Exception e) {
            throw new IdInvalidException("Không thể gửi email, giao dịch sẽ bị hủy");
        }

        return ResponseEntity.ok().body(registerCompanyUpdate);
    }

    @DeleteMapping("/register-company/{id}")
    @ApiMessage("delete register company")
    public ResponseEntity<Void> handleDeleteRegisterCompany(@PathVariable("id") long id) throws IdInvalidException {
        RegisterCompany registerCompany = this.registerCompanyService.handleFetchById(id);
        if (registerCompany == null) {
            throw new IdInvalidException("không tìm thấy register company");
        }

        return ResponseEntity.ok().body(this.registerCompanyService.handleDeleteRegisterCompany(registerCompany));
    }

    @PostMapping("/register-company")
    @ApiMessage("create register company")
    public ResponseEntity<RegisterCompany> handleCreateRegisterCompany(
            @RequestBody @Valid ReqCreateCompany createCompany) throws IdInvalidException {
        if (this.registerCompanyService.isExistEmail(createCompany.getEmail())) {
            throw new IdInvalidException("email công ty đã tồn tại");
        }

        if (this.companyService.handleFetchCompanyByName(createCompany.getCompanyName()) != null) {
            throw new IdInvalidException("công ty đã tồng tại");
        }

        RegisterCompany registerCompany = new RegisterCompany();
        registerCompany.setEmail(createCompany.getEmail());
        registerCompany.setName(createCompany.getUsername());
        registerCompany.setPhoneNumber(createCompany.getPhoneNumber());
        registerCompany.setRole(createCompany.getRole());
        registerCompany.setNameCompany(createCompany.getCompanyName());
        registerCompany.setAddressCompany(createCompany.getAddress());

        return ResponseEntity.ok().body(this.registerCompanyService.handleCreateRegisterCompany(registerCompany));
    }

}
