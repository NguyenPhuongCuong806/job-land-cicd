package vn.cuongnguyen.BE_Job.domain.request.candidate;

import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class ReqCreateCandidateDTO {
    private String email;
    private String name;
    private String url;
    private List<Skill> skills;
    private List<Company> companies;

    @Getter
    @Setter
    public static class Skill {
        private long id;
        private String name;
    }

    @Getter
    @Setter
    public static class Company {
        private long id;
        private String name;
    }
}
