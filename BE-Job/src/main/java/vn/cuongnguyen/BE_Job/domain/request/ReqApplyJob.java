package vn.cuongnguyen.BE_Job.domain.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqApplyJob {
    private Job job;
    @NotBlank(message = "url không được để trống")
    private String url;
    @NotBlank(message = "email không được để trống")
    private String email;
    @NotBlank(message = "name không để trống")
    private String name;
    private String letter;

    @Getter
    @Setter
    public static class Job {
        @NotNull(message = "Job ID không được để trống")
        private long id;
    }
}
