package vn.cuongnguyen.BE_Job.domain.response.resume;

import java.time.Instant;
import java.util.List;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.util.constant.ResumeEnum;

@Getter
@Setter
public class ResFindResumeDTO {
    private Long id;
    private boolean open;
    private String url;
    private ResumeEnum status;
    private boolean isDefault;
    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;
    private User user;
    // private List<Job> jobs;

    @Getter
    @Setter
    public static class User {
        private long id;
        private String email;
        private String name;
    }

}
