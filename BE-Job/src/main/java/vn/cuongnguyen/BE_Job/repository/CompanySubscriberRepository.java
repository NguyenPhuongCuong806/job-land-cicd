package vn.cuongnguyen.BE_Job.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import vn.cuongnguyen.BE_Job.domain.CompanySubscriber;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.pks.SubscriberCompanyPK;
import java.util.List;

public interface CompanySubscriberRepository extends JpaRepository<CompanySubscriber, SubscriberCompanyPK> {
    List<CompanySubscriber> findBySubscriber(Subscriber subscriber);

    long countBySubscriber(Subscriber subscriber);
}
