package com.ngos.backend.controller;

import com.ngos.backend.entity.CreditReport;
import com.ngos.backend.repository.CreditReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.Random;

@RestController
@RequestMapping("/api/bureau")
@CrossOrigin(origins = "http://localhost:5173")
public class BureauController {

    @Autowired
    private CreditReportRepository creditReportRepository;

    @GetMapping("/report/{applicationId}")
    public ResponseEntity<CreditReport> getReport(@PathVariable Long applicationId) {
        Optional<CreditReport> report = creditReportRepository.findByApplicationId(applicationId);
        return report.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/generate/{applicationId}")
    public ResponseEntity<CreditReport> generateMockReport(@PathVariable Long applicationId) {
        // Mock credit score generation logic (300 to 850)
        Random random = new Random();
        int score = 300 + random.nextInt(551);
        
        String riskLevel = "HIGH";
        if (score > 700) {
            riskLevel = "LOW";
        } else if (score > 600) {
            riskLevel = "MEDIUM";
        }

        CreditReport report = creditReportRepository.findByApplicationId(applicationId).orElse(new CreditReport());
        report.setApplicationId(applicationId);
        report.setScore(score);
        report.setRiskLevel(riskLevel);
        report.setReportData("Mock Experian/Equifax report data indicating a risk level of " + riskLevel);

        CreditReport savedReport = creditReportRepository.save(report);
        return ResponseEntity.ok(savedReport);
    }
}
