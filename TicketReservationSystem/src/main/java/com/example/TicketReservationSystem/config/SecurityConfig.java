package com.example.TicketReservationSystem.config;

import com.example.TicketReservationSystem.service.UserDetailsServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private JwtAuthFilter jwtAuthFilter;

    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(cors -> {})          // uses the CrosConfig WebMvcConfigurer bean
            .authorizeHttpRequests(auth -> auth

                // ── Public endpoints ─────────────────────────────────────
                .requestMatchers("/auth/**").permitAll()
                .requestMatchers("/h2-console/**").permitAll()

                // ── Read tickets: ADMIN + USER ────────────────────────────
                .requestMatchers(HttpMethod.GET, "/tickets/**").hasAnyRole("ADMIN", "USER")
                .requestMatchers(HttpMethod.GET, "/tickets").hasAnyRole("ADMIN", "USER")

                // ── Write tickets: ADMIN only ─────────────────────────────
                .requestMatchers(HttpMethod.POST,   "/tickets/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.PUT,    "/tickets/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/tickets/**").hasRole("ADMIN")

                // ── Everything else requires authentication ────────────────
                .anyRequest().authenticated()
            )
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            // Allow H2 console frames
            .headers(headers -> headers.frameOptions(frame -> frame.sameOrigin()));

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        // Spring Boot 4 / Spring Security 6.x: UserDetailsService is passed via constructor
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
            throws Exception {
        return config.getAuthenticationManager();
    }
}
