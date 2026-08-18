package com.ngos.backend.service;

import com.ngos.backend.dto.ApplicationDTO;
import com.ngos.backend.dto.ApplicationResponseDTO;
import com.ngos.backend.dto.DashboardStatsDTO;
import com.ngos.backend.entity.CreditCardApplication;
import com.ngos.backend.entity.User;
import com.ngos.backend.exception.ResourceNotFoundException;
import com.ngos.backend.repository.ApplicationRepository;
import com.ngos.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    public CreditCardApplication createApplication(ApplicationDTO dto, String username) {
        User creator = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        CreditCardApplication application = CreditCardApplication.builder()
                .applicationId(generateAppId())
                .fullName(dto.getFullName())
                .dateOfBirth(dto.getDateOfBirth())
                .mobileNumber(dto.getMobileNumber())
                .emailAddress(dto.getEmailAddress())
                .panNumber(dto.getPanNumber())
                .aadhaarNumber(dto.getAadhaarNumber())
                .mothersFullName(dto.getMothersFullName())
                .maritalStatus(dto.getMaritalStatus())
                .nationality(dto.getNationality())
                .status(dto.isDraft() ? com.ngos.backend.entity.ApplicationStatus.DRAFT : com.ngos.backend.entity.ApplicationStatus.OPEN)
                .createdBy(creator)
                .build();

        return applicationRepository.save(application);
    }

    public List<ApplicationResponseDTO> getApplications(String username, String role) {
        List<CreditCardApplication> applications;
        if (role.equals("ROLE_MANAGER")) {
            applications = applicationRepository.findAllByOrderByCreatedAtDesc();
        } else {
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
            applications = applicationRepository.findByCreatedByIdOrderByCreatedAtDesc(user.getId());
        }

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MMM dd, yyyy");

        return applications.stream().map(app -> {
            long days = Duration.between(app.getCreatedAt(), LocalDateTime.now()).toDays();
            String age = days == 0 ? "Today" : days + " days";
            String handler = app.getHandledBy() != null ? app.getHandledBy().getUsername() : null;

            return ApplicationResponseDTO.builder()
                    .id(app.getApplicationId())
                    .name(app.getFullName())
                    .status(app.getStatus() != null ? app.getStatus().getDisplayName() : "")
                    .age(age)
                    .handler(handler)
                    .date(app.getCreatedAt().format(formatter))
                    .build();
        }).collect(Collectors.toList());
    }

    public DashboardStatsDTO getDashboardStats(String username, String role) {
        if (role.equals("ROLE_MANAGER")) {
            return DashboardStatsDTO.builder()
                    .total(applicationRepository.count())
                    .open(applicationRepository.countByStatus(com.ngos.backend.entity.ApplicationStatus.OPEN))
                    .inProgress(applicationRepository.countByStatus(com.ngos.backend.entity.ApplicationStatus.IN_PROGRESS))
                    .approved(applicationRepository.countByStatus(com.ngos.backend.entity.ApplicationStatus.APPROVED))
                    .rejected(applicationRepository.countByStatus(com.ngos.backend.entity.ApplicationStatus.REJECTED))
                    .build();
        } else {
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
            Long userId = user.getId();
            return DashboardStatsDTO.builder()
                    .total(applicationRepository.countByCreatedById(userId))
                    .open(applicationRepository.countByCreatedByIdAndStatus(userId, com.ngos.backend.entity.ApplicationStatus.OPEN))
                    .inProgress(applicationRepository.countByCreatedByIdAndStatus(userId, com.ngos.backend.entity.ApplicationStatus.IN_PROGRESS))
                    .approved(applicationRepository.countByCreatedByIdAndStatus(userId, com.ngos.backend.entity.ApplicationStatus.APPROVED))
                    .rejected(applicationRepository.countByCreatedByIdAndStatus(userId, com.ngos.backend.entity.ApplicationStatus.REJECTED))
                    .build();
        }
    }

    private String generateAppId() {
        return "#APP-" + java.util.UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
