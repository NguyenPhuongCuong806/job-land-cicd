package vn.cuongnguyen.BE_Job.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.pks.SubscriberCompanyPK;

@Entity
@Table(name = "company_subscriber")
@IdClass(SubscriberCompanyPK.class)
@Getter
@Setter
public class CompanySubscriber {
    @Id
    @ManyToOne
    @JoinColumn(name = "subscriber_id")
    @JsonIgnore
    private Subscriber subscriber;

    @Id
    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    private boolean sendEmail;

}
