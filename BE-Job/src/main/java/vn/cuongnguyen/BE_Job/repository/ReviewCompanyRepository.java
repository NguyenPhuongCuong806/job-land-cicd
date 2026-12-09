package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import vn.cuongnguyen.BE_Job.domain.ReviewCompany;
import vn.cuongnguyen.BE_Job.pks.ReviewCompanyPK;

public interface ReviewCompanyRepository
        extends JpaRepository<ReviewCompany, ReviewCompanyPK>, JpaSpecificationExecutor<ReviewCompany> {

}
