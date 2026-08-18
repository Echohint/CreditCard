package com.ngos.backend.config;

import com.ngos.backend.entity.Role;
import com.ngos.backend.entity.User;
import com.ngos.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            User manager = User.builder()
                    .username("manager")
                    .password(passwordEncoder.encode("manager"))
                    .name("Manager")
                    .role(Role.ROLE_MANAGER)
                    .build();

            User sales1 = User.builder()
                    .username("sales1")
                    .password(passwordEncoder.encode("sales1"))
                    .name("Sales User 1")
                    .role(Role.ROLE_SALES_USER)
                    .build();

            User sales2 = User.builder()
                    .username("sales2")
                    .password(passwordEncoder.encode("sales2"))
                    .name("Sales User 2")
                    .role(Role.ROLE_SALES_USER)
                    .build();

            userRepository.save(manager);
            userRepository.save(sales1);
            userRepository.save(sales2);
        }
    }
}
