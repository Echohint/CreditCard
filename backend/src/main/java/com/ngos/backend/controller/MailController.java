package com.ngos.backend.controller;

import com.ngos.backend.entity.MailLog;
import com.ngos.backend.repository.MailLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mail")
@CrossOrigin(origins = "http://localhost:5173")
public class MailController {

    @Autowired
    private MailLogRepository mailLogRepository;

    @GetMapping("/logs")
    public ResponseEntity<List<MailLog>> getMailLogs() {
        return ResponseEntity.ok(mailLogRepository.findAllByOrderBySentAtDesc());
    }

    // A test endpoint to simulate receiving an email dispatch event
    @PostMapping("/simulate")
    public ResponseEntity<MailLog> simulateMail(@RequestParam String recipient, @RequestParam String subject) {
        MailLog log = new MailLog();
        log.setRecipient(recipient);
        log.setSubject(subject);
        log.setStatus("SENT");
        
        return ResponseEntity.ok(mailLogRepository.save(log));
    }
}
