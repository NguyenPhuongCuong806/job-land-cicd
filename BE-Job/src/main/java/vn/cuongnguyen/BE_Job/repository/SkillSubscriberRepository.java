package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import vn.cuongnguyen.BE_Job.domain.SkillSubscriber;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.pks.SubscriberSkillPK;
import java.util.List;

public interface SkillSubscriberRepository extends JpaRepository<SkillSubscriber, SubscriberSkillPK> {

    List<SkillSubscriber> findBySubscriber(Subscriber subscriber);

    long countBySubscriber(Subscriber subscriber);

}
