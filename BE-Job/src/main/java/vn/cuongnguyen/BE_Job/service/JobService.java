package vn.cuongnguyen.BE_Job.service;

import java.util.ArrayList;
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
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.response.ResCreateJobDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchJobDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.repository.JobRepository;
import vn.cuongnguyen.BE_Job.repository.ResumeRepository;
import vn.cuongnguyen.BE_Job.repository.SkillRepository;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;

@Service
@AllArgsConstructor
public class JobService {
    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;
    private final ResumeRepository resumeRepository;

    public Job handleCreateJob(Job job) {
        List<Long> idSkills = new ArrayList<>();

        for (Skill skills : job.getSkills()) {
            idSkills.add(skills.getId());
        }

        List<Skill> skills = this.skillRepository.findByIdIn(idSkills);
        job.setSkills(skills);
        return this.jobRepository.save(job);
    }

    public Job handleFetchJobById(long id) {
        Optional<Job> optional = this.jobRepository.findById(id);
        if (!optional.isEmpty()) {
            return optional.get();
        }
        return null;
    }

    public ResultPaginationDTO handleFetchAllJob(Specification<Job> spec, Pageable pageable, Company company) {

        Specification<Job> specification = Specification.where(this.queryFetchJobs(company));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<Job> page = this.jobRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFetchJobDTO> jobDTOs = page.getContent()
                .stream().map(x -> this.convertFetchJobDTO(x))
                .collect(Collectors.toList());
        rs.setResult(jobDTOs);

        return rs;
    }

    public static Specification<Job> queryFetchJobs(Company company) {
        return (root, query, builder) -> {
            query.distinct(true);
            Join<Object, Object> companyJob = root.join("company", JoinType.LEFT);

            if (company != null) {
                return builder.and(
                        builder.or(
                                builder.equal(root.get("action"), ActionEnum.UPDATE),
                                builder.equal(root.get("action"), ActionEnum.DELETE),
                                builder.isNull(root.get("action"))),
                        builder.equal(companyJob.get("name"), company.getName()));
            }

            return builder.or(
                    builder.equal(root.get("action"), ActionEnum.UPDATE),
                    builder.equal(root.get("action"), ActionEnum.DELETE),
                    builder.isNull(root.get("action")));

        };
    }

    public ResultPaginationDTO handleFetchAllJobWait(Specification<Job> spec, Pageable pageable, Company company) {

        Specification<Job> specification = Specification.where(this.queryFetchJobWait(company));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<Job> page = this.jobRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFetchJobDTO> jobDTOs = page.getContent()
                .stream().map(x -> this.convertFetchJobDTO(x))
                .collect(Collectors.toList());
        rs.setResult(jobDTOs);

        return rs;
    }

    public static Specification<Job> queryFetchJobWait(Company company) {
        return (root, query, builder) -> {

            query.distinct(true);
            Join<Object, Object> companyJob = root.join("company", JoinType.LEFT);

            if (company != null) {
                return builder.and(
                        builder.or(
                                builder.isNotNull(root.get("action")),
                                builder.isNotNull(root.get("waitActive"))),
                        builder.equal(companyJob.get("name"), company.getName()));
            }

            return builder.or(
                    builder.isNotNull(root.get("action")),
                    builder.isNotNull(root.get("waitActive")));
        };
    }

    public Job handleUpdateJob(Job currentJob, Job bodyJob) {
        currentJob.setName(bodyJob.getName());
        currentJob.setAction(bodyJob.getAction());
        currentJob.setDescription(bodyJob.getDescription());
        currentJob.setEndDate(bodyJob.getEndDate());
        currentJob.setLevel(bodyJob.getLevel());
        currentJob.setLocation(bodyJob.getLocation());
        currentJob.setQuantity(bodyJob.getQuantity());
        currentJob.setActive(bodyJob.isActive());
        List<Long> longs = new ArrayList<>();
        for (Skill skill : bodyJob.getSkills()) {
            longs.add(skill.getId());
        }
        List<Skill> skills = this.skillRepository.findAllById(longs);
        currentJob.setSkills(skills);
        currentJob.setSalary(bodyJob.getSalary());
        currentJob.setWaitActive(bodyJob.getWaitActive());

        return this.jobRepository.save(currentJob);
    }

    public Void handleDeleteJob(Job job) {
        this.jobRepository.delete(job);
        return null;
    }

    public ResCreateJobDTO convertJobDTO(Job job) {
        ResCreateJobDTO createJobDTO = new ResCreateJobDTO();
        createJobDTO.setName(job.getName());
        createJobDTO.setAction(job.getAction());
        createJobDTO.setCreatedAt(job.getCreatedAt());
        createJobDTO.setCreatedBy(job.getCreatedBy());
        createJobDTO.setDescription(job.getDescription());
        createJobDTO.setEndDate(job.getEndDate());
        createJobDTO.setLevel(job.getLevel());
        createJobDTO.setLocation(job.getLocation());
        createJobDTO.setQuantity(job.getQuantity());
        createJobDTO.setSalary(job.getSalary() == null ? 0 : job.getSalary());
        createJobDTO.setStartDate(job.getStartDate());
        createJobDTO.setWaitActive(job.getWaitActive());
        if (job.getSkills() != null && job.getSkills().isEmpty()) {
            List<Long> longs = new ArrayList<>();
            for (Skill skill : job.getSkills()) {
                longs.add(skill.getId());
            }

            List<Skill> skills = this.skillRepository.findAllById(longs);
            List<String> strings = new ArrayList<>();
            for (Skill skill : skills) {
                strings.add(skill.getName());
            }
            createJobDTO.setSkills(strings);
        }

        return createJobDTO;
    }

    public ResFetchJobDTO convertFetchJobDTO(Job job) {
        ResFetchJobDTO fetchJobDTO = new ResFetchJobDTO();
        fetchJobDTO.setId(job.getId());
        fetchJobDTO.setName(job.getName());
        fetchJobDTO.setAction(job.getAction());
        fetchJobDTO.setCreatedAt(job.getCreatedAt());
        fetchJobDTO.setCreatedBy(job.getCreatedBy());
        fetchJobDTO.setUpdatedAt(job.getUpdatedAt());
        fetchJobDTO.setUpdatedBy(job.getUpdatedBy());
        fetchJobDTO.setActive(job.isActive());
        fetchJobDTO.setDescription(job.getDescription());
        fetchJobDTO.setEndDate(job.getEndDate());
        fetchJobDTO.setLevel(job.getLevel());
        fetchJobDTO.setLocation(job.getLocation());
        fetchJobDTO.setQuantity(job.getQuantity());
        fetchJobDTO.setSalary(job.getSalary() == null ? 0 : job.getSalary());
        fetchJobDTO.setStartDate(job.getStartDate());
        fetchJobDTO.setWaitActive(job.getWaitActive());
        fetchJobDTO.setSkills(job.getSkills());

        ResFetchJobDTO.Company company = new ResFetchJobDTO.Company();
        company.setId(job.getCompany().getId());
        company.setName(job.getCompany().getName());
        company.setLogo(job.getCompany().getLogo());
        company.setAddress(job.getCompany().getAddress());
        fetchJobDTO.setCompany(company);

        return fetchJobDTO;
    }
}
