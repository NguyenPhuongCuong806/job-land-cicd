package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.constant.ResumeEnum;

@Getter
@Setter
public class ReqUpdateResumeApplyDTO {
    @NotNull(message = "ID không được để trống")
    private Long id;
    private ResumeEnum status;
}
