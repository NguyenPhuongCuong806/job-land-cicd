package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import vn.cuongnguyen.BE_Job.domain.RegisterCompany;

public interface RegisterCompanyRepository
                extends JpaRepository<RegisterCompany, Long>, JpaSpecificationExecutor<RegisterCompany> {

        RegisterCompany findByEmail(String email);

        boolean existsByEmail(String email);

}
