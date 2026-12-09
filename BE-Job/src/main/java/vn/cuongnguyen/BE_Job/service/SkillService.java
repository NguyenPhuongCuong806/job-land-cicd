package vn.cuongnguyen.BE_Job.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.repository.SkillRepository;

@Service
@AllArgsConstructor
public class SkillService {
    private final SkillRepository skillRepository;

    public Skill handleCreateSkill(String name) {
        Skill skill = new Skill();
        skill.setName(name);
        skill.setActive(true);
        return this.skillRepository.save(skill);
    }

    public boolean isExistSkill(String name) {
        return this.skillRepository.existsByName(name);
    }

    public Skill handleDeleteSkill(Skill skill) {
        skill.setActive(false);
        return this.skillRepository.save(skill);
    }

    public Skill handleActiveSkill(Skill skill) {
        skill.setActive(true);
        return this.skillRepository.save(skill);
    }

    public Skill handleFetchSkillById(long id) {
        if (!this.skillRepository.findById(id).isEmpty()) {
            return this.skillRepository.findById(id).get();
        }
        return null;
    }

    public ResultPaginationDTO handleFetchAllSkill(Specification<Skill> spec, Pageable pageable) {
        Page<Skill> page = this.skillRepository.findAll(spec, pageable);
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

    public Skill handleUpdateSkill(Skill currentSkill, Skill bodySkill) {
        currentSkill.setActive(bodySkill.isActive());
        currentSkill.setName(bodySkill.getName());
        return this.skillRepository.save(currentSkill);

    }

}
