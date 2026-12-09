package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import vn.cuongnguyen.BE_Job.domain.UserJob;
import vn.cuongnguyen.BE_Job.pks.UserJobPK;

public interface UserJobRepository extends JpaRepository<UserJob, UserJobPK>, JpaSpecificationExecutor<UserJob> {

}
