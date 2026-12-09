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
import vn.cuongnguyen.BE_Job.pks.SubscriberSkillPK;

@Entity
@Table(name = "skill_subscriber")
@IdClass(SubscriberSkillPK.class)
@Getter
@Setter
public class SkillSubscriber {
    @Id
    @ManyToOne
    @JoinColumn(name = "skill_id")
    private Skill skill;

    @Id
    @ManyToOne
    @JoinColumn(name = "subscriber_id")
    @JsonIgnore
    private Subscriber subscriber;

    private boolean sendEmail;
}
