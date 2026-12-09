package vn.cuongnguyen.BE_Job.pks;

import java.io.Serializable;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.User;

@Getter
@Setter
public class UserJobPK implements Serializable {
    private User user;
    private Job job;
}
