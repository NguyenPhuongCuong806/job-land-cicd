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
import vn.cuongnguyen.BE_Job.domain.response.resume.ResCreateResumeDTO;
import vn.cuongnguyen.BE_Job.domain.response.resume.ResFindResumeDTO;
import vn.cuongnguyen.BE_Job.repository.ResumeRepository;
import vn.cuongnguyen.BE_Job.repository.UserRepository;

@Service
@AllArgsConstructor
public class ResumeService {
    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;

    public Resume handleCreateResume(Resume resume) {
        resume.setDefault(true);
        return this.resumeRepository.save(resume);
    }

    public Long handleCountResume(User user) {
        return this.resumeRepository.countByUser(user);
    }

    public Resume handleUpdateURl(Resume resumeCurrent, Resume resumeBody) {
        resumeCurrent.setUrl(resumeBody.getUrl());
        return this.resumeRepository.save(resumeCurrent);
    }

    public Resume handleFetchResumeById(long id) {
        Optional<Resume> optional = this.resumeRepository.findById(id);
        if (!optional.isEmpty()) {
            return optional.get();
        }

        return null;
    }

    public Resume handleUpdateResume(Resume currentResume, Resume bodyResume) {
        currentResume.setStatus(bodyResume.getStatus());
        return this.resumeRepository.save(currentResume);
    }

    public ResultPaginationDTO handleFetchAllResume(Specification<Resume> spec, Pageable pageable) {
        Page<Resume> page = this.resumeRepository.findAll(spec, pageable);

        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<ResFindResumeDTO> findResumeDTOs = page.getContent().stream()
                .map(x -> this.convertResume(x)).collect(Collectors.toList());

        rs.setResult(findResumeDTOs);
        return rs;
    }

    public Resume handleFetchResumeByUser(User user) {
        return this.resumeRepository.findByUser(user);
    }

    public ResCreateResumeDTO convertCreateResume(Resume resume) {
        ResCreateResumeDTO createResumeDTO = new ResCreateResumeDTO();
        createResumeDTO.setId(resume.getId());
        createResumeDTO.setUrl(resume.getUrl());
        createResumeDTO.setOpen(resume.isOpen());
        createResumeDTO.setCreatedAt(resume.getCreatedAt());
        createResumeDTO.setCreatedBy(resume.getCreatedBy());
        return createResumeDTO;
    }

    public ResFindResumeDTO convertResume(Resume resume) {
        ResFindResumeDTO resFindResumeDTO = new ResFindResumeDTO();
        resFindResumeDTO.setId(resume.getId());
        resFindResumeDTO.setUrl(resume.getUrl());
        resFindResumeDTO.setOpen(resume.isOpen());
        resFindResumeDTO.setDefault(resume.isDefault());
        resFindResumeDTO.setCreatedAt(resume.getCreatedAt());
        resFindResumeDTO.setCreatedBy(resume.getCreatedBy());
        resFindResumeDTO.setUpdatedAt(resume.getUpdatedAt());
        resFindResumeDTO.setUpdatedBy(resume.getUpdatedBy());
        resFindResumeDTO.setStatus(resume.getStatus());
        // resFindResumeDTO.setJobs(resume.getJobs());
        ResFindResumeDTO.User user = new ResFindResumeDTO.User();
        user.setId(resume.getUser().getId());
        user.setEmail(resume.getUser().getEmail());
        user.setName(resume.getUser().getName());
        resFindResumeDTO.setUser(user);

        return resFindResumeDTO;
    }
}
