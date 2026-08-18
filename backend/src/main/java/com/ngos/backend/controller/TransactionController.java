package com.ngos.backend.controller;

import com.ngos.backend.entity.CreditCard;
import com.ngos.backend.entity.Transaction;
import com.ngos.backend.repository.CreditCardRepository;
import com.ngos.backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:5173")
public class TransactionController {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private CreditCardRepository creditCardRepository;

    @GetMapping("/card/{cardId}")
    public ResponseEntity<List<Transaction>> getTransactionsByCardId(@PathVariable Long cardId) {
        List<Transaction> transactions = transactionRepository.findByCardIdOrderByDateDesc(cardId);
        return ResponseEntity.ok(transactions);
    }

    @PostMapping("/simulate")
    public ResponseEntity<?> simulateTransaction(@RequestBody Transaction transaction) {
        Optional<CreditCard> cardOpt = creditCardRepository.findById(transaction.getCardId());
        
        if (!cardOpt.isPresent()) {
            return ResponseEntity.badRequest().body("Card not found");
        }
        
        CreditCard card = cardOpt.get();
        if (!"ACTIVE".equals(card.getStatus())) {
            transaction.setStatus("FAILED");
            transaction.setDate(LocalDateTime.now());
            transactionRepository.save(transaction);
            return ResponseEntity.badRequest().body("Card is not active");
        }
        
        if (card.getAvailableCredit() < transaction.getAmount()) {
            transaction.setStatus("FAILED");
            transaction.setDate(LocalDateTime.now());
            transactionRepository.save(transaction);
            return ResponseEntity.badRequest().body("Insufficient available credit");
        }
        
        // Approve transaction
        card.setAvailableCredit(card.getAvailableCredit() - transaction.getAmount());
        creditCardRepository.save(card);
        
        transaction.setStatus("SUCCESS");
        transaction.setDate(LocalDateTime.now());
        Transaction savedTx = transactionRepository.save(transaction);
        
        return ResponseEntity.ok(savedTx);
    }
}
