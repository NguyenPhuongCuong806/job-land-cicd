package vn.cuongnguyen.BE_Job.domain.response.candidate;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResSearchCandidateDTO {
    private long id;
    private String name;
    private String email;
    private String url;
    private List<Skill> skills;

    @Getter
    @Setter
    @AllArgsConstructor
    public static class Skill {
        private long id;
        private String name;
    }
}
