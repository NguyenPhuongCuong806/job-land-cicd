package vn.cuongnguyen.BE_Job.controller;

import java.io.IOException;
import java.net.URISyntaxException;
import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import vn.cuongnguyen.BE_Job.domain.User;
import vn.cuongnguyen.BE_Job.domain.request.ReqLoginDTO;
import vn.cuongnguyen.BE_Job.domain.request.ReqLoginSocialDTO;
import vn.cuongnguyen.BE_Job.domain.request.ReqRegisterDTO;
import vn.cuongnguyen.BE_Job.domain.request.ReqVerifyDTO;
import vn.cuongnguyen.BE_Job.domain.request.mail.ReqMailVerifyDTO;
import vn.cuongnguyen.BE_Job.domain.response.CreateUserDTO;
import vn.cuongnguyen.BE_Job.domain.response.ResLoginDTO;
import vn.cuongnguyen.BE_Job.service.EmailsService;
import vn.cuongnguyen.BE_Job.service.FileService;
import vn.cuongnguyen.BE_Job.service.UserService;
import vn.cuongnguyen.BE_Job.util.SecurityUntil;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.AccessException;
import vn.cuongnguyen.BE_Job.util.error.IdInvalidException;

@RestController
@RequestMapping("/api/v1")
public class AuthController {

    private final AuthenticationManagerBuilder authenticationManagerBuilder;
    private final SecurityUntil securityUntil;
    private final UserService userService;
    private final FileService fileService;
    private final EmailsService emailsService;

    @Value("${job.jwt.refresh-token-validity-in-seconds}")
    private long refreshTokenExpiration;

    @Value("${job.pass-word.social}")
    private String passSocial;

    public AuthController(AuthenticationManagerBuilder authenticationManagerBuilder, SecurityUntil securityUntil,
            UserService userService, FileService fileService, EmailsService emailsService) {
        this.authenticationManagerBuilder = authenticationManagerBuilder;
        this.securityUntil = securityUntil;
        this.userService = userService;
        this.fileService = fileService;
        this.emailsService = emailsService;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<ResLoginDTO> login(@Valid @RequestBody ReqLoginDTO loginDTO)
            throws IdInvalidException, AccessException {

        // Nạp input gồm username/password vào Security
        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                loginDTO.getUsername(), loginDTO.getPassword());
        // xác thực người dùng => cần viết hàm loadUserByUsername
        Authentication authentication = authenticationManagerBuilder.getObject().authenticate(authenticationToken);

        // create a token
        SecurityContextHolder.getContext().setAuthentication(authentication);
        ResLoginDTO res = new ResLoginDTO();

        User currentUserDb = this.userService.handleGetUserByUsername(loginDTO.getUsername());
        if (currentUserDb != null
                && currentUserDb.getType().equalsIgnoreCase("CREDENTIAL")) {
            if (currentUserDb.isVerify()) {
                ResLoginDTO.UserLogin userLogin = new ResLoginDTO.UserLogin(
                        currentUserDb.getId(),
                        currentUserDb.getEmail(),
                        currentUserDb.getName(),
                        currentUserDb.getAvatar(),
                        currentUserDb.getRole(),
                        currentUserDb.isVerify());
                res.setUser(userLogin);
            } else {
                throw new AccessException("tài khoản hoặc mật khẩu không đúng");
            }
        } else {
            throw new IdInvalidException("tài khoản hoặc mật khẩu không đúng");
        }
        String accessToken = this.securityUntil.createAccessToken(authentication.getName(), res);

        res.setAccessToken(accessToken);

        String refresh_token = this.securityUntil.createRefreshToken(loginDTO.getUsername(), res);

        // update token
        this.userService.updateUserToken(refresh_token, loginDTO.getUsername());

        // set cookie

        ResponseCookie responseCookie = ResponseCookie
                .from("refresh_token", refresh_token)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(refreshTokenExpiration)
                .build();

        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, responseCookie.toString())
                .body(res);
    }

    @PostMapping("/auth/login-client")
    public ResponseEntity<ResLoginDTO> loginClient(@Valid @RequestBody ReqLoginDTO loginDTO)
            throws IdInvalidException, AccessException {

        // Nạp input gồm username/password vào Security
        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                loginDTO.getUsername(), loginDTO.getPassword());
        // xác thực người dùng => cần viết hàm loadUserByUsername
        Authentication authentication = authenticationManagerBuilder.getObject().authenticate(authenticationToken);

        // create a token
        SecurityContextHolder.getContext().setAuthentication(authentication);
        ResLoginDTO res = new ResLoginDTO();

        User currentUserDb = this.userService.handleGetUserByUsername(loginDTO.getUsername());
        if (currentUserDb != null
                && currentUserDb.getType().equalsIgnoreCase("CREDENTIAL")) {
            if (currentUserDb.isVerify()) {
                ResLoginDTO.UserLogin userLogin = new ResLoginDTO.UserLogin(
                        currentUserDb.getId(),
                        currentUserDb.getEmail(),
                        currentUserDb.getName(),
                        currentUserDb.getAvatar(),
                        null,
                        currentUserDb.isVerify());
                res.setUser(userLogin);
            } else {
                throw new AccessException("tài khoản hoặc mật khẩu không đúng");
            }
        } else {
            throw new IdInvalidException("tài khoản hoặc mật khẩu không đúng");
        }

        return ResponseEntity.status(HttpStatus.OK).body(res);
    }

    @GetMapping("/auth/account")
    @ApiMessage("fetch account")
    public ResponseEntity<ResLoginDTO.UserGetAccount> getAccount() {
        String email = SecurityUntil.getCurrentUserLogin().isPresent()
                ? securityUntil.getCurrentUserLogin().get()
                : "";
        User currentUserDb = this.userService.handleGetUserByUsername(email);
        ResLoginDTO.UserLogin userLogin = new ResLoginDTO.UserLogin();
        ResLoginDTO.UserGetAccount getAccount = new ResLoginDTO.UserGetAccount();
        ResLoginDTO.Company company = new ResLoginDTO.Company();
        if (currentUserDb.getCompany() != null) {
            company.setId(currentUserDb.getCompany().getId());
            company.setName(currentUserDb.getCompany().getName());
        }

        if (currentUserDb != null) {
            userLogin.setId(currentUserDb.getId());
            userLogin.setEmail(currentUserDb.getEmail());
            userLogin.setName(currentUserDb.getName());
            userLogin.setRole(currentUserDb.getRole());
            userLogin.setAvatar(currentUserDb.getAvatar());
            if (currentUserDb.getCompany() != null) {
                getAccount.setCompany(company);
            } else {
                getAccount.setCompany(null);
            }
            getAccount.setUser(userLogin);
        }
        return ResponseEntity.ok().body(getAccount);
    }

    @GetMapping("/auth/refresh")
    @ApiMessage("Get user by refresh token")
    public ResponseEntity<ResLoginDTO> getRefreshToken(
            @CookieValue(name = "refresh_token", defaultValue = "abc") String refresh_token) throws IdInvalidException {
        if (refresh_token.equals("abc")) {
            throw new IdInvalidException("Bạn không có refresh token ở cookie");
        }
        // check valid
        Jwt decodedToken = this.securityUntil.checkValidRefreshToken(refresh_token);
        String email = decodedToken.getSubject();

        User currentUser = this.userService.getUserByRefreshTokenAndEmail(refresh_token, email);
        if (currentUser == null) {
            throw new IdInvalidException("Refresh Token không hợp lệ");
        }

        ResLoginDTO res = new ResLoginDTO();

        User currentUserDb = this.userService.handleGetUserByUsername(email);
        if (currentUserDb != null) {
            ResLoginDTO.UserLogin userLogin = new ResLoginDTO.UserLogin(
                    currentUserDb.getId(),
                    currentUserDb.getEmail(),
                    currentUserDb.getName(),
                    currentUserDb.getAvatar(),
                    currentUserDb.getRole(),
                    currentUserDb.isVerify());
            res.setUser(userLogin);
        }
        String accessToken = this.securityUntil.createAccessToken(email, res);

        res.setAccessToken(accessToken);

        String new_refresh_token = this.securityUntil.createRefreshToken(email, res);

        // update token
        this.userService.updateUserToken(new_refresh_token, email);

        // set cookie

        ResponseCookie responseCookie = ResponseCookie
                .from("refresh_token", new_refresh_token)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(refreshTokenExpiration)
                .build();

        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, responseCookie.toString())
                .body(res);
    }

    @PostMapping("/auth/logout")
    @ApiMessage("logout user is success")
    public ResponseEntity<Void> handleLogout() throws IdInvalidException {
        String email = SecurityUntil.getCurrentUserLogin().isPresent()
                ? securityUntil.getCurrentUserLogin().get()
                : "";
        if (email == "") {
            throw new IdInvalidException("Token không hợp lệ");
        } else {
            this.userService.updateUserToken(null, email);

            ResponseCookie responseCookie = ResponseCookie
                    .from("refresh_token", null)
                    .httpOnly(true)
                    .secure(true)
                    .path("/")
                    .maxAge(0)
                    .build();

            return ResponseEntity.status(HttpStatus.OK)
                    .header(HttpHeaders.SET_COOKIE, responseCookie.toString())
                    .body(null);
        }
    }

    @PostMapping("/auth/register")
    @ApiMessage("Register a new user")
    public ResponseEntity<CreateUserDTO> register(@Valid @RequestBody ReqRegisterDTO dtoUser)
            throws IdInvalidException {
        boolean isEmailExist = this.userService.isEmailExist(dtoUser.getEmail());
        if (isEmailExist) {
            throw new IdInvalidException(
                    "Email " + dtoUser.getEmail() + " đã tồn tại");
        }
        User user = new User();
        user.setName(dtoUser.getName());
        user.setEmail(dtoUser.getEmail());
        user.setPassword(dtoUser.getPassword());
        user.setType(dtoUser.getType());
        User user2 = this.userService.handleCreateUser(user);

        return ResponseEntity.ok().body(this.userService.convertResCreateUserDTO(user2));
    }

    @PostMapping("/auth/social-media")
    @ApiMessage("Login with social media")
    public ResponseEntity<ResLoginDTO> LoginBySocial(@RequestBody ReqLoginSocialDTO dto)
            throws URISyntaxException, IOException, IdInvalidException {
        User userDB = this.userService.handleGetUserByUsername(dto.getUsername());
        User user;

        if (userDB == null) {
            String pathAvatar = this.fileService.downloadImg(dto.getAvatar(), "avatar");
            User userLogin = new User();
            userLogin.setEmail(dto.getUsername());
            userLogin.setName(dto.getName());
            userLogin.setAvatar(pathAvatar);
            userLogin.setType(dto.getType());
            userLogin.setVerify(true);
            userLogin.setActive(true);
            user = this.userService.handleCreateUser(userLogin);
        } else {
            if (userDB.getRole() != null) {
                throw new IdInvalidException("Bạn không thể đăng nhập google bằng tài khoản công ty");
            }
            if (userDB.getType().equals("CREDENTIAL")) {
                String pathAvatar = this.fileService.downloadImg(dto.getAvatar(), "avatar");
                User userSocial = new User();
                userSocial.setName(dto.getName());
                userSocial.setAvatar(pathAvatar);
                userSocial.setType(dto.getType());
                user = this.userService.handleUpdateToSocial(userDB, userSocial);
            } else {
                user = this.userService.handleGetUserByUsername(dto.getUsername());
            }
        }

        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                user.getEmail(), passSocial);
        // xác thực người dùng => cần viết hàm loadUserByUsername
        Authentication authentication = authenticationManagerBuilder.getObject().authenticate(authenticationToken);

        // create a token
        SecurityContextHolder.getContext().setAuthentication(authentication);

        ResLoginDTO res = new ResLoginDTO();
        if (user != null) {
            ResLoginDTO.UserLogin userLogin = new ResLoginDTO.UserLogin(
                    user.getId(),
                    user.getEmail(),
                    user.getName(),
                    user.getAvatar(),
                    user.getRole(),
                    user.isVerify());
            res.setUser(userLogin);
        }
        String accessToken = this.securityUntil.createAccessToken(authentication.getName(), res);

        res.setAccessToken(accessToken);

        String refresh_token = this.securityUntil.createRefreshToken(user.getEmail(), res);

        // update token
        this.userService.updateUserToken(refresh_token, user.getEmail());

        // set cookie

        ResponseCookie responseCookie = ResponseCookie
                .from("refresh_token", refresh_token)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .maxAge(refreshTokenExpiration)
                .build();

        return ResponseEntity.status(HttpStatus.OK)
                .header(HttpHeaders.SET_COOKIE, responseCookie.toString())
                .body(res);
    }

    @PostMapping("/auth/verify")
    @ApiMessage("xác thực người dùng thành công")
    public ResponseEntity<Void> handleVerify(@Valid @RequestBody ReqVerifyDTO verifyDTO) throws IdInvalidException {
        boolean isEmailExist = this.userService.isEmailExist(verifyDTO.getEmail());
        if (!isEmailExist) {
            throw new IdInvalidException("user không tồn tại");
        }

        User user = this.userService.handleGetUserByUsername(verifyDTO.getEmail());
        if (user.isVerify()) {
            throw new IdInvalidException("user đã được xác thực");
        }

        Instant nowDate = Instant.now();
        long timeExpire = user.getExpire().getEpochSecond() - nowDate.getEpochSecond();

        if (!user.getCodeId().equals(verifyDTO.getCodeId()) || timeExpire <= 0) {
            throw new IdInvalidException("mã xác thực không hợp lệ");
        }

        user.setVerify(true);
        user.setCodeId(null);
        user.setExpire(null);

        this.userService.handleUpdateUser(user);

        return ResponseEntity.status(HttpStatus.OK)
                .body(null);
    }

    @GetMapping("/auth/recode-verify")
    @ApiMessage("recode verify")
    public ResponseEntity<Void> handleRecodeVerify(@RequestParam(name = "email") String email)
            throws IdInvalidException {
        boolean isEmailExist = this.userService.isEmailExist(email);
        if (!isEmailExist) {
            throw new IdInvalidException("user không tồn tại");
        }

        User user = this.userService.handleGetUserByUsername(email);
        if (user.isVerify()) {
            throw new IdInvalidException("user đã được xác thực");
        }

        Instant nowDate = Instant.now();
        user.setExpire(nowDate.plus(Duration.ofMinutes(5)));

        UUID uuid = UUID.randomUUID();
        user.setCodeId(uuid.toString());

        this.userService.handleUpdateUser(user);

        ReqMailVerifyDTO mailVerifyDTO = new ReqMailVerifyDTO(user.getName(), user.getCodeId());

        this.emailsService.sendEmailFromTemplateSync(email,
                "Xác thực tài khoản",
                "register",
                user.getName(),
                mailVerifyDTO);

        return ResponseEntity.status(HttpStatus.OK)
                .body(null);
    }

}
