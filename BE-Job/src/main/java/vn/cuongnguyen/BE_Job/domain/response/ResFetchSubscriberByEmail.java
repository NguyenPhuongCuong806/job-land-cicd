package vn.cuongnguyen.BE_Job.domain.response;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class ResFetchSubscriberByEmail {
    private long id;
    private String email;
    private String name;
    private List<ResUserJob> userJobs;
}
