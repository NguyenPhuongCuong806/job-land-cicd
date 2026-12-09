package vn.cuongnguyen.BE_Job.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import vn.cuongnguyen.BE_Job.domain.Company;
import vn.cuongnguyen.BE_Job.domain.Role;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.request.ReqLoginSocialDTO;
import vn.cuongnguyen.BE_Job.domain.request.ReqUpdateProfile;
import vn.cuongnguyen.BE_Job.domain.request.mail.ReqMailVerifyDTO;
import vn.cuongnguyen.BE_Job.domain.response.CreateUserDTO;
import vn.cuongnguyen.BE_Job.domain.response.FindUserDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.domain.response.UpdateUserDTO;
import vn.cuongnguyen.BE_Job.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final CompanyService companyService;
    private final RoleService roleService;
    private final EmailsService emailsService;

    @Value("${job.pass-word.social}")
    private String passSocial;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder,
            CompanyService companyService,
            RoleService roleService, EmailsService emailsService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.companyService = companyService;
        this.roleService = roleService;
        this.emailsService = emailsService;
    }

    public User handleCreateUser(User user) {
        if (!this.userRepository.existsByEmail(user.getEmail())) {
            String pass = user.getPassword();
            if (pass == null) {
                String hashPassWord = this.passwordEncoder.encode(passSocial);
                user.setPassword(hashPassWord);
            } else {
                String hashPassWord = this.passwordEncoder.encode(user.getPassword());
                user.setPassword(hashPassWord);
            }

            if (!user.isVerify()) {

                Instant nowDate = Instant.now();
                user.setExpire(nowDate.plus(Duration.ofMinutes(5)));

                UUID uuid = UUID.randomUUID();
                user.setCodeId(uuid.toString());

                ReqMailVerifyDTO mailVerifyDTO = new ReqMailVerifyDTO(user.getName(), user.getCodeId());

                this.emailsService.sendEmailFromTemplateSync(user.getEmail(),
                        "Xác thực tài khoản",
                        "register",
                        user.getName(),
                        mailVerifyDTO);
            }

            if (user.getCompany() != null) {
                Company company = this.companyService.handleFetchCompanyByID(user.getCompany().getId());
                user.setCompany(company == null || company.isStatus() == false ? null : company);

            }

            if (user.getRole() != null) {
                Optional<Role> optional = this.roleService.fetchRoleById(user.getRole().getId());
                user.setRole(optional.isEmpty() ? null : optional.get());
            }

            return this.userRepository.save(user);
        }
        return null;
    }

    public User handleCreateUserByReq(User user) {
        if (!this.userRepository.existsByEmail(user.getEmail())) {
            String hashPassWord = this.passwordEncoder.encode(user.getPassword());
            user.setPassword(hashPassWord);

            if (user.getCompany() != null) {
                Company company = this.companyService.handleFetchCompanyByID(user.getCompany().getId());
                user.setCompany(company);
            }

            if (user.getRole() != null) {
                Optional<Role> optional = this.roleService.fetchRoleById(user.getRole().getId());
                user.setRole(optional.isEmpty() ? null : optional.get());
            }

            return this.userRepository.save(user);
        }
        return null;
    }

    public User handleLoginWithSocial(ReqLoginSocialDTO socialDTO) {
        User user = new User();
        user.setName(socialDTO.getName());
        user.setAvatar(socialDTO.getAvatar());
        user.setEmail(socialDTO.getUsername());
        user.setType(socialDTO.getType());

        return this.userRepository.save(user);
    }

    public User handleUpdateToSocial(User userCurrent, User userSocial) {
        userCurrent.setAvatar(userSocial.getAvatar());
        userCurrent.setName(userSocial.getName());
        userCurrent.setType(userSocial.getType());
        String hashPassWord = this.passwordEncoder.encode(passSocial);
        userCurrent.setPassword(hashPassWord);
        return this.userRepository.save(userCurrent);
    }

    public User handleUpDelete(User user) {
        this.userRepository.delete(user);
        return null;
    }

    public void handleDeleteUser(long id) {
        this.userRepository.deleteById(id);
    }

    public User handleFetchUserById(long id) {
        if (!this.userRepository.findById(id).isEmpty())
            return this.userRepository.findById(id).get();
        return null;
    }

    public ResultPaginationDTO handleFetchAllUser(Specification<User> spec, Pageable pageable) {
        Page<User> page = this.userRepository.findAll(spec, pageable);
        ResultPaginationDTO rs = new ResultPaginationDTO();
        ResultPaginationDTO.Meta mt = new ResultPaginationDTO.Meta();

        mt.setPage(page.getNumber() + 1);
        mt.setPageSize(page.getSize());
        mt.setPages(page.getTotalPages());
        mt.setTotal(page.getTotalElements());

        rs.setMeta(mt);

        List<FindUserDTO> users = page.getContent()
                .stream().map(x -> this.convertResFindUserDTO(x))
                .collect(Collectors.toList());

        rs.setResult(users);

        return rs;
    }

    public User handleUpdateProfile(User userCurrent, ReqUpdateProfile profile) {
        userCurrent.setName(profile.getUsername());
        userCurrent.setAge(profile.getAge());
        userCurrent.setAddress(profile.getAddress());
        userCurrent.setAvatar(profile.getAvatar());
        userCurrent.setGender(profile.getGender());
        return this.userRepository.save(userCurrent);
    }

    public User handleUpdateUser(User user) {
        Optional<User> optional = this.userRepository.findById(user.getId());
        if (this.userRepository.existsByEmail(user.getEmail())) {
            optional.get().setAddress(user.getAddress());
            optional.get().setAge(user.getAge());
            optional.get().setName(user.getName());
            optional.get().setGender(user.getGender());
            optional.get().setActive(user.isActive());
            if (user.getCompany() != null) {
                Company company = this.companyService.handleFetchCompanyByID(user.getCompany().getId());
                if (company == null) {
                    optional.get().setCompany(null);
                } else {
                    optional.get().setCompany(user.getCompany());

                }
            }

            if (user.getRole() != null) {
                Optional<Role> optionalRole = this.roleService.fetchRoleById(user.getRole().getId());
                optional.get().setRole(optionalRole.isEmpty() ? null : optionalRole.get());
            }

            return this.userRepository.save(optional.get());
        }
        return null;
    }

    public User handleGetUserByUsername(String username) {
        return this.userRepository.findByEmail(username);
    }

    public boolean isEmailExist(String email) {
        return this.userRepository.existsByEmail(email);
    }

    public CreateUserDTO convertResCreateUserDTO(User user) {
        CreateUserDTO createUserDTO = new CreateUserDTO();
        createUserDTO.setName(user.getName());
        createUserDTO.setEmail(user.getEmail());
        createUserDTO.setAddress(user.getAddress());
        createUserDTO.setAge(user.getAge());
        createUserDTO.setGender(user.getGender());
        createUserDTO.setActive(user.isActive());
        if (user.getCompany() != null) {
            CreateUserDTO.Company company = new CreateUserDTO.Company();
            Company company2 = this.companyService.handleFetchCompanyByID(user.getCompany().getId());
            if (company2 != null) {
                company.setName(company2.getName());
                company.setId(user.getCompany().getId());
                createUserDTO.setCompany(company);
            }
        }

        createUserDTO.setCreatedAt(user.getCreatedAt());
        return createUserDTO;
    }

    public UpdateUserDTO convertResUpdateUserDTO(User user) {
        UpdateUserDTO updateUserDTO = new UpdateUserDTO();
        updateUserDTO.setName(user.getName());
        updateUserDTO.setEmail(user.getEmail());
        updateUserDTO.setAddress(user.getAddress());
        updateUserDTO.setAge(user.getAge());
        updateUserDTO.setGender(user.getGender());
        updateUserDTO.setUpdatedAt(user.getUpdatedAt());
        updateUserDTO.setActive(user.isActive());
        if (user.getCompany() != null) {
            UpdateUserDTO.Company company = new UpdateUserDTO.Company();
            Company company2 = this.companyService.handleFetchCompanyByID(user.getCompany().getId());
            if (company2 != null) {
                company.setName(company2.getName());
                company.setId(user.getCompany().getId());
                updateUserDTO.setCompany(company);
            }
        }
        return updateUserDTO;
    }

    public FindUserDTO convertResFindUserDTO(User user) {
        FindUserDTO findUserDTO = new FindUserDTO();
        findUserDTO.setId(user.getId());
        findUserDTO.setName(user.getName());
        findUserDTO.setEmail(user.getEmail());
        findUserDTO.setAvatar(user.getAvatar());
        findUserDTO.setAddress(user.getAddress());
        findUserDTO.setAge(user.getAge());
        findUserDTO.setGender(user.getGender());
        findUserDTO.setSubscriber(user.getSubscriber());
        findUserDTO.setType(user.getType());
        findUserDTO.setVerify(user.isVerify());
        findUserDTO.setActive(user.isActive());
        if (user.getCompany() != null) {
            FindUserDTO.Company company = new FindUserDTO.Company();
            company.setId(user.getCompany().getId());
            company.setName(user.getCompany().getName());
            findUserDTO.setCompany(company);
        }

        if (user.getRole() != null) {
            FindUserDTO.Role role = new FindUserDTO.Role();
            role.setId(user.getRole().getId());
            role.setName(user.getRole().getName());
            findUserDTO.setRole(role);
        }

        findUserDTO.setCreatedAt(user.getCreatedAt());
        findUserDTO.setUpdatedAt(user.getUpdatedAt());

        return findUserDTO;
    }

    public void updateUserToken(String token, String email) {
        User currentUser = this.handleGetUserByUsername(email);
        if (currentUser != null) {
            currentUser.setRefreshToken(token);
            this.userRepository.save(currentUser);
        }
    }

    public User getUserByRefreshTokenAndEmail(String token, String email) {
        return this.userRepository.findByRefreshTokenAndEmail(token, email);
    }

}
