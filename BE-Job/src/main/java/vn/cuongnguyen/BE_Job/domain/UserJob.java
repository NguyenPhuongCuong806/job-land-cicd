package vn.cuongnguyen.BE_Job.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.pks.UserJobPK;

@Entity
@Table(name = "user_job")
@Getter
@Setter
@IdClass(UserJobPK.class)
public class UserJob {
    @Id
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Id
    @ManyToOne
    @JoinColumn(name = "job_id")
    private Job job;
}
