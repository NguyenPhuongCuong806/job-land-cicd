package vn.cuongnguyen.BE_Job.domain.response;

import java.time.Instant;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonRawValue;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;
import vn.cuongnguyen.BE_Job.util.constant.LevelEnum;

@Getter
@Setter
public class ResFetchJobDTO {
    private long id;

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
    private Instant updatedAt;
    private String createdBy;
    private String updatedBy;
    private Company company;
    private List<Skill> skills;
    private ActionEnum action;
    @JsonRawValue
    private String waitActive;

    @Getter
    @Setter
    public static class Company {
        private long id;
        private String name;
        private String logo;
        private String address;
    }

}
