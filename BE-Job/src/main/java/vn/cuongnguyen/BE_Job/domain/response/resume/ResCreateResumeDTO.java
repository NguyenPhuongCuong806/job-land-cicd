package vn.cuongnguyen.BE_Job.domain.response.resume;

import java.time.Instant;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResCreateResumeDTO {
    private Long id;
    private boolean open;
    private String url;
    private Instant createdAt;
    private String createdBy;

}
