package vn.cuongnguyen.BE_Job.domain.response;

import java.time.Instant;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.constant.GenderEnum;

@Getter
@Setter
public class CreateUserDTO {
    private String name;
    private String email;
    private GenderEnum gender;
    private String address;
    private int age;
    private Company company;
    private boolean active;

    @Getter
    @Setter
    public static class Company {
        private long id;
        private String name;
    }

    private Instant createdAt;
}
