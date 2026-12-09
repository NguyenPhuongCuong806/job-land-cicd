package vn.cuongnguyen.BE_Job.domain.response;

import java.util.List;
import java.time.Instant;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
public class ResUserJob {
    private long id;
    private String name;
    private String location;
    private double salary;
    private Company company;
    private List<Skill> skills;
    private String url;
    private Instant startDate;
    private Instant endDate;
    private boolean active;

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
