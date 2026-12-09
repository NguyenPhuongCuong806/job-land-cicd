package vn.cuongnguyen.BE_Job.pks;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.Subscriber;

import java.io.Serializable;

@Getter
@Setter
public class SubscriberSkillPK implements Serializable {
    private Subscriber subscriber;
    private Skill skill;
}
