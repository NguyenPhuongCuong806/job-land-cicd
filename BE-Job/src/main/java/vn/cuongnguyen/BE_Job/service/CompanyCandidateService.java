package vn.cuongnguyen.BE_Job.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Optional;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.CompanyCandidate;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.Resume;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.candidate.ResSearchCandidateDTO;
import vn.cuongnguyen.BE_Job.pks.CompanyCandidatePK;
import vn.cuongnguyen.BE_Job.repository.CompanyCandidateRepository;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;

@Service
@AllArgsConstructor
public class CompanyCandidateService {
    private final CompanyCandidateRepository companyCandidateRepository;

    public CompanyCandidate handleSaveCandidate(Company company, User user) {
        CompanyCandidate companyCandidate = new CompanyCandidate();
        companyCandidate.setCompany(company);
        companyCandidate.setUser(user);

        return this.companyCandidateRepository.save(companyCandidate);
    }

    public Void handleDeleteSavedCandidate(CompanyCandidate companyCandidate) {
        this.companyCandidateRepository.delete(companyCandidate);
        return null;
    }

    public CompanyCandidate handleFetchById(CompanyCandidatePK companyCandidatePK) {
        Optional<CompanyCandidate> optional = this.companyCandidateRepository.findById(companyCandidatePK);
        if (optional.isPresent()) {
            return optional.get();
        }
        return null;
    }

    public ResultPaginationDTO handleFetchAllCandidateSave(Specification<CompanyCandidate> spec, Pageable pageable,
            Company company) {
        Specification<CompanyCandidate> specification = Specification.where(this.queryFetchCandidates(company));

        if (spec != null) {
            specification = specification.and(spec);
        }

        Page<CompanyCandidate> page = this.companyCandidateRepository.findAll(specification, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);
        List<ResSearchCandidateDTO> candidateDTOs = page.getContent()
                .stream().map(x -> this.convertCandidate(x)).collect(Collectors.toList());
        rs.setResult(candidateDTOs);

        return rs;
    }

    public static Specification<CompanyCandidate> queryFetchCandidates(Company company) {
        return (root, query, builder) -> {
            query.distinct(true);
            Join<Object, Object> companyCandidate = root.join("company", JoinType.LEFT);

            return builder.equal(
                    companyCandidate.get("name"), company.getName());

        };
    }

    public ResSearchCandidateDTO convertCandidate(CompanyCandidate companyCandidate) {
        ResSearchCandidateDTO candidateDTO = new ResSearchCandidateDTO();

        candidateDTO.setId(companyCandidate.getUser().getId());
        candidateDTO.setEmail(companyCandidate.getUser().getEmail());
        candidateDTO.setName(companyCandidate.getUser().getName());

        List<ResSearchCandidateDTO.Skill> skills = companyCandidate.getUser().getSubscriber().getSkillSubscribers()
                .stream().map(x -> new ResSearchCandidateDTO.Skill(x.getSkill().getId(), x.getSkill().getName()))
                .collect(Collectors.toList());

        candidateDTO.setSkills(skills);

        if (companyCandidate.getUser().getResume().size() > 0) {
            Optional<Resume> optional = companyCandidate.getUser().getResume().stream()
                    .filter(x -> x.isDefault() == true).findFirst();
            if (optional.isPresent()) {
                candidateDTO.setUrl(optional.get().getUrl());
                return candidateDTO;
            }
        }
        return candidateDTO;
    }
}
