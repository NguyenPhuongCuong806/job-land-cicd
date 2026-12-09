package vn.cuongnguyen.BE_Job.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.turkraft.springfilter.boot.Filter;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.service.SkillService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("api/v1")
@AllArgsConstructor
public class SkillController {
    private final SkillService skillService;

    @PostMapping("/skills")
    @ApiMessage("create new a skill")
    public ResponseEntity<Skill> handleCreateSkill(@RequestBody Skill skill) throws IdInvalidException {
        if (this.skillService.isExistSkill(skill.getName())) {
            throw new IdInvalidException("skill đã tồn tại");
        }

        return ResponseEntity.ok().body(this.skillService.handleCreateSkill(skill.getName()));
    }

    @DeleteMapping("/skills/{id}")
    @ApiMessage("delete a skill")
    public ResponseEntity<Skill> handleDeleteSkill(@PathVariable("id") long id) throws IdInvalidException {
        Skill skill = this.skillService.handleFetchSkillById(id);
        if (skill == null) {
            throw new IdInvalidException("không tìm thấy skill");
        }

        return ResponseEntity.ok().body(this.skillService.handleDeleteSkill(skill));
    }

    @GetMapping("/skills")
    @ApiMessage("fetch all skill")
    public ResponseEntity<ResultPaginationDTO> handleFetchAllSkill(
            @Filter Specification<Skill> spec, Pageable pageable) {
        return ResponseEntity.ok().body(this.skillService.handleFetchAllSkill(spec, pageable));
    }

    @GetMapping("skills/{id}")
    @ApiMessage("fetch a skill by id")
    public ResponseEntity<Skill> handleFetchSkillById(@PathVariable("id") long id) throws IdInvalidException {
        Skill skill = this.skillService.handleFetchSkillById(id);
        if (skill == null) {
            throw new IdInvalidException("không tìm thấy skill");
        }

        return ResponseEntity.ok().body(skill);
    }

    @PutMapping("/skills")
    @ApiMessage("update a skill")
    public ResponseEntity<Skill> handleUpdateSkill(@RequestBody Skill skill) throws IdInvalidException {
        Skill dbSkill = this.skillService.handleFetchSkillById(skill.getId());
        if (dbSkill == null) {
            throw new IdInvalidException("không tìm thấy skill");
        }

        if (skill.getName().equals(dbSkill.getName())) {
            return ResponseEntity.ok().body(this.skillService.handleUpdateSkill(dbSkill, skill));
        }

        if (this.skillService.isExistSkill(skill.getName())) {
            throw new IdInvalidException("skill đã tồn tại");
        }

        return ResponseEntity.ok().body(this.skillService.handleUpdateSkill(dbSkill, skill));

    }

}
