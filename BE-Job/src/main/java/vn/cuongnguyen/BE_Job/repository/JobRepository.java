package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import vn.cuongnguyen.BE_Job.domain.Job;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long>, JpaSpecificationExecutor<Job> {
    List<Job> findBySkillsIdInOrCompanyIdIn(List<Long> skills, List<Long> companyIds);

}
