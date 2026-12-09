package vn.cuongnguyen.BE_Job.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.CompanySubscriber;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.pks.SubscriberCompanyPK;
import vn.cuongnguyen.BE_Job.repository.CompanySubscriberRepository;

@Service
@AllArgsConstructor
public class CompanySubscriberService {
    private final CompanySubscriberRepository companySubscriberRepository;

    public CompanySubscriber handleSaveSubscriber(Company company, Subscriber subscriber) {
        CompanySubscriber companySubscriber = new CompanySubscriber();
        companySubscriber.setCompany(company);
        companySubscriber.setSubscriber(subscriber);
        companySubscriber.setSendEmail(true);
        return this.companySubscriberRepository.save(companySubscriber);
    }

    public CompanySubscriber handleFetchById(Company company, Subscriber subscriber) {
        SubscriberCompanyPK subscriberCompanyPK = new SubscriberCompanyPK();
        subscriberCompanyPK.setCompany(company);
        subscriberCompanyPK.setSubscriber(subscriber);
        Optional<CompanySubscriber> optional = this.companySubscriberRepository.findById(subscriberCompanyPK);
        if (!optional.isEmpty()) {
            return optional.get();
        }

        return null;
    }

    public Void handleDeleteById(CompanySubscriber companySubscriber) {
        this.companySubscriberRepository.delete(companySubscriber);
        return null;
    }

    public CompanySubscriber handlePauseMail(CompanySubscriber companySubscriber) {
        companySubscriber.setSendEmail(false);
        return this.companySubscriberRepository.save(companySubscriber);
    }

    public CompanySubscriber handleUnPauseMail(CompanySubscriber companySubscriber) {
        companySubscriber.setSendEmail(true);
        return this.companySubscriberRepository.save(companySubscriber);
    }

    public long handleCountCompanySubscriber(Subscriber subscriber) {
        return this.companySubscriberRepository.countBySubscriber(subscriber);
    }
}
