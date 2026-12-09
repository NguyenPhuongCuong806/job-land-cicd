package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.ResumeJob;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.resume.ResFetchResumeJobDTO;
import vn.cuongnguyen.BE_Job.repository.ResumeJobRepository;
import vn.cuongnguyen.BE_Job.util.constant.ResumeEnum;

@Service
@AllArgsConstructor
public class ResumeJobService {
    private final ResumeJobRepository resumeJobRepository;

    public ResumeJob handleApplyJob(ResumeJob resumeJob) {
        resumeJob.setStatus(ResumeEnum.PENDING);
        return this.resumeJobRepository.save(resumeJob);
    }

    public ResumeJob handleFetchById(long id) {
        Optional<ResumeJob> optional = this.resumeJobRepository.findById(id);
        if (!optional.isEmpty()) {
            return optional.get();
        }
        return null;
    }

    public ResultPaginationDTO handleFetchAllByEmail(Specification<ResumeJob> spec, Pageable pageable, String email) {

        Specification<ResumeJob> specification = Specification.where(this.queryFetchResumeJobByEmail(email));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<ResumeJob> page = this.resumeJobRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFetchResumeJobDTO> users = page.getContent()
                .stream().map(x -> this.convertResumeJob(x))
                .collect(Collectors.toList());

        rs.setResult(users);

        return rs;
    }

    public static Specification<ResumeJob> queryFetchResumeJobByEmail(String email) {
        return (root, query, builder) -> {
            return builder.equal(root.get("email"), email);
        };
    }

    public ResultPaginationDTO handleFetchAll(Specification<ResumeJob> spec, Pageable pageable, Company company) {

        Specification<ResumeJob> specification = Specification.where(this.queryFetchResumeJob(company));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<ResumeJob> page = null;
        if (company != null) {
            page = this.resumeJobRepository.findAll(specification, pageable);
        } else {
            page = this.resumeJobRepository.findAll(spec, pageable);
        }

        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFetchResumeJobDTO> users = page.getContent()
                .stream().map(x -> this.convertResumeJob(x))
                .collect(Collectors.toList());

        rs.setResult(users);

        return rs;
    }

    public static Specification<ResumeJob> queryFetchResumeJob(Company company) {
        return (root, query, builder) -> {
            query.distinct(true);
            Join<Object, Object> resumeJob = root.join("job", JoinType.LEFT);
            Join<Object, Object> companyJob = resumeJob.join("company", JoinType.LEFT);

            return builder.equal(companyJob.get("name"), company.getName());
        };
    }

    public ResumeJob handleUpdateResumeJob(ResumeJob resumeJob) {
        return this.resumeJobRepository.save(resumeJob);
    }

    public ResumeJob handleFetchResumeJobByEmailAndJob(Job job, String email) {
        return this.resumeJobRepository.findResumeJobByJobAndEmail(job, email);
    }

    public ResFetchResumeJobDTO convertResumeJob(ResumeJob resumeJob) {
        ResFetchResumeJobDTO resFetchResumeJobDTO = new ResFetchResumeJobDTO();
        resFetchResumeJobDTO.setId(resumeJob.getId());
        resFetchResumeJobDTO.setUrl(resumeJob.getUrl());
        resFetchResumeJobDTO.setStatus(resumeJob.getStatus());
        resFetchResumeJobDTO.setEmail(resumeJob.getEmail());
        resFetchResumeJobDTO.setName(resumeJob.getName());
        resFetchResumeJobDTO.setLetter(resumeJob.getLetter());

        ResFetchResumeJobDTO.Job job = new ResFetchResumeJobDTO.Job();

        job.setId(resumeJob.getJob().getId());
        job.setName(resumeJob.getJob().getName());
        job.setLocation(resumeJob.getJob().getLocation());
        job.setSalary(resumeJob.getJob().getSalary());
        job.setActive(resumeJob.getJob().isActive());
        job.setStartDate(resumeJob.getJob().getStartDate());
        job.setEndDate(resumeJob.getJob().getEndDate());
        ResFetchResumeJobDTO.Company company = new ResFetchResumeJobDTO.Company();

        List<ResFetchResumeJobDTO.Skill> skills = resumeJob.getJob().getSkills()
                .stream().map(x -> new ResFetchResumeJobDTO.Skill(x.getId(), x.getName()))
                .collect(Collectors.toList());

        job.setSkills(skills);

        company.setId(resumeJob.getJob().getCompany().getId());
        company.setName(resumeJob.getJob().getCompany().getName());
        company.setLogo(resumeJob.getJob().getCompany().getLogo());
        job.setCompany(company);

        resFetchResumeJobDTO.setJob(job);
        resFetchResumeJobDTO.setCreatedAt(resumeJob.getCreatedAt());
        resFetchResumeJobDTO.setCreatedBy(resumeJob.getCreatedBy());
        resFetchResumeJobDTO.setUpdatedAt(resumeJob.getUpdatedAt());
        resFetchResumeJobDTO.setUpdatedBy(resumeJob.getUpdatedBy());
        return resFetchResumeJobDTO;
    }
}
