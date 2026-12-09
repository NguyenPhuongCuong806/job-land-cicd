package vn.cuongnguyen.BE_Job.domain.response;

import java.time.Instant;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonRawValue;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;
import vn.cuongnguyen.BE_Job.util.constant.LevelEnum;

@Getter
@Setter
public class ResCreateJobDTO {

    private String name;
    private String location;
    private double salary;
    private int quantity;
    private LevelEnum level;
    private String description;
    private Instant startDate;
    private Instant endDate;
    private boolean active;
    private Instant createdAt;
    private String createdBy;
    private List<String> skills;
    private ActionEnum action;
    @JsonRawValue
    private String waitActive;

}
