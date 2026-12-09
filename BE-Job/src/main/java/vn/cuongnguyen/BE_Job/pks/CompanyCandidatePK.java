package vn.cuongnguyen.BE_Job.pks;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.User;

import java.io.Serializable;

@Getter
@Setter
public class CompanyCandidatePK implements Serializable {
    private Company company;
    private User user;
}
