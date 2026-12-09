package vn.cuongnguyen.BE_Job.domain.response.review;

import lombok.Getter;
import lombok.Setter;
import java.time.Instant;

@Getter
@Setter
public class ResFetchReviewDTO {
    private User user;
    private Company company;

    private double rate;
    private String title;
    private String favorite;
    private String improve;
    private boolean active;

    private Instant createdAt;
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;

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
