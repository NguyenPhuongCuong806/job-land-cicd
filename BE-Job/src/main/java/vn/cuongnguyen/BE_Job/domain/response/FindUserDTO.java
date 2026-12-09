package vn.cuongnguyen.BE_Job.domain.response;

import java.time.Instant;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.util.constant.GenderEnum;

@Getter
@Setter
public class FindUserDTO {
    private long id;
    private String name;
    private String email;
    private GenderEnum gender;
    private String address;
    private String avatar;
    private int age;
    private Company company;
    private Role role;
    private Subscriber subscriber;
    private boolean verify;
    private boolean active;
    private String type;
    private Instant createdAt;
    private Instant updatedAt;

    @Getter
    @Setter
    public static class Company {
        private long id;
        private String name;
    }

    @Getter
    @Setter
    public static class Role {
        private long id;
        private String name;
    }
}
