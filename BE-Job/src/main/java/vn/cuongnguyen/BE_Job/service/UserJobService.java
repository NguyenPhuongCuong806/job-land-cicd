package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.Join;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.ResumeJob;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.UserJob;
import vn.cuongnguyen.BE_Job.domain.response.ResUserJob;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.resume.ResFetchResumeJobDTO;
import vn.cuongnguyen.BE_Job.pks.UserJobPK;
import vn.cuongnguyen.BE_Job.repository.UserJobRepository;

@Service
@AllArgsConstructor
public class UserJobService {
    private final UserJobRepository userJobRepository;

    public UserJob handleSaveJob(User user, Job job) {
        UserJob userJob = new UserJob();
        userJob.setUser(user);
        userJob.setJob(job);

        return this.userJobRepository.save(userJob);
    }

    public Void handleDeleteSaveJob(UserJob userJob) {
        this.userJobRepository.delete(userJob);
        return null;
    }

    public UserJob handleFetchSaveJobById(UserJobPK userJobPK) {
        Optional<UserJob> optional = this.userJobRepository.findById(userJobPK);
        if (!optional.isEmpty()) {
            return optional.get();
        }

        return null;
    }

    public ResultPaginationDTO handleFetchAllByEmail(Specification<UserJob> spec, Pageable pageable, String email) {

        Specification<UserJob> specification = Specification.where(this.queryFetchResumeJobByEmail(email));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<UserJob> page = this.userJobRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResUserJob> users = page.getContent()
                .stream().map(x -> this.convertUserJob(x))
                .collect(Collectors.toList());

        rs.setResult(users);

        return rs;
    }

    public static Specification<UserJob> queryFetchResumeJobByEmail(String email) {
        return (root, query, builder) -> {
            Join<Object, Object> userJoin = root.join("user");

            return builder.equal(userJoin.get("email"), email);
        };
    }

    public ResUserJob convertUserJob(UserJob userJob) {
        ResUserJob resUserJob = new ResUserJob();

        resUserJob.setId(userJob.getJob().getId());
        resUserJob.setName(userJob.getJob().getName());
        resUserJob.setLocation(userJob.getJob().getLocation());
        resUserJob.setSalary(userJob.getJob().getSalary());
        resUserJob.setActive(userJob.getJob().isActive());
        resUserJob.setStartDate(userJob.getJob().getStartDate());
        resUserJob.setEndDate(userJob.getJob().getEndDate());
        ResUserJob.Company company = new ResUserJob.Company();

        List<ResUserJob.Skill> skills = userJob.getJob().getSkills()
                .stream().map(x -> new ResUserJob.Skill(x.getId(), x.getName()))
                .collect(Collectors.toList());

        resUserJob.setSkills(skills);

        company.setId(userJob.getJob().getCompany().getId());
        company.setName(userJob.getJob().getCompany().getName());
        company.setLogo(userJob.getJob().getCompany().getLogo());
        resUserJob.setCompany(company);

        return resUserJob;
    }

}
