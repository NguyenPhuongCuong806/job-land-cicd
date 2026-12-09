package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqVerifyDTO {
    @NotBlank(message = "email không được để trống")
    private String email;
    @NotBlank(message = "codId không được để trống")
    private String codeId;
}
