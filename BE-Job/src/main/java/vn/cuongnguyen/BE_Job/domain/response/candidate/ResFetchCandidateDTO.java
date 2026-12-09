package vn.cuongnguyen.BE_Job.domain.response.candidate;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResFetchCandidateDTO {
    private long id;
    private String email;
    private String name;
    private String url;
    private List<Skill> skills;
    private List<Company> companies;

    @Getter
    @Setter
    @AllArgsConstructor
    public static class Skill {
        private long id;
        private String name;
    }

    @Getter
    @Setter
    @AllArgsConstructor
    public static class Company {
        private long id;
        private String name;
    }
}
