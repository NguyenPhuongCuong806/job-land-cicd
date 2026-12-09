package vn.cuongnguyen.BE_Job.domain.response.resume;

import java.time.Instant;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.constant.ResumeEnum;
import java.util.List;

@Getter
@Setter
public class ResFetchResumeJobDTO {
    private long id;
    private String url;
    private String email;
    private String name;
    private String letter;
    private Job job;
    private ResumeEnum status;
    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;

    @Getter
    @Setter
    public static class Job {
        private long id;
        private String name;
        private String location;
        private double salary;
        private Company company;
        private List<Skill> skills;
        private Instant startDate;
        private Instant endDate;
        private boolean active;
    }

    @Getter
    @Setter
    public static class Company {
        private long id;
        private String name;
        private String logo;
    }

    @Getter
    @Setter
    @AllArgsConstructor
    @NoArgsConstructor
    public static class Skill {
        private long id;
        private String name;
    }
}
