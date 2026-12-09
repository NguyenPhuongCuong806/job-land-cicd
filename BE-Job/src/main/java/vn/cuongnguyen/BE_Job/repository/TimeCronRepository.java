package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import vn.cuongnguyen.BE_Job.domain.TimeCronResume;
import java.util.List;
import vn.cuongnguyen.BE_Job.util.constant.CronEnum;

public interface TimeCronRepository extends JpaRepository<TimeCronResume, Long> {
    TimeCronResume findByCronEnum(CronEnum cronEnum);
}
