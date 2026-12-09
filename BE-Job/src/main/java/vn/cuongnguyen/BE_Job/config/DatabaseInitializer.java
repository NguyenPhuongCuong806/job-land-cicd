package vn.cuongnguyen.BE_Job.config;

import java.util.ArrayList;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import vn.cuongnguyen.BE_Job.domain.Permission;
import vn.cuongnguyen.BE_Job.domain.Role;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.repository.PermissionRepository;
import vn.cuongnguyen.BE_Job.repository.RoleRepository;
import vn.cuongnguyen.BE_Job.repository.UserRepository;
import vn.cuongnguyen.BE_Job.util.constant.GenderEnum;

@Service
public class DatabaseInitializer implements CommandLineRunner {

        private final PermissionRepository permissionRepository;
        private final RoleRepository roleRepository;
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        public DatabaseInitializer(PermissionRepository permissionRepository,
                        RoleRepository roleRepository,
                        UserRepository userRepository, PasswordEncoder passwordEncoder) {
                this.permissionRepository = permissionRepository;
                this.roleRepository = roleRepository;
                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
        }

        @Override
        public void run(String... args) throws Exception {
                System.out.println("Run here");
                long countPermissions = this.permissionRepository.count();
                long countRoles = this.roleRepository.count();
                long countUsers = this.userRepository.count();

                if (countPermissions == 0) {
                        ArrayList<Permission> arr = new ArrayList<>();
                        arr.add(new Permission("Create a company", "/api/v1/companies", "POST",
                                        "COMPANIES"));
                        arr.add(new Permission("Update a company", "/api/v1/companies", "PUT",
                                        "COMPANIES"));
                        arr.add(new Permission("Delete a company", "/api/v1/companies/{id}",
                                        "DELETE", "COMPANIES"));
                        arr.add(new Permission("Get a company by id", "/api/v1/companies/{id}",
                                        "GET", "COMPANIES"));
                        arr.add(new Permission("Get companies with pagination", "/api/v1/companies",
                                        "GET", "COMPANIES"));
                        arr.add(new Permission("Get company wait with pagination", "/api/v1/companies-wait", "GET",
                                        "COMPANIES"));

                        arr.add(new Permission("Create a job", "/api/v1/jobs", "POST", "JOBS"));
                        arr.add(new Permission("Update a job", "/api/v1/jobs", "PUT", "JOBS"));
                        arr.add(new Permission("Delete a job", "/api/v1/jobs/{id}", "DELETE",
                                        "JOBS"));
                        arr.add(new Permission("Get a job by id", "/api/v1/jobs/{id}", "GET",
                                        "JOBS"));
                        arr.add(new Permission("Get jobs with pagination", "/api/v1/jobs", "GET",
                                        "JOBS"));
                        arr.add(new Permission("Get jobs wait with pagination", "/api/v1/jobs-wait", "GET",
                                        "JOBS"));

                        arr.add(new Permission("Create a permission", "/api/v1/permissions", "POST",
                                        "PERMISSIONS"));
                        arr.add(new Permission("Update a permission", "/api/v1/permissions", "PUT",
                                        "PERMISSIONS"));
                        arr.add(new Permission("Delete a permission", "/api/v1/permissions/{id}",
                                        "DELETE", "PERMISSIONS"));
                        arr.add(new Permission("Get a permission by id", "/api/v1/permissions/{id}",
                                        "GET", "PERMISSIONS"));
                        arr.add(new Permission("Get permissions with pagination",
                                        "/api/v1/permissions", "GET", "PERMISSIONS"));

                        arr.add(new Permission("Create a resume", "/api/v1/resumes", "POST",
                                        "RESUMES"));
                        arr.add(new Permission("Update a resume", "/api/v1/resumes", "PUT",
                                        "RESUMES"));
                        arr.add(new Permission("Delete a resume", "/api/v1/resumes/{id}", "DELETE",
                                        "RESUMES"));
                        arr.add(new Permission("Get a resume by id", "/api/v1/resumes/{id}", "GET",
                                        "RESUMES"));
                        arr.add(new Permission("Get resumes with pagination", "/api/v1/resumes",
                                        "GET", "RESUMES"));
                        arr.add(new Permission("Get resumes apply job", "/api/v1/resume-apply-job",
                                        "GET", "RESUMES"));
                        arr.add(new Permission("update status resumes apply job", "/api/v1/resume-apply-job",
                                        "PUT", "RESUMES"));

                        arr.add(new Permission("Create a role", "/api/v1/roles", "POST", "ROLES"));
                        arr.add(new Permission("Update a role", "/api/v1/roles", "PUT", "ROLES"));
                        arr.add(new Permission("Delete a role", "/api/v1/roles/{id}", "DELETE",
                                        "ROLES"));
                        arr.add(new Permission("Get a role by id", "/api/v1/roles/{id}", "GET",
                                        "ROLES"));
                        arr.add(new Permission("Get roles with pagination", "/api/v1/roles", "GET",
                                        "ROLES"));

                        arr.add(new Permission("Create a user", "/api/v1/users", "POST", "USERS"));
                        arr.add(new Permission("Update a user", "/api/v1/users", "PUT", "USERS"));
                        arr.add(new Permission("Delete a user", "/api/v1/users/{id}", "DELETE",
                                        "USERS"));
                        arr.add(new Permission("Get a user by id", "/api/v1/users/{id}", "GET",
                                        "USERS"));
                        arr.add(new Permission("Get users with pagination", "/api/v1/users", "GET",
                                        "USERS"));

                        arr.add(new Permission("Create a skill", "/api/v1/skills", "POST", "SKILLS"));
                        arr.add(new Permission("Update a skill", "/api/v1/skills", "PUT", "SKILLS"));
                        arr.add(new Permission("Delete a skill", "/api/v1/skills/{id}", "DELETE",
                                        "SKILLS"));
                        arr.add(new Permission("Get a skill by id", "/api/v1/skills/{id}", "GET",
                                        "SKILLS"));
                        arr.add(new Permission("Get skill with pagination", "/api/v1/skill", "GET",
                                        "SKILLS"));

                        arr.add(new Permission("review create job", "/api/v1/jobs/action-pass-create", "POST",
                                        "REVIEWJOB"));
                        arr.add(new Permission("action reject update job", "/api/v1/jobs/action-reject-update/{id}",
                                        "DELETE", "REVIEWJOB"));
                        arr.add(new Permission("action reject create job", "/api/v1/jobs/action-reject-create/{id}",
                                        "DELETE",
                                        "REVIEWJOB"));
                        arr.add(new Permission("action reject delete job", "/api/v1/jobs/action-reject-delete/{id}",
                                        "DELETE",
                                        "REVIEWJOB"));

                        arr.add(new Permission("Download a file", "/api/v1/files", "POST", "FILES"));
                        arr.add(new Permission("Upload a file", "/api/v1/files", "GET", "FILES"));

                        arr.add(new Permission("search candidate", "/api/v1/candidates/search",
                                        "GET",
                                        "CANDIDATE"));
                        arr.add(new Permission("save candidate", "/api/v1/candidates",
                                        "POST",
                                        "CANDIDATE"));
                        arr.add(new Permission("fetch all saved candidate", "/api/v1/candidates",
                                        "GET",
                                        "CANDIDATE"));
                        arr.add(new Permission("delete saved candidate", "/api/v1/candidates/{companyId}/{userId}",
                                        "DELETE",
                                        "CANDIDATE"));

                        arr.add(new Permission("get all reviews by company", "/api/v1/reviews",
                                        "GET",
                                        "REVIEWS"));
                        arr.add(new Permission("delete reviews", "/api/v1/reviews/{companyId}/{userId}",
                                        "DELETE",
                                        "REVIEWS"));
                        arr.add(new Permission("update reviews", "/api/v1/reviews",
                                        "PUT",
                                        "REVIEWS"));

                        arr.add(new Permission("action reject update company",
                                        "/api/v1/companies/action-reject-update/{id}",
                                        "DELETE", "REVIEWCOMPANY"));
                        arr.add(new Permission("action reject delete company",
                                        "/api/v1/companies/action-reject-delete/{id}",
                                        "DELETE",
                                        "REVIEWCOMPANY"));
                        arr.add(new Permission("review create company", "/api/v1/companies/action-pass-create", "POST",
                                        "REVIEWCOMPANY"));

                        arr.add(new Permission("fetch all register company", "/api/v1/register-company",
                                        "GET",
                                        "REGISTERCOMPANY"));
                        arr.add(new Permission("create register company", "/api/v1/register-company",
                                        "POST",
                                        "REGISTERCOMPANY"));
                        arr.add(new Permission("fetch register company by id", "/api/v1/register-company/{id}",
                                        "GET",
                                        "REGISTERCOMPANY"));
                        arr.add(new Permission("delete register company", "/api/v1/register-company/{id}",
                                        "DELETE",
                                        "REGISTERCOMPANY"));

                        this.permissionRepository.saveAll(arr);

                }

                if (countRoles == 0) {
                        List<Permission> allPermissions = this.permissionRepository.findAll();

                        Role adminRole = new Role();
                        adminRole.setName("SUPER_ADMIN");
                        adminRole.setDescription("Admin thì full permissions");
                        adminRole.setActive(true);
                        adminRole.setPermissions(allPermissions);

                        this.roleRepository.save(adminRole);
                }

                if (countUsers == 0) {
                        User adminUser = new User();
                        adminUser.setEmail("admin@gmail.com");
                        adminUser.setAddress("hn");
                        adminUser.setAge(25);
                        adminUser.setGender(GenderEnum.MALE);
                        adminUser.setName("I'm super admin");
                        adminUser.setType("CREDENTIAL");
                        adminUser.setVerify(true);
                        adminUser.setPassword(this.passwordEncoder.encode("123456"));

                        Role adminRole = this.roleRepository.findByName("SUPER_ADMIN");
                        if (adminRole != null) {
                                adminUser.setRole(adminRole);
                        }

                        this.userRepository.save(adminUser);
                }

                if (countPermissions > 0 && countRoles > 0 && countUsers > 0) {
                        System.out.println(">>> SKIP INIT DATABASE ~ ALREADY HAVE DATA...");
                } else
                        System.out.println(">>> END INIT DATABASE");

        }

}
