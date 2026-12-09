package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.ReviewCompany;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.review.ResFetchReviewDTO;
import vn.cuongnguyen.BE_Job.pks.ReviewCompanyPK;
import vn.cuongnguyen.BE_Job.repository.ReviewCompanyRepository;

@Service
@AllArgsConstructor
public class ReviewCompanyService {
    private final ReviewCompanyRepository reviewCompanyRepository;

    public ReviewCompany handleCreateReview(ReviewCompany reviewCompany) {
        return this.reviewCompanyRepository.save(reviewCompany);
    }

    public ReviewCompany handleUpdateReview(ReviewCompany reviewCompanyCurrent, ReviewCompany reviewCompanyBody) {
        reviewCompanyCurrent.setActive(reviewCompanyBody.isActive());
        return this.reviewCompanyRepository.save(reviewCompanyCurrent);
    }

    public ReviewCompany handleFindById(ReviewCompanyPK reviewCompanyPK) {
        Optional<ReviewCompany> optional = this.reviewCompanyRepository.findById(reviewCompanyPK);
        if (optional.isPresent()) {
            return optional.get();
        }
        return null;
    }

    public Void handleDeleteReview(ReviewCompany reviewCompany) {
        this.reviewCompanyRepository.delete(reviewCompany);
        return null;
    }

    public ResultPaginationDTO handleFetchAllResume(Specification<ReviewCompany> spec, Pageable pageable,
            Company company) {
        Specification<ReviewCompany> specification = Specification.where(this.queryFetchReviewByCompany(company));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<ReviewCompany> page = this.reviewCompanyRepository.findAll(specification, pageable);

        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFetchReviewDTO> fetchReviewDTOs = page.getContent().stream()
                .map(x -> this.convertReview(x)).collect(Collectors.toList());

        rs.setResult(fetchReviewDTOs);
        return rs;
    }

    public static Specification<ReviewCompany> queryFetchReviewByCompany(Company company) {
        return (root, query, builder) -> {
            Join<Object, Object> companyReview = root.join("company", JoinType.LEFT);
            return builder.equal(companyReview.get("id"), company.getId());
        };
    }

    public ResultPaginationDTO handleFetchAllResumeIsActive(Specification<ReviewCompany> spec, Pageable pageable,
            Company company) {
        Specification<ReviewCompany> specification = Specification
                .where(this.queryFetchReviewByCompanyIsActive(company));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<ReviewCompany> page = this.reviewCompanyRepository.findAll(specification, pageable);

        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFetchReviewDTO> fetchReviewDTOs = page.getContent().stream()
                .map(x -> this.convertReview(x)).collect(Collectors.toList());

        rs.setResult(fetchReviewDTOs);
        return rs;
    }

    public static Specification<ReviewCompany> queryFetchReviewByCompanyIsActive(Company company) {
        return (root, query, builder) -> {
            Join<Object, Object> companyReview = root.join("company", JoinType.LEFT);
            return builder.and(
                    builder.equal(companyReview.get("id"), company.getId()),
                    builder.equal(root.get("active"), true));
        };
    }

    public ResFetchReviewDTO convertReview(ReviewCompany reviewCompany) {
        ResFetchReviewDTO resFetchReviewDTO = new ResFetchReviewDTO();
        resFetchReviewDTO.setRate(reviewCompany.getRate());
        resFetchReviewDTO.setTitle(reviewCompany.getTitle());
        resFetchReviewDTO.setImprove(reviewCompany.getImprove());
        resFetchReviewDTO.setFavorite(reviewCompany.getFavorite());
        resFetchReviewDTO.setActive(reviewCompany.isActive());
        resFetchReviewDTO.setCreatedAt(reviewCompany.getCreatedAt());
        resFetchReviewDTO.setCreatedBy(reviewCompany.getCreatedBy());
        resFetchReviewDTO.setUpdatedAt(reviewCompany.getUpdatedAt());
        resFetchReviewDTO.setUpdatedBy(reviewCompany.getUpdatedBy());

        ResFetchReviewDTO.User user = new ResFetchReviewDTO.User();
        user.setId(reviewCompany.getUser().getId());
        user.setEmail(reviewCompany.getUser().getEmail());
        resFetchReviewDTO.setUser(user);

        ResFetchReviewDTO.Company company = new ResFetchReviewDTO.Company();
        company.setId(reviewCompany.getCompany().getId());
        company.setName(reviewCompany.getCompany().getName());
        resFetchReviewDTO.setCompany(company);

        return resFetchReviewDTO;
    }
}
