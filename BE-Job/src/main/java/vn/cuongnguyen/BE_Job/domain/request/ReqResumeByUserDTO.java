package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqResumeByUserDTO {
    @NotNull(message = "id user không để trống")
    private long userId;
}
