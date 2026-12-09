package vn.cuongnguyen.BE_Job.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.pks.CompanyCandidatePK;

@Entity
@Table(name = "company_candidate")
@IdClass(CompanyCandidatePK.class)
@Getter
@Setter
public class CompanyCandidate {
    @Id
    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    @Id
    @ManyToOne
    @JoinColumn(name = "candidate_id")
    private User user;
}
