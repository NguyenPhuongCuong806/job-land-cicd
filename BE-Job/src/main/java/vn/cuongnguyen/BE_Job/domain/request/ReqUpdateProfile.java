package vn.cuongnguyen.BE_Job.domain.request;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.constant.GenderEnum;

@Getter
@Setter
public class ReqUpdateProfile {
    private String username;
    private String email;
    private int age;
    private GenderEnum gender;
    private String address;
    private String avatar;
}
