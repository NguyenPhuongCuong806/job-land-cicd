package vn.cuongnguyen.BE_Job.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.SkillSubscriber;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.service.SkillService;
import vn.cuongnguyen.BE_Job.service.SkillSubscriberService;
import vn.cuongnguyen.BE_Job.service.SubscriberService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
@AllArgsConstructor
public class SkillSubscriberController {
    private final SkillSubscriberService skillSubscriberService;
    private final SubscriberService subscriberService;
    private final UserService userService;
    private final SkillService skillService;

    public String getEmailUser() {
        return SecurityUntil.getCurrentUserLogin().isPresent() == true
                ? SecurityUntil.getCurrentUserLogin().get()
                : "";
    }

    @PostMapping("/skill-subscriber")
    @ApiMessage("add subscriber skill success")
    public ResponseEntity<SkillSubscriber> handleSaveSkillSubscriber(@RequestBody SkillSubscriber skillSubscriber)
            throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }

        if (skillSubscriber.getSkill().getId() == null) {
            throw new IdInvalidException("skill không tồn tại");
        }

        Skill skill = this.skillService.handleFetchSkillById(skillSubscriber.getSkill().getId());
        if (skill == null) {
            throw new IdInvalidException("skill không tồn tại");
        }

        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);
        if (subscriber == null) {
            Subscriber subscriberSave = new Subscriber();
            subscriberSave.setEmail(email);
            subscriberSave.setUser(user);
            subscriber = this.subscriberService.handleSave(subscriberSave);
        }

        if (this.skillSubscriberService.handleCountSkillSubscriber(subscriber) > 4) {
            throw new IdInvalidException("số lượng skill đăng ký đã đầy");
        }
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(this.skillSubscriberService.handleSaveSubscriber(skill, subscriber));
    }

    @DeleteMapping("/skill-subscriber/{skillId}")
    @ApiMessage("delete subscriber skill success")
    public ResponseEntity<Void> handleDeleteById(@PathVariable("skillId") long skillId)
            throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }
        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);
        Skill skill = this.skillService.handleFetchSkillById(skillId);
        SkillSubscriber skillSubscriber = this.skillSubscriberService.handleFetchById(skill, subscriber);
        if (skillSubscriber == null) {
            throw new IdInvalidException("không tìm thấy skill đang ký");
        }
        this.skillSubscriberService.handleDeleteById(skillSubscriber);
        return ResponseEntity.ok().body(null);
    }

    @PutMapping("/skill-subscriber")
    @ApiMessage("update skill subscriber success")
    public ResponseEntity<SkillSubscriber> handleUpdateSkillSubscriber(@RequestBody SkillSubscriber skillSubscriber)
            throws IdInvalidException {
        String email = this.getEmailUser();

        User user = this.userService.handleGetUserByUsername(email);
        if (user == null) {
            throw new IdInvalidException("user không tồn tại");
        }
        Subscriber subscriber = this.subscriberService.handleFetchByEmail(email);
        Skill skill = this.skillService.handleFetchSkillById(skillSubscriber.getSkill().getId());
        SkillSubscriber skillSubscriberSave = this.skillSubscriberService.handleFetchById(skill, subscriber);
        if (skillSubscriberSave == null) {
            throw new IdInvalidException("không tìm thấy skill đang ký");
        }
        SkillSubscriber skillSubscriberRes = null;
        if (skillSubscriberSave.isSendEmail() == true) {
            skillSubscriberRes = this.skillSubscriberService.handlePauseMail(skillSubscriberSave);
        } else {
            skillSubscriberRes = this.skillSubscriberService.handleUnPauseMail(skillSubscriberSave);

        }
        return ResponseEntity.status(HttpStatus.OK)
                .body(skillSubscriberRes);
    }

}
