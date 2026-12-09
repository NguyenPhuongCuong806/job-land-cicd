package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import java.util.List;

import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.ResumeJob;

public interface ResumeJobRepository
        extends JpaRepository<ResumeJob, Long>, JpaSpecificationExecutor<ResumeJob> {
    List<ResumeJob> findByEmail(String email);

    ResumeJob findResumeJobByJobAndEmail(Job job, String email);

}
