package vn.cuongnguyen.BE_Job.domain.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqLoginSocialDTO {
    private String type;
    private String name;
    private String avatar;
    private String username;
}
