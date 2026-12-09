package vn.cuongnguyen.BE_Job.service;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.net.URL;
import java.net.URISyntaxException;
import java.net.URLEncoder;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.net.HttpURLConnection;
import java.io.FileOutputStream;
import java.nio.channels.Channels;
import java.nio.channels.FileChannel;
import java.nio.channels.ReadableByteChannel;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.InputStreamResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import lombok.AllArgsConstructor;
import vn.cuongnguyen.BE_Job.domain.Resume;
import vn.cuongnguyen.BE_Job.domain.ResumeJob;
import vn.cuongnguyen.BE_Job.domain.response.file.ResFetchFilesDTO;
import vn.cuongnguyen.BE_Job.repository.ResumeJobRepository;
import vn.cuongnguyen.BE_Job.repository.ResumeRepository;

@Service
public class FileService {

    @Value("${job.upload-file.base-uri}")
    private String baseURI;

    @Value("${folder.upload-file}")
    private String folderUpload;

    private final ResumeJobRepository resumeJobRepository;
    private final ResumeRepository resumeRepository;

    public FileService(
            ResumeJobRepository resumeJobRepository, ResumeRepository resumeRepository) {
        this.resumeJobRepository = resumeJobRepository;
        this.resumeRepository = resumeRepository;
    }

    public void createDirectory(String folder) throws URISyntaxException {
        URI uri = new URI(folder);
        Path path = Paths.get(uri);
        File tmpDir = new File(path.toString());
        if (!tmpDir.isDirectory()) {
            try {
                Files.createDirectory(tmpDir.toPath());
                System.out.println(">>> CREATE NEW DIRECTORY SUCCESSFUL, PATH = " + tmpDir.toPath());
            } catch (IOException e) {
                e.printStackTrace();
            }
        } else {
            System.out.println(">>> SKIP MAKING DIRECTORY, ALREADY EXISTS");
        }
    }

    public String store(MultipartFile file, String folder) throws URISyntaxException,
            IOException {
        // create unique filename
        String finalName = System.currentTimeMillis() + "-" + file.getOriginalFilename();
        finalName = URLEncoder.encode(finalName, "UTF-8");
        URI uri = new URI(baseURI + folder + "/" + finalName);
        Path path = Paths.get(uri);
        try (InputStream inputStream = file.getInputStream()) {
            Files.copy(inputStream, path,
                    StandardCopyOption.REPLACE_EXISTING);
        }
        return finalName;
    }

    public long getFileLength(String fileName, String folder) throws URISyntaxException {
        URI uri = new URI(baseURI + folder + "/" + fileName);
        Path path = Paths.get(uri);

        File tmpDir = new File(path.toString());

        // file không tồn tại, hoặc file là 1 director => return 0
        if (!tmpDir.exists() || tmpDir.isDirectory())
            return 0;
        return tmpDir.length();
    }

    public InputStreamResource getResource(String fileName, String folder)
            throws URISyntaxException, FileNotFoundException {
        URI uri = new URI(baseURI + folder + "/" + fileName);
        Path path = Paths.get(uri);

        File file = new File(path.toString());
        return new InputStreamResource(new FileInputStream(file));
    }

    public String downloadImg(String fileUrl, String folder) throws URISyntaxException, IOException {
        // Đảm bảo thư mục lưu tệp tồn tại
        File directory = new File(folderUpload + folder);
        if (!directory.exists()) {
            directory.mkdirs(); // Tạo thư mục nếu chưa tồn tại
        }

        // Đặt tên tệp tải xuống, bạn có thể lấy từ URL hoặc đặt tên tệp cố định
        String filePath = folderUpload + folder + "/" + this.extractFileName(fileUrl) + ".png";

        // Mở kết nối và kiểm tra mã phản hồi HTTP
        URL url = new URL(fileUrl);
        HttpURLConnection connection = (HttpURLConnection) url.openConnection();
        connection.setRequestMethod("GET");
        connection.connect();

        if (connection.getResponseCode() != HttpURLConnection.HTTP_OK) {
            throw new IOException("Failed to download file: HTTP error code " + connection.getResponseCode());
        }

        // Tải và lưu tệp
        try (InputStream inputStream = connection.getInputStream();
                ReadableByteChannel readableByteChannel = Channels.newChannel(inputStream);
                FileOutputStream fileOutputStream = new FileOutputStream(filePath);
                FileChannel fileChannel = fileOutputStream.getChannel()) {

            // Sao chép dữ liệu từ ReadableByteChannel sang FileChannel
            fileChannel.transferFrom(readableByteChannel, 0, Long.MAX_VALUE);
            return this.extractFileName(fileUrl) + ".png";
        } catch (IOException e) {
            e.printStackTrace();
            throw new IOException("Error while saving the file: " + e.getMessage());
        } finally {
            connection.disconnect();
        }
    }

    private String extractFileName(String url) {
        String[] parts = url.split("/");
        return parts[parts.length - 1];
    }

    public List<String> handleFetchFolder(String path) {
        File directoryPath = new File(path);
        if (directoryPath.exists() && directoryPath.isDirectory()) {
            String[] contents = directoryPath.list();

            List<String> list = new ArrayList<>();

            if (contents != null) {
                for (String item : contents) {
                    list.add(item);
                }
            }

            return list;
        }
        return null;
    }

    public ResFetchFilesDTO handleFetchFileInFolder(String path) {
        File directoryPath = new File(path);
        if (directoryPath.exists() && directoryPath.isDirectory()) {
            String[] contents = directoryPath.list();

            List<String> list = new ArrayList<>();
            if (contents != null) {
                for (String item : contents) {
                    list.add(item);
                }
            }
            ResFetchFilesDTO fetchFilesDTO = new ResFetchFilesDTO(path, list);

            return fetchFilesDTO;
        }
        return null;
    }

    public List<ResFetchFilesDTO> handleFetchFileDTO(String path) {
        List<String> folders = this.handleFetchFolder(path);
        List<ResFetchFilesDTO> filesDTOs = folders.stream()
                .map(x -> this.handleFetchFileInFolder(path + x)).collect(Collectors.toList());
        return filesDTOs;
    }

    public Void handleDeleteFile(String path) throws IOException {
        File file = new File(folderUpload + "/resume/" + path);
        file.delete();
        System.out.println("Product Image Deleted !!!");
        return null;
    }

    public Void handleCronResume() throws IOException {
        String path = folderUpload + "resume/";
        List<ResFetchFilesDTO> filesDTOs = this.handleFetchFileDTO(path);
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
            this.handleDeleteFile(string);
        }
        return null;
    }

}
