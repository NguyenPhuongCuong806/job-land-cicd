package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqResumeJobByJobAndEmail {
    @NotBlank(message = "email không để trống")
    private String email;
    private Job job;

    @Getter
    @Setter
    public static class Job {
        @NotNull(message = "id job không để trống")
        private long id;
    }
}
