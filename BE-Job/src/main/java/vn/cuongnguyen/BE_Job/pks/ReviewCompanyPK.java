package vn.cuongnguyen.BE_Job.pks;

import java.io.Serializable;

import lombok.Getter;
import lombok.Setter;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.User;

@Getter
@Setter
public class ReviewCompanyPK implements Serializable {
    private User user;
    private Company company;
}
