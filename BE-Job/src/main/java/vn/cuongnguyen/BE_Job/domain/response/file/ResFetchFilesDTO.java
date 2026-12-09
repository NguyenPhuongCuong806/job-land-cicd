package vn.cuongnguyen.BE_Job.domain.response.file;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class ResFetchFilesDTO {
    private String nameFolder;
    private List<String> files;
}
