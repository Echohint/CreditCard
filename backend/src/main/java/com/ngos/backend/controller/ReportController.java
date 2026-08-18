package com.ngos.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.ngos.backend.repository.ApplicationRepository;
import com.ngos.backend.repository.UserRepository;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173")
public class ReportController {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getReportSummary() {
        Map<String, Object> stats = new HashMap<>();
        
        long totalApps = applicationRepository.count();
        long approvedApps = applicationRepository.countByStatus(com.ngos.backend.entity.ApplicationStatus.APPROVED);
        long totalUsers = userRepository.count();

        stats.put("totalApplications", totalApps);
        stats.put("approvedApplications", approvedApps);
        stats.put("totalUsers", totalUsers);
        stats.put("approvalRate", totalApps == 0 ? 0 : ((double) approvedApps / totalApps) * 100);

        // Add some mock time-series data for charting
        int[] applicationsPerMonth = {45, 52, 38, 65, 80, 72, 90, 85, 110, 105, 95, 120};
        stats.put("monthlyTrend", applicationsPerMonth);

        return ResponseEntity.ok(stats);
    }
}
