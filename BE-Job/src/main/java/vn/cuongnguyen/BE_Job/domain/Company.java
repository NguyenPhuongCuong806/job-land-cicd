package vn.cuongnguyen.BE_Job.domain;

import java.time.Instant;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonRawValue;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;
import vn.cuongnguyen.BE_Job.util.constant.CompanyModelEnum;
import vn.cuongnguyen.BE_Job.util.constant.CompanySizeEnum;

@Entity
@Table(name = "companies")
@Getter
@Setter
public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonProperty("name")
    private String name;

    @JsonProperty("address")
    private String address;

    @JsonProperty("description")
    @Column(columnDefinition = "MEDIUMTEXT")
    private String description;

    @JsonProperty("expertise")
    @Column(columnDefinition = "MEDIUMTEXT")
    private String expertise;

    @JsonProperty("logo")
    private String logo;

    @JsonProperty("status")
    private boolean status;

    @JsonProperty("country")
    private String country;

    @JsonProperty("overtime")
    private boolean overtime;

    @JsonProperty("workStartTime")
    private String workStartTime;

    @JsonProperty("workEndTime")
    private String workEndTime;

    @JsonProperty("companyModelEnum")
    @Enumerated(value = EnumType.STRING)
    private CompanyModelEnum companyModelEnum;

    @JsonProperty("companyType")
    private String companyType;

    @JsonProperty("companySizeEnum")
    @Enumerated(value = EnumType.STRING)
    private CompanySizeEnum companySizeEnum;

    @JsonIgnore
    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    private List<User> users;

    @JsonIgnoreProperties(value = { "company" })
    @OneToMany(mappedBy = "company", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private List<Job> jobs;

    @ManyToMany(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinTable(name = "resume_company", joinColumns = @JoinColumn(name = "company_id"), inverseJoinColumns = @JoinColumn(name = "resume_id"))
    private List<Resume> resumes;

    @JsonProperty("skills")
    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(name = "skill_company", joinColumns = @JoinColumn(name = "company_id"), inverseJoinColumns = @JoinColumn(name = "skill_id"))
    private List<Skill> skills;

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<CompanyCandidate> companyCandidates;

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<ReviewCompany> reviewCompanies;

    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<CompanySubscriber> companySubscribers;

    @Enumerated(value = EnumType.STRING)
    private ActionEnum action;

    @Lob
    @Column(columnDefinition = "MEDIUMTEXT")
    @JsonRawValue
    private String waitActive;

    @PrePersist
    public void handleBeforeCreate() {
        this.createdBy = SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
        ;
        this.createdAt = Instant.now();
    }

    @PreUpdate
    public void handleBeforeUpdate() {
        this.updatedBy = SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
        this.updatedAt = Instant.now();
    }

}
