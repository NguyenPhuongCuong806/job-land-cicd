package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.text.Normalizer;
import java.util.regex.Pattern;
import java.time.Instant;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Job;
import vn.cuongnguyen.BE_Job.domain.Subscriber;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchSubscriber;
import vn.cuongnguyen.BE_Job.domain.response.ResFetchSubscriberByEmail;
import vn.cuongnguyen.BE_Job.domain.response.ResUserJob;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.repository.JobRepository;
import vn.cuongnguyen.BE_Job.repository.SubscriberRepository;

@Service
@AllArgsConstructor
public class SubscriberService {
        private final SubscriberRepository subscriberRepository;
        private final JobRepository jobRepository;

        public Subscriber handleSave(Subscriber subscriber) {
                return this.subscriberRepository.save(subscriber);
        }

        public Subscriber handleFetchByEmail(String email) {
                return this.subscriberRepository.findByEmail(email);
        }

        public List<Subscriber> handleFetchAllSubscriber() {
                return this.subscriberRepository.findAll();
        }

        public Subscriber handleFetchById(long id) {
                Optional<Subscriber> optional = this.subscriberRepository.findById(id);
                if (optional.isPresent()) {
                        return optional.get();
                }
                return null;
        }

        @Transactional(readOnly = true)
        public List<Job> handleFetchJobBySubscriber(Subscriber subscriber) {
                List<Long> skillIds = subscriber.getSkillSubscribers().stream()
                                .filter(x -> x.isSendEmail() == true)
                                .map(x -> x.getSkill().getId()).collect(Collectors.toList());
                List<Long> companyIds = subscriber.getCompanySubscribers().stream()
                                .filter(x -> x.isSendEmail() == true)
                                .map(x -> x.getCompany().getId()).collect(Collectors.toList());

                return this.jobRepository.findBySkillsIdInOrCompanyIdIn(skillIds, companyIds);
        }

        @Transactional(readOnly = true)
        public ResultPaginationDTO handleFetchAllByEmail(Specification<Job> spec, Pageable pageable,
                        Subscriber subscriber) {

                List<Long> skillIds = subscriber.getSkillSubscribers().stream()
                                .map(x -> x.getSkill().getId()).collect(Collectors.toList());
                List<Long> companyIds = subscriber.getCompanySubscribers().stream()
                                .map(x -> x.getCompany().getId()).collect(Collectors.toList());
                Specification<Job> specification = Specification
                                .where(this.queryFetchJobBySubscriber(skillIds, companyIds));

                if (spec != null) {
                        specification = specification.and(spec);
                }

                Page<Job> page = this.jobRepository.findAll(specification, pageable);
                ResultPaginationDTO rs = new ResultPaginationDTO();
                ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

                mt.setPage(page.getNumber() + 1);
                mt.setPageSize(page.getSize());
                mt.setPages(page.getTotalPages());
                mt.setTotal(page.getTotalElements());

                rs.setMeta(mt);

                List<ResUserJob> users = page.getContent()
                                .stream().map(x -> this.convertFetchJobDTO(x))
                                .collect(Collectors.toList());

                rs.setResult(users);

                return rs;
        }

        public static Specification<Job> queryFetchJobBySubscriber(List<Long> skillIds, List<Long> companyIds) {
                return (root, query, builder) -> {
                        query.distinct(true);

                        Join<Object, Object> skillJob = root.join("skills", JoinType.LEFT);
                        Join<Object, Object> companyJob = root.join("company", JoinType.LEFT);

                        return builder.and(
                                        builder.or(
                                                        skillJob.get("id").in(skillIds),
                                                        companyJob.get("id").in(companyIds)),
                                        builder.equal(root.get("active"), true),
                                        builder.greaterThan(root.get("endDate"), Instant.now()));
                };
        }

        @Transactional(readOnly = true)
        public ResFetchSubscriber convertSkillSubscriber(Subscriber subscriber) {
                ResFetchSubscriber resFetchSkillSubscriber = new ResFetchSubscriber();
                resFetchSkillSubscriber.setId(subscriber.getId());
                resFetchSkillSubscriber.setEmail(subscriber.getEmail());

                List<ResFetchSubscriber.Skill> skills = subscriber.getSkillSubscribers().stream()
                                .map(x -> new ResFetchSubscriber.Skill(x.getSkill().getId(), x.getSkill().getName(),
                                                x.isSendEmail()))
                                .collect(Collectors.toList());
                resFetchSkillSubscriber.setSkills(skills);

                List<ResFetchSubscriber.Company> companies = subscriber.getCompanySubscribers().stream()
                                .map(x -> new ResFetchSubscriber.Company(x.getCompany().getId(),
                                                x.getCompany().getName(),
                                                x.isSendEmail()))
                                .collect(Collectors.toList());

                resFetchSkillSubscriber.setCompanies(companies);

                return resFetchSkillSubscriber;
        }

        @Transactional(readOnly = true)
        public List<ResFetchSubscriberByEmail> handleSendMailSubscriber() {
                List<Subscriber> subscribers = this.handleFetchAllSubscriber();
                List<Subscriber> subscribersFilter = subscribers.stream()
                                .filter(x -> x.getSkillSubscribers().size() > 0 || x.getCompanySubscribers().size() > 0)
                                .collect(Collectors.toList());

                List<ResFetchSubscriberByEmail> resUserJobs = subscribersFilter.stream()
                                .map(x -> this.convertFetchSubscriberMailDTO(x))
                                .collect(Collectors.toList());

                return resUserJobs;
        }

        public ResFetchSubscriberByEmail convertFetchSubscriberMailDTO(Subscriber subscriber) {
                ResFetchSubscriberByEmail resFetchSkillSubscriber = new ResFetchSubscriberByEmail();
                resFetchSkillSubscriber.setId(subscriber.getId());
                resFetchSkillSubscriber.setEmail(subscriber.getEmail());
                resFetchSkillSubscriber.setName(subscriber.getUser().getName());

                List<Job> jobs = this.handleFetchJobBySubscriber(subscriber);
                List<ResUserJob> resUserJobs = jobs.stream()
                                .filter(x -> x.isActive() == true && x.getEndDate().isAfter(Instant.now()))
                                .map(x -> this.convertFetchJobDTO(x))
                                .collect(Collectors.toList());
                resFetchSkillSubscriber.setUserJobs(resUserJobs);

                return resFetchSkillSubscriber;
        }

        public ResUserJob convertFetchJobDTO(Job job) {
                ResUserJob fetchJobDTO = new ResUserJob();
                fetchJobDTO.setId(job.getId());
                fetchJobDTO.setName(job.getName());
                fetchJobDTO.setLocation(job.getLocation());
                fetchJobDTO.setSalary(job.getSalary());
                fetchJobDTO.setActive(job.isActive());
                fetchJobDTO.setStartDate(job.getStartDate());
                fetchJobDTO.setEndDate(job.getEndDate());

                String nfdNormalizedString = Normalizer.normalize(job.getName(), Normalizer.Form.NFD);
                Pattern pattern = Pattern.compile("\\p{InCombiningDiacriticalMarks}+");

                String nameJob = pattern.matcher(nfdNormalizedString).replaceAll("");

                String slug = nameJob.toLowerCase()
                                .replaceAll("[^a-z0-9\\s]", "")
                                .replaceAll("\\s+", "-");
                fetchJobDTO.setUrl(slug);

                ResUserJob.Company company = new ResUserJob.Company();
                company.setId(job.getCompany().getId());
                company.setName(job.getCompany().getName());
                company.setLogo(job.getCompany().getLogo());
                fetchJobDTO.setCompany(company);

                List<ResUserJob.Skill> skills = job.getSkills()
                                .stream().map(x -> new ResUserJob.Skill(x.getId(), x.getName()))
                                .collect(Collectors.toList());

                fetchJobDTO.setSkills(skills);

                return fetchJobDTO;
        }

}
