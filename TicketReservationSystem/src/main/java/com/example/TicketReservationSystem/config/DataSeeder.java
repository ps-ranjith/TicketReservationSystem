package com.example.TicketReservationSystem.config;

import com.example.TicketReservationSystem.entity.AppUser;
import com.example.TicketReservationSystem.repository.AppUserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    @Bean
    CommandLineRunner seedDefaultUsers(AppUserRepository repo, PasswordEncoder encoder) {
        return args -> {

            // Always upsert default accounts so BCrypt passwords are correct
            // even if the H2 file-db already had a plain-text record from before auth was added.

            // ── ADMIN ─────────────────────────────────────────────────────────
            AppUser admin = repo.findByUsername("admin")
                    .orElse(new AppUser("admin", "", "ROLE_ADMIN"));
            admin.setPassword(encoder.encode("admin123"));
            admin.setRole("ROLE_ADMIN");
            repo.save(admin);
            log.info("✅  ADMIN ready  →  username: admin  /  password: admin123");

            // ── USER ──────────────────────────────────────────────────────────
            AppUser user = repo.findByUsername("user")
                    .orElse(new AppUser("user", "", "ROLE_USER"));
            user.setPassword(encoder.encode("user123"));
            user.setRole("ROLE_USER");
            repo.save(user);
            log.info("✅  USER  ready  →  username: user   /  password: user123");
        };
    }
}
