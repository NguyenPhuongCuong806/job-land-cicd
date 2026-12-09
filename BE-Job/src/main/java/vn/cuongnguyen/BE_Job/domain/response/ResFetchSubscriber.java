package vn.cuongnguyen.BE_Job.domain.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResFetchSubscriber {
    private long id;
    private String email;
    private List<Skill> skills;
    private List<Company> companies;

    @Getter
    @Setter
    @AllArgsConstructor
    public static class Skill {
        private long id;
        private String name;
        private boolean sendEmail;
    }

    @Getter
    @Setter
    @AllArgsConstructor
    public static class Company {
        private long id;
        private String name;
        private boolean sendEmail;
    }
}
