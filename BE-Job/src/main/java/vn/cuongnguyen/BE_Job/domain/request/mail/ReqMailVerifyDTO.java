package vn.cuongnguyen.BE_Job.domain.request.mail;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ReqMailVerifyDTO {
    private String name;
    private String codeId;
}
