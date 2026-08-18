package com.ngos.backend.repository;

import com.ngos.backend.entity.MailLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MailLogRepository extends JpaRepository<MailLog, Long> {
    List<MailLog> findAllByOrderBySentAtDesc();
}
