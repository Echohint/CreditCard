package com.ngos.backend.controller;

import com.ngos.backend.entity.Document;
import com.ngos.backend.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "http://localhost:5173")
public class DocumentController {

    @Autowired
    private DocumentRepository documentRepository;

    @GetMapping("/application/{appId}")
    public ResponseEntity<List<Document>> getDocumentsByApplicationId(@PathVariable Long appId) {
        List<Document> documents = documentRepository.findByApplicationId(appId);
        return ResponseEntity.ok(documents);
    }

    @PostMapping
    public ResponseEntity<Document> addDocument(@RequestBody Document document) {
        Document savedDoc = documentRepository.save(document);
        return ResponseEntity.ok(savedDoc);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDocument(@PathVariable Long id) {
        if (!documentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        documentRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
