package vn.cuongnguyen.BE_Job.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.google.gson.JsonObject;
import com.google.gson.JsonArray;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.repository.JobRepository;
import vn.cuongnguyen.BE_Job.repository.SkillRepository;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;

@Service
@AllArgsConstructor
public class ActionJobService {

    private final JobRepository jobRepository;
    private final SkillRepository skillRepository;

    public Job handleSendReqCreateJob(Job job) {
        List<Long> idSkills = new ArrayList<>();

        for (Skill skills : job.getSkills()) {
            idSkills.add(skills.getId());
        }

        List<Skill> skills = this.skillRepository.findByIdIn(idSkills);
        job.setSkills(skills);
        Job jobWait = new Job();
        jobWait.setAction(ActionEnum.CREATE);
        jobWait.setWaitActive(this.convertJobToString(job));
        jobWait.setCompany(job.getCompany());
        return this.jobRepository.save(jobWait);
    }

    public Job handleSendReqUpdateJob(Job currentJob, Job bodyJob) {
        currentJob.setWaitActive(this.convertJobToString(bodyJob));
        currentJob.setAction(ActionEnum.UPDATE);

        return this.jobRepository.save(currentJob);
    }

    public Job handleSendReqDeleteJob(Job job) {
        Job jobUpdate = new Job();
        jobUpdate.setName(job.getName());
        jobUpdate.setLocation(job.getLocation());
        jobUpdate.setSalary(job.getSalary());
        jobUpdate.setQuantity(job.getQuantity());
        jobUpdate.setLevel(job.getLevel());
        jobUpdate.setDescription(job.getDescription());
        jobUpdate.setStartDate(job.getStartDate());
        jobUpdate.setEndDate(job.getEndDate());

        jobUpdate.setSkills(job.getSkills());
        jobUpdate.setAction(null);
        jobUpdate.setWaitActive(null);
        jobUpdate.setActive(false);
        job.setWaitActive(this.convertJobToString(jobUpdate));
        job.setAction(ActionEnum.DELETE);

        return this.jobRepository.save(job);
    }

    public Job handleActionPassJob(Job job) throws JsonMappingException, JsonProcessingException {
        ObjectMapper mapper = new ObjectMapper().registerModule(new JavaTimeModule());
        Job jobUpdate = mapper.readValue(job.getWaitActive(), Job.class);

        job.setName(jobUpdate.getName());
        job.setLocation(jobUpdate.getLocation());
        job.setSalary(jobUpdate.getSalary());
        job.setQuantity(jobUpdate.getQuantity());
        job.setLevel(jobUpdate.getLevel());
        job.setDescription(jobUpdate.getDescription());
        job.setStartDate(jobUpdate.getStartDate());
        job.setEndDate(jobUpdate.getEndDate());
        job.setActive(jobUpdate.isActive());

        job.setSkills(jobUpdate.getSkills());
        job.setAction(null);
        job.setWaitActive(null);

        return this.jobRepository.save(job);
    }

    public JsonObject convertSkillToString(Skill skill) {
        JsonObject jsonObject = new JsonObject();

        jsonObject.addProperty("id", skill.getId());
        jsonObject.addProperty("name", skill.getName());
        jsonObject.addProperty("active", skill.isActive());

        return jsonObject;
    }

    public String convertJobToString(Job job) {
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("name", job.getName());
        jsonObject.addProperty("location", job.getLocation());
        jsonObject.addProperty("salary", job.getSalary());
        jsonObject.addProperty("quantity", job.getQuantity());
        jsonObject.addProperty("level", job.getLevel().toString());
        jsonObject.addProperty("description", job.getDescription());
        jsonObject.addProperty("startDate", job.getStartDate().toString());
        jsonObject.addProperty("endDate", job.getEndDate().toString());
        jsonObject.addProperty("active", job.isActive());

        if (job.getSkills() != null && !job.getSkills().isEmpty()) {
            List<JsonObject> lst = new ArrayList<JsonObject>();

            List<Long> longs = new ArrayList<>();
            for (Skill skill : job.getSkills()) {
                longs.add(skill.getId());
            }
            List<Skill> skillss = this.skillRepository.findAllById(longs);
            for (Skill skills : skillss) {
                lst.add(this.convertSkillToString(skills));
            }
            JsonArray jsonArray = new JsonArray();

            for (JsonObject jsonObjects : lst) {
                jsonArray.add(jsonObjects);
            }
            jsonObject.add("skills", jsonArray);
        }

        return jsonObject.toString();
    }

    public Void handleRejectCreateJob(Job job) {
        this.jobRepository.delete(job);
        return null;
    }

    public Void handleRejectUpdateJob(Job job) {
        job.setAction(null);
        job.setWaitActive(null);
        this.jobRepository.save(job);
        return null;
    }

    public Void handleRejectDeleteJob(Job job) {
        job.setAction(null);
        job.setWaitActive(null);
        this.jobRepository.save(job);
        return null;
    }

}
