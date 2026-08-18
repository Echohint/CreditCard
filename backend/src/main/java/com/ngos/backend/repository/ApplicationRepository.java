package com.ngos.backend.repository;

import com.ngos.backend.entity.CreditCardApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<CreditCardApplication, Long> {
    List<CreditCardApplication> findByCreatedByIdOrderByCreatedAtDesc(Long createdById);
    List<CreditCardApplication> findAllByOrderByCreatedAtDesc();
    long countByCreatedById(Long createdById);
    long countByCreatedByIdAndStatus(Long createdById, com.ngos.backend.entity.ApplicationStatus status);
    long countByStatus(com.ngos.backend.entity.ApplicationStatus status);
}
