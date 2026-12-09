package vn.cuongnguyen.BE_Job.domain.request.review;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReqCreateReview {

    private User user;
    private Company company;

    private double rate;
    @NotBlank(message = "bạn phải nhập tiêu đề")
    private String title;
    @NotBlank(message = "bạn phải nhập điểm yêu thích")
    private String favorite;
    @NotBlank(message = "bạn phải nhập điểm cần cải thiện")
    private String improve;

    @Getter
    @Setter
    public static class User {
        private long id;
        private String email;
    }

    @Getter
    @Setter
    public static class Company {
        private long id;
        private String name;
    }
}
