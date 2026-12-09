package vn.cuongnguyen.BE_Job.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.Skill;
import vn.cuongnguyen.BE_Job.repository.CompanyRepository;
import vn.cuongnguyen.BE_Job.repository.SkillRepository;
import vn.cuongnguyen.BE_Job.util.constant.ActionEnum;

@Service
@AllArgsConstructor
public class ActionCompanyService {
    private final CompanyRepository companyRepository;
    private final SkillRepository skillRepository;

    public Company handleSendReqUpdateCompany(Company currentCompany, Company bodyCompany) {
        currentCompany.setWaitActive(this.convertCompanyToString(bodyCompany));
        currentCompany.setAction(ActionEnum.UPDATE);

        return this.companyRepository.save(currentCompany);
    }

    public Company handleSendReqDeleteCompany(Company company) {
        company.setWaitActive(this.convertCompanyToString(company));
        company.setAction(ActionEnum.DELETE);

        return this.companyRepository.save(company);
    }

    public Company handleActionPassJob(Company company) throws JsonMappingException, JsonProcessingException {
        ObjectMapper mapper = new ObjectMapper().registerModule(new JavaTimeModule());
        Company companyUpdate = mapper.readValue(company.getWaitActive(), Company.class);

        company.setName(companyUpdate.getName());
        company.setAddress(companyUpdate.getAddress());
        company.setLogo(companyUpdate.getLogo());
        company.setCountry(companyUpdate.getCountry());
        company.setOvertime(companyUpdate.isOvertime());
        company.setCompanyModelEnum(companyUpdate.getCompanyModelEnum());
        company.setCompanyType(companyUpdate.getCompanyType());
        company.setCompanySizeEnum(companyUpdate.getCompanySizeEnum());
        company.setWorkStartTime(companyUpdate.getWorkStartTime());
        company.setWorkEndTime(companyUpdate.getWorkEndTime());
        company.setDescription(companyUpdate.getDescription());
        company.setExpertise(companyUpdate.getExpertise());

        company.setSkills(companyUpdate.getSkills());
        company.setAction(null);
        company.setWaitActive(null);

        return this.companyRepository.save(company);
    }

    public Void handleRejectUpdateCompany(Company company) {
        company.setAction(null);
        company.setWaitActive(null);
        this.companyRepository.save(company);
        return null;
    }

    public Void handleRejectDeleteCompany(Company company) {
        company.setAction(null);
        company.setWaitActive(null);
        this.companyRepository.save(company);
        return null;
    }

    public String convertCompanyToString(Company company) {
        JsonObject jsonObject = new JsonObject();
        jsonObject.addProperty("name", company.getName());
        jsonObject.addProperty("address", company.getAddress());
        jsonObject.addProperty("description", company.getDescription());
        jsonObject.addProperty("expertise", company.getExpertise());
        jsonObject.addProperty("logo", company.getLogo());
        jsonObject.addProperty("country", company.getCountry());
        jsonObject.addProperty("overtime", company.isOvertime());
        jsonObject.addProperty("workStartTime", company.getWorkStartTime());
        jsonObject.addProperty("workEndTime", company.getWorkEndTime());
        jsonObject.addProperty("companyModelEnum",
                company.getCompanyModelEnum() != null ? company.getCompanyModelEnum().toString() : null);
        jsonObject.addProperty("companyType", company.getCompanyType());
        jsonObject.addProperty("companySizeEnum",
                company.getCompanySizeEnum() != null ? company.getCompanySizeEnum().toString() : null);
        // jsonObject.add("registerCompany",
        // this.convertRegisterCompanyToString(company.getRegisterCompany()));

        if (company.getSkills() != null && !company.getSkills().isEmpty()) {
            List<JsonObject> lst = new ArrayList<JsonObject>();

            List<Long> longs = new ArrayList<>();
            for (Skill skill : company.getSkills()) {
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

    public JsonObject convertSkillToString(Skill skill) {
        JsonObject jsonObject = new JsonObject();

        jsonObject.addProperty("id", skill.getId());
        jsonObject.addProperty("name", skill.getName());
        jsonObject.addProperty("active", skill.isActive());

        return jsonObject;
    }

}
