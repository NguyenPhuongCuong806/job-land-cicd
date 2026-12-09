package vn.cuongnguyen.BE_Job.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.Random;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.RegisterCompany;
import vn.cuongnguyen.BE_Job.domain.response.ResultPaginationDTO;
import vn.cuongnguyen.BE_Job.repository.RegisterCompanyRepository;

@Service
@AllArgsConstructor
public class RegisterCompanyService {
    private final RegisterCompanyRepository registerCompanyRepository;

    private static String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    public boolean isExistEmail(String email) {
        return this.registerCompanyRepository.existsByEmail(email);
    }

    public RegisterCompany handleFetchRegisterCompany(String email) {
        return this.registerCompanyRepository.findByEmail(email);
    }

    public RegisterCompany handleFetchById(long id) {
        Optional<RegisterCompany> optional = this.registerCompanyRepository.findById(id);
        if (optional.isPresent()) {
            return optional.get();
        }
        return null;
    }

    public Void handleDeleteRegisterCompany(RegisterCompany registerCompany) {
        this.registerCompanyRepository.delete(registerCompany);
        return null;
    }

    public RegisterCompany handleCreateRegisterCompany(RegisterCompany registerCompany) {
        registerCompany.setVerify(false);
        return this.registerCompanyRepository.save(registerCompany);
    }

    public RegisterCompany handleVerifyRegisterCompany(RegisterCompany registerCompany) {
        registerCompany.setVerify(true);
        return this.registerCompanyRepository.save(registerCompany);
    }

    public String generateRandomString(int length) {
        StringBuilder sb = new StringBuilder(length);
        Random random = new Random();

        for (int i = 0; i < length; i++) {
            int index = random.nextInt(CHARACTERS.length());
            sb.append(CHARACTERS.charAt(index));
        }

        return sb.toString();
    }

    public ResultPaginationDTO handleFetchAllRegisterCompany(Specification<RegisterCompany> spec, Pageable pageable) {
        Page<RegisterCompany> page = this.registerCompanyRepository.findAll(spec, pageable);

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
}
