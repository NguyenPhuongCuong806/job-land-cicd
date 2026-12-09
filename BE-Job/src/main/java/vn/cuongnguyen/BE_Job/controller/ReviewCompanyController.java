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

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.ReviewCompany;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.request.review.ReqCreateReview;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.review.ResFetchReviewDTO;
import vn.cuongnguyen.BE_Job.pks.ReviewCompanyPK;
import vn.cuongnguyen.BE_Job.service.CompanyService;
import vn.cuongnguyen.BE_Job.service.ReviewCompanyService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class ReviewCompanyController {
    private final ReviewCompanyService reviewCompanyService;
    private final UserService userService;
    private final CompanyService companyService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @PostMapping("/reviews")
    @ApiMessage("reviews company success")
    public ResponseEntity<ResFetchReviewDTO> handleCreateReviewCompany(@RequestBody ReqCreateReview reqCreateReview)
            throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(reqCreateReview.getCompany().getId());
        if (company == null || company.isStatus() == false) {
            throw new IdInvalidException("không tìm thấy company");
        }

        User user = this.userService.handleFetchUserById(reqCreateReview.getUser().getId());
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        ReviewCompany reviewCompany = new ReviewCompany();
        reviewCompany.setUser(user);
        reviewCompany.setCompany(company);
        reviewCompany.setRate(reqCreateReview.getRate());
        reviewCompany.setActive(false);
        reviewCompany.setTitle(reqCreateReview.getTitle());
        reviewCompany.setFavorite(reqCreateReview.getFavorite());
        reviewCompany.setImprove(reqCreateReview.getImprove());

        ReviewCompany reviewCompanySave = this.reviewCompanyService.handleCreateReview(reviewCompany);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(this.reviewCompanyService.convertReview(reviewCompanySave));

    }

    @GetMapping("/reviews")
    @ApiMessage("fetch all review for company")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllForCompany(
            @Filter Specification<ReviewCompany> spec, Pageable pageable) throws IdInvalidException {
        String email = this.getEmailUser();
        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("Vui lòng đăng nhập");
        }
        return ResponseEntity.ok()
                .body(this.reviewCompanyService.handleFetchAllResume(spec, pageable, user.getCompany()));
    }

    @PutMapping("/reviews")
    @ApiMessage("update review company")
    public ResponseEntity<ResFetchReviewDTO> handleUpdateReviewCompany(@RequestBody ReviewCompany reqCreateReview)
            throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(reqCreateReview.getCompany().getId());
        if (company == null || company.isStatus() == false) {
            throw new IdInvalidException("không tìm thấy company");
        }

        User user = this.userService.handleFetchUserById(reqCreateReview.getUser().getId());
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        ReviewCompanyPK companyPK = new ReviewCompanyPK();
        companyPK.setCompany(company);
        companyPK.setUser(user);

        ReviewCompany reviewCompany = this.reviewCompanyService.handleFindById(companyPK);
        if (reviewCompany == null) {
            throw new IdInvalidException("không tìm thấy review");
        }
        ReviewCompany reviewCompanySave = this.reviewCompanyService.handleUpdateReview(reviewCompany, reqCreateReview);
        return ResponseEntity.ok().body(this.reviewCompanyService.convertReview(reviewCompanySave));
    }

    @DeleteMapping("/reviews/{companyId}/{userId}")
    @ApiMessage("delete review success")
    public ResponseEntity<Void> handleDeleteReview(@PathVariable("companyId") long companyId,
            @PathVariable("userId") long userId) throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(companyId);
        if (company == null || company.isStatus() == false) {
            throw new IdInvalidException("không tìm thấy company");
        }

        User user = this.userService.handleFetchUserById(userId);
        if (user == null) {
            throw new IdInvalidException("không tìm thấy user");
        }

        ReviewCompanyPK companyPK = new ReviewCompanyPK();
        companyPK.setCompany(company);
        companyPK.setUser(user);

        ReviewCompany reviewCompany = this.reviewCompanyService.handleFindById(companyPK);
        if (reviewCompany == null) {
            throw new IdInvalidException("không tìm thấy review");
        }
        return ResponseEntity.ok().body(this.reviewCompanyService.handleDeleteReview(reviewCompany));
    }

    @GetMapping("/reviews/{id}")
    @ApiMessage("fetch all review by company")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllByCompany(
            @PathVariable("id") long companyId, @Filter Specification<ReviewCompany> spec, Pageable pageable)
            throws IdInvalidException {
        Company company = this.companyService.handleFetchCompanyByID(companyId);
        if (company == null || company.isStatus() == false) {
            throw new IdInvalidException("không tìm thấy công ty");
        }

        return ResponseEntity.ok()
                .body(this.reviewCompanyService.handleFetchAllResumeIsActive(spec, pageable, company));
    }
}
