
package vn.cuongnguyen.BE_Job.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.CompanySubscriber;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.CompanySubscriberService;
import vn.cuongnguyen.BE_Job.service.SubscriberService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class CompanySubscriberController {
    private final CompanySubscriberService companySubscriberService;
    private final SubscriberService subscriberService;
    private final UserService userService;
    private final CompanyService companyService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @PostMapping("/company-subscriber")
    @ApiMessage("add subscriber company success")
    public ResponseEntity<CompanySubscriber> handleSaveSkillSubscriber(@RequestBody CompanySubscriber companySubscriber)
            throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }

        if (companySubscriber.getCompany().getId() == null) {
            throw new IdInvalidException("company không tồn tại");
        }

        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);
        if (subscriber == null) {
            Subscriber subscriberSave = new Subscriber();
            subscriberSave.setEmail(email);
            subscriberSave.setUser(user);
            subscriber = this.subscriberService.handleSave(subscriberSave);
        }
        Company company = this.companyService.handleFetchCompanyByID(companySubscriber.getCompany().getId());
        if (company == null) {
            throw new IdInvalidException("company không tồn tại");
        }
        if (this.companySubscriberService.handleCountCompanySubscriber(subscriber) > 4) {
            throw new IdInvalidException("số lượng company đăng ký đã đầy");
        }
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(this.companySubscriberService.handleSaveSubscriber(company, subscriber));
    }

    @DeleteMapping("/company-subscriber/{companyId}")
    @ApiMessage("delete subscriber company success")
    public ResponseEntity<Void> handleDeleteById(@PathVariable("companyId") long companyId)
            throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }
        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);
        Company company = this.companyService.handleFetchCompanyByID(companyId);
        CompanySubscriber companySubscriber = this.companySubscriberService.handleFetchById(company, subscriber);
        if (companySubscriber == null) {
            throw new IdInvalidException("không tìm thấy company đang ký");
        }
        this.companySubscriberService.handleDeleteById(companySubscriber);
        return ResponseEntity.ok().body(null);
    }

    @PutMapping("/company-subscriber")
    @ApiMessage("update company subscriber success")
    public ResponseEntity<CompanySubscriber> handleUpdateSkillSubscriber(
            @RequestBody CompanySubscriber companySubscriber)
            throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }
        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);
        Company company = this.companyService.handleFetchCompanyByID(companySubscriber.getCompany().getId());
        CompanySubscriber companySubscriberSave = this.companySubscriberService.handleFetchById(company, subscriber);
        if (companySubscriberSave == null) {
            throw new IdInvalidException("không tìm thấy company đang ký");
        }
        CompanySubscriber companySubscriberRes = null;
        if (companySubscriberSave.isSendEmail() == true) {
            companySubscriberRes = this.companySubscriberService.handlePauseMail(companySubscriberSave);
        } else {
            companySubscriberRes = this.companySubscriberService.handleUnPauseMail(companySubscriberSave);

        }
        return ResponseEntity.status(HttpStatus.OK)
                .body(companySubscriberRes);
    }

}
