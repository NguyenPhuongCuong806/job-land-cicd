package vn.cuongnguyen.BE_Job.service;

import java.util.List;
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
import vn.cuongnguyen.BE_Job.domain.RegisterCompany;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.request.ReqCreateCompany;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.repository.CompanyRepository;
import vn.cuongnguyen.BE_Job.repository.SkillRepository;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;

@Service
@AllArgsConstructor
public class CompanyService {
    private final CompanyRepository companyRepository;
    private final SkillRepository skillRepository;

    public Company handleFetchCompanyByName(String name) {
        return this.companyRepository.findByName(name);
    }

    public Company handleCreateCompany(Company company) {
        company.setStatus(true);
        if (company.getSkills() != null && company.getSkills().size() > 0) {
            List<Long> skillIds = company.getSkills().stream()
                    .map(x -> x.getId()).collect(Collectors.toList());
            List<Skill> skills = this.skillRepository.findAllById(skillIds);
            company.setSkills(skills);
        }

        return this.companyRepository.save(company);
    }

    public Company handleSendReqCompany(Company company) {

        return this.companyRepository.save(company);
    }

    public Company handleActiveCompany(Company company) {
        company.setStatus(true);
        return this.companyRepository.save(company);
    }

    public Company handleDeActiveCompany(Company company) {
        company.setStatus(false);
        return this.companyRepository.save(company);
    }

    public Void handleDeleteCompany(Company company) {
        this.companyRepository.delete(company);
        return null;
    }

    public Company handleFetchCompanyByID(long id) {
        if (!this.companyRepository.findById(id).isEmpty())
            return this.companyRepository.findById(id).get();
        return null;
    }

    public boolean isExistName(String name) {
        return this.companyRepository.existsByName(name);
    }

    public ResultPaginationDTO handleFetchAllCompany(
            Specification<Company> spec, Pageable pageable) {
        Specification<Company> specification = Specification.where(this.queryFetchCompany());

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<Company> page = this.companyRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        rs.setResult(page.getContent());

        return rs;
    }

    public static Specification<Company> queryFetchCompany() {
        return (root, query, builder) -> {
            return builder.or(
                    builder.equal(root.get("action"), ActionEnum.UPDATE),
                    builder.equal(root.get("action"), ActionEnum.DELETE),
                    builder.isNull(root.get("action")));

        };
    }

    public ResultPaginationDTO handleFetchAllCompanyWait(
            Specification<Company> spec, Pageable pageable) {
        Specification<Company> specification = Specification.where(this.queryFetchCompanyWait());

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<Company> page = this.companyRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        rs.setResult(page.getContent());

        return rs;
    }

    public static Specification<Company> queryFetchCompanyWait() {
        return (root, query, builder) -> {

            return builder.or(
                    builder.isNotNull(root.get("action")),
                    builder.isNotNull(root.get("waitActive")));
        };
    }

    public ResultPaginationDTO handleFetchAllCompanyIsActive(
            Specification<Company> spec, Pageable pageable) {

        Specification<Company> specification = Specification.where(this.queryFetchCompanyIsActive());

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<Company> page = this.companyRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        rs.setResult(page.getContent());

        return rs;
    }

    public static Specification<Company> queryFetchCompanyIsActive() {
        return (root, query, builder) -> {
            return builder.equal(root.get("status"), true);

        };
    }

    public Company handleUpdateCompany(Company currentCompany, Company bodyCompany) {
        currentCompany.setAddress(bodyCompany.getAddress());
        currentCompany.setDescription(bodyCompany.getDescription());
        currentCompany.setExpertise(bodyCompany.getExpertise());
        currentCompany.setLogo(bodyCompany.getLogo());
        currentCompany.setName(bodyCompany.getName());
        currentCompany.setStatus(bodyCompany.isStatus());
        currentCompany.setCountry(bodyCompany.getCountry());
        currentCompany.setOvertime(bodyCompany.isOvertime());
        currentCompany.setWorkEndTime(bodyCompany.getWorkEndTime());
        currentCompany.setWorkStartTime(bodyCompany.getWorkStartTime());
        currentCompany.setCompanyType(bodyCompany.getCompanyType());
        currentCompany.setCompanyModelEnum(bodyCompany.getCompanyModelEnum());
        currentCompany.setCompanySizeEnum(bodyCompany.getCompanySizeEnum());
        List<Long> skillIds = bodyCompany.getSkills().stream()
                .map(x -> x.getId()).collect(Collectors.toList());
        List<Skill> skills = this.skillRepository.findAllById(skillIds);
        currentCompany.setSkills(skills);

        return this.companyRepository.save(currentCompany);
    }

}
