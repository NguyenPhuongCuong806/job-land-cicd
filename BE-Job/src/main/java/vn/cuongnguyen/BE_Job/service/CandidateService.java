package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Resume;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.candidate.ResSearchCandidateDTO;
import vn.cuongnguyen.BE_Job.repository.UserRepository;

@Service
@AllArgsConstructor
public class CandidateService {
    private final UserRepository userRepository;

    public ResultPaginationDTO handleFetchAllSubBySkill(Specification<User> spec, Pageable pageable) {
        Page<User> page = this.userRepository.findAll(spec, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());

        rs.setMeta(mt);
        List<ResSearchCandidateDTO> candidateDTOs = page.getContent()
                .stream()
                .filter(items -> items.getSubscriber() != null && items.getCompany() == null)
                .filter(item -> {
                    if (item.getResume().size() > 0) {
                        Optional<Resume> optional = item.getResume().stream()
                                .filter(x -> x.isDefault() == true).findFirst();
                        return optional.isPresent();
                    }
                    return false;
                })
                .map(x -> this.convertCandidateSearch(x))
                .collect(Collectors.toList());
        rs.setResult(candidateDTOs);
        mt.setTotal(candidateDTOs.size());

        return rs;
    }

    public ResSearchCandidateDTO convertCandidateSearch(User user) {
        ResSearchCandidateDTO candidateDTO = new ResSearchCandidateDTO();

        candidateDTO.setId(user.getId());
        candidateDTO.setEmail(user.getEmail());
        candidateDTO.setName(user.getName());

        List<ResSearchCandidateDTO.Skill> skills = user.getSubscriber().getSkillSubscribers()
                .stream().map(x -> new ResSearchCandidateDTO.Skill(x.getSkill().getId(), x.getSkill().getName()))
                .collect(Collectors.toList());

        candidateDTO.setSkills(skills);

        if (user.getResume().size() > 0) {
            Optional<Resume> optional = user.getResume().stream()
                    .filter(x -> x.isDefault() == true).findFirst();
            if (optional.isPresent()) {
                candidateDTO.setUrl(optional.get().getUrl());
                return candidateDTO;
            }
        }
        return candidateDTO;
    }

}
