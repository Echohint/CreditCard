package com.ngos.backend.controller;

import com.ngos.backend.entity.CreditCard;
import com.ngos.backend.repository.CreditCardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@RestController
@RequestMapping("/api/cards")
@CrossOrigin(origins = "http://localhost:5173")
public class CreditCardController {

    @Autowired
    private CreditCardRepository creditCardRepository;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<CreditCard>> getCardsByUserId(@PathVariable Long userId) {
        List<CreditCard> cards = creditCardRepository.findByUserId(userId);
        return ResponseEntity.ok(cards);
    }

    @PostMapping("/issue/{userId}")
    public ResponseEntity<CreditCard> issueCard(@PathVariable Long userId, @RequestParam Double creditLimit) {
        CreditCard card = new CreditCard();
        card.setUserId(userId);
        
        // Generate random 16 digit card number
        StringBuilder sb = new StringBuilder();
        Random random = new Random();
        for (int i = 0; i < 16; i++) {
            sb.append(random.nextInt(10));
        }
        card.setCardNumber(sb.toString());
        
        // Generate expiry (3 years from now)
        card.setExpiryDate("12/29");
        
        // Generate CVV
        card.setCvv(String.format("%03d", random.nextInt(1000)));
        
        card.setStatus("INACTIVE");
        card.setCreditLimit(creditLimit);
        card.setAvailableCredit(creditLimit);
        
        CreditCard savedCard = creditCardRepository.save(card);
        return ResponseEntity.ok(savedCard);
    }
    
    @PutMapping("/{cardId}/status")
    public ResponseEntity<CreditCard> updateCardStatus(@PathVariable Long cardId, @RequestParam String status) {
        Optional<CreditCard> cardOpt = creditCardRepository.findById(cardId);
        if (cardOpt.isPresent()) {
            CreditCard card = cardOpt.get();
            card.setStatus(status);
            return ResponseEntity.ok(creditCardRepository.save(card));
        }
        return ResponseEntity.notFound().build();
    }
}
