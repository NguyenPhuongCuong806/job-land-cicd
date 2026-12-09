package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqCreateCompany {
    @NotBlank(message = "username không để trống")
    private String username;
    @NotBlank(message = "chức vụ không để trống")
    private String role;
    @NotBlank(message = "email không để trống")
    private String email;
    @NotBlank(message = "phonenumber không để trống")
    private String phoneNumber;
    @NotBlank(message = "tên công ty không để trống")
    private String companyName;
    @NotBlank(message = "địa chỉ không để trống")
    private String address;
}
