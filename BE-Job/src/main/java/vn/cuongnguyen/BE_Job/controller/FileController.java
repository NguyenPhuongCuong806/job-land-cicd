package vn.cuongnguyen.BE_Job.controller;

import java.io.IOException;
import java.net.URISyntaxException;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import vn.cuongnguyen.BE_Job.domain.Resume;
import vn.cuongnguyen.BE_Job.domain.ResumeJob;
import vn.cuongnguyen.BE_Job.domain.response.file.ResFetchFilesDTO;
import vn.cuongnguyen.BE_Job.domain.response.file.ResUploadFileDTO;
import vn.cuongnguyen.BE_Job.repository.ResumeJobRepository;
import vn.cuongnguyen.BE_Job.repository.ResumeRepository;
import vn.cuongnguyen.BE_Job.service.FileService;
import vn.cuongnguyen.BE_Job.service.ResumeJobService;
import vn.cuongnguyen.BE_Job.util.anotation.ApiMessage;
import vn.cuongnguyen.BE_Job.util.error.StorgeException;

@RestController
@RequestMapping("/api/v1")
public class FileController {

    @Value("${job.upload-file.base-uri}")
    private String baseURI;
    @Value("${folder.upload-file}")
    private String folderUpload;

    private final FileService fileService;
    private final ResumeJobRepository resumeJobRepository;
    private final ResumeRepository resumeRepository;

    public FileController(FileService fileService, ResumeJobService resumeJobService,
            ResumeJobRepository resumeJobRepository, ResumeRepository resumeRepository) {
        this.fileService = fileService;
        this.resumeJobRepository = resumeJobRepository;
        this.resumeRepository = resumeRepository;
    }

    @PostMapping("/files")
    @ApiMessage("Upload single file")
    public ResponseEntity<ResUploadFileDTO> upload(@RequestParam(name = "file", required = false) MultipartFile file,
            @RequestParam("folder") String folder) throws URISyntaxException, IOException, StorgeException {

        if (file == null || file.isEmpty()) {
            throw new StorgeException("File is empty. Please upload a file");
        }

        String fileName = file.getOriginalFilename();
        List<String> allowedExtensions = Arrays.asList("pdf", "jpg", "jpeg", "png", "doc", "docx");

        boolean isValid = allowedExtensions.stream().anyMatch(item -> fileName.toLowerCase().endsWith(item));

        if (!isValid) {
            throw new StorgeException("Invalid file exception any allows");

        }
        this.fileService.createDirectory(baseURI + folder);

        String uploadFile = this.fileService.store(file, folder);

        ResUploadFileDTO fileDTO = new ResUploadFileDTO(uploadFile, Instant.now());

        return ResponseEntity.ok().body(fileDTO);
    }

    @GetMapping("/files/folder")
    @ApiMessage("fetch all folder by directory")
    public ResponseEntity<List<String>> handleFetchFolder() throws IOException {
        String path = folderUpload + "resume/";
        List<ResFetchFilesDTO> filesDTOs = this.fileService.handleFetchFileDTO(path);
        List<ResumeJob> resumeJobDTOs = this.resumeJobRepository.findAll();
        List<Resume> resumes = this.resumeRepository.findAll();

        List<String> urlsResumeJob = resumeJobDTOs.stream()
                .map(x -> {
                    return x.getUrl().split("/")[x.getUrl().split("/").length - 1];
                }).collect(Collectors.toList());

        List<String> urlsResumes = resumes.stream()
                .map(x -> {
                    return x.getUrl().split("/")[x.getUrl().split("/").length - 1];
                }).collect(Collectors.toList());

        List<String> fileAll = filesDTOs.stream()
                .flatMap(item -> item.getFiles().stream()).collect(Collectors.toList());
        List<String> filesDelete = fileAll.stream()
                .filter(item -> !urlsResumeJob.contains(item))
                .filter(item -> !urlsResumes.contains(item))
                .collect(Collectors.toList());
        List<String> strings = filesDTOs.stream()
                .flatMap(item -> item.getFiles().stream()
                        .filter(file -> filesDelete.contains(file))
                        .map(file -> {
                            String nameFolder = item.getNameFolder().split("/")[item.getNameFolder().split("/").length
                                    - 1];
                            return nameFolder + "/" + file; // Ghép tên folder với file
                        }))
                .collect(Collectors.toList());
        for (String string : strings) {
            this.fileService.handleDeleteFile(string);
        }
        return ResponseEntity.ok().body(strings);
    }
}
