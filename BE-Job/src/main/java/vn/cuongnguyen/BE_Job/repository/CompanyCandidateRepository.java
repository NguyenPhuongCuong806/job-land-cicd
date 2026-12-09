package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import vn.cuongnguyen.BE_Job.domain.CompanyCandidate;
import vn.cuongnguyen.BE_Job.pks.CompanyCandidatePK;

public interface CompanyCandidateRepository
        extends JpaRepository<CompanyCandidate, CompanyCandidatePK>, JpaSpecificationExecutor<CompanyCandidate> {

}
