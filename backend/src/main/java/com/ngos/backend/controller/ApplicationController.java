package com.ngos.backend.controller;

import com.ngos.backend.dto.ApplicationDTO;
import com.ngos.backend.dto.ApplicationResponseDTO;
import com.ngos.backend.dto.DashboardStatsDTO;
import com.ngos.backend.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping
    public ResponseEntity<?> createApplication(@Valid @RequestBody ApplicationDTO dto, Authentication authentication) {
        try {
            applicationService.createApplication(dto, authentication.getName());
            return ResponseEntity.ok().body("{\"message\": \"Application created successfully\"}");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }

    @GetMapping
    public ResponseEntity<List<ApplicationResponseDTO>> getApplications(Authentication authentication) {
        String role = authentication.getAuthorities().stream()
                .map(auth -> auth.getAuthority())
                .findFirst().orElse("");
        return ResponseEntity.ok(applicationService.getApplications(authentication.getName(), role));
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats(Authentication authentication) {
        String role = authentication.getAuthorities().stream()
                .map(auth -> auth.getAuthority())
                .findFirst().orElse("");
        return ResponseEntity.ok(applicationService.getDashboardStats(authentication.getName(), role));
    }
}
