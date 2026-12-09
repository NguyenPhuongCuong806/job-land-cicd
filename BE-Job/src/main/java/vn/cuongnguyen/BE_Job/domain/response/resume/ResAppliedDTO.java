package vn.cuongnguyen.BE_Job.domain.response.resume;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.constant.ResumeEnum;

@Getter
@Setter
public class ResAppliedDTO {
    private long id;
    private ResumeEnum status;
    private String nameJob;
    private String company;
    private String url;

}
