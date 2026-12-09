package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.domain.SkillSubscriber;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.pks.SubscriberSkillPK;
import vn.cuongnguyen.BE_Job.repository.SkillSubscriberRepository;

@Service
@AllArgsConstructor
public class SkillSubscriberService {
    private final SkillSubscriberRepository skillSubscriberRepository;

    public SkillSubscriber handleSaveSubscriber(Skill skill, Subscriber subscriber) {
        SkillSubscriber skillSubscriber = new SkillSubscriber();
        skillSubscriber.setSkill(skill);
        skillSubscriber.setSubscriber(subscriber);
        skillSubscriber.setSendEmail(true);
        return this.skillSubscriberRepository.save(skillSubscriber);
    }

    public SkillSubscriber handleFetchById(Skill skill, Subscriber subscriber) {
        SubscriberSkillPK subscriberSkillPK = new SubscriberSkillPK();
        subscriberSkillPK.setSkill(skill);
        subscriberSkillPK.setSubscriber(subscriber);
        Optional<SkillSubscriber> optional = this.skillSubscriberRepository.findById(subscriberSkillPK);
        if (!optional.isEmpty()) {
            return optional.get();
        }

        return null;
    }

    public Void handleDeleteById(SkillSubscriber skillSubscriber) {
        this.skillSubscriberRepository.delete(skillSubscriber);
        return null;
    }

    public SkillSubscriber handlePauseMail(SkillSubscriber skillSubscriber) {
        skillSubscriber.setSendEmail(false);
        return this.skillSubscriberRepository.save(skillSubscriber);
    }

    public SkillSubscriber handleUnPauseMail(SkillSubscriber skillSubscriber) {
        skillSubscriber.setSendEmail(true);
        return this.skillSubscriberRepository.save(skillSubscriber);
    }

    public long handleCountSkillSubscriber(Subscriber subscriber) {
        return this.skillSubscriberRepository.countBySubscriber(subscriber);
    }
}
