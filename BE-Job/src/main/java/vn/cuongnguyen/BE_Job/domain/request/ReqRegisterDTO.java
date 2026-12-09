package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqRegisterDTO {
    @NotBlank(message = "email không được để trống")
    private String email;

    @NotBlank(message = "password không được để trống")
    private String password;

    @NotBlank(message = "name không được để trống")
    private String name;

    @NotBlank(message = "type không được để trống")
    private String type;
}
