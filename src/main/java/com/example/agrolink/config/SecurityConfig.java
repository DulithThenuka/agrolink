package com.example.agrolink.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;

import jakarta.servlet.http.HttpServletResponse;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    /**
     * Endpoints publicly accessible for any HTTP method (auth login/register, webhooks, static assets, health).
     */
    private static final String[] PUBLIC_ALL_METHODS = {
            "/",
            "/css/**",
            "/CSS/**",
            "/js/**",
            "/JS/**",
            "/images/**",
            "/uploads/**",
            "/error",
            "/api/v1/health",
            "/api/v1/auth/login",
            "/api/v1/auth/register",
            "/api/v1/auth/logout",
            "/api/auth/login",
            "/api/auth/register",
            "/auth/login",
            "/auth/register",
            "/api/stripe/webhook",
            "/v3/api-docs/**",
            "/swagger-ui/**",
            "/swagger-ui.html"
    };

    /**
     * Catalog and public directory endpoints — publicly readable via GET only.
     * All write operations (POST, PUT, PATCH, DELETE) require authentication.
     */
    private static final String[] PUBLIC_GET_ENDPOINTS = {
            "/crops",
            "/crops/**",
            "/api/v1/crops",
            "/api/v1/crops/**",
            "/api/v1/farmers/**",
            "/api/v1/buyers/**",
            "/api/v1/trace/**",
            "/api/v1/weather/**",
            "/api/v1/experts",
            "/api/v1/experts/**",
            "/api/v1/suppliers/items",
            "/api/v1/suppliers/items/**",
            "/api/v1/rentals",
            "/api/v1/rentals/**",
            "/api/v1/community/posts",
            "/api/v1/community/posts/**",
            "/api/v1/reviews/**"
    };

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
                // Stateless JWT API
                .csrf(csrf -> csrf.disable())
                .cors(org.springframework.security.config.Customizer.withDefaults())
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(auth -> auth
                        .dispatcherTypeMatchers(
                                jakarta.servlet.DispatcherType.FORWARD,
                                jakarta.servlet.DispatcherType.ERROR
                        ).permitAll()

                        .requestMatchers(
                                AntPathRequestMatcher.antMatcher(HttpMethod.OPTIONS, "/**")
                        ).permitAll()

                        .requestMatchers(
                                java.util.Arrays.stream(PUBLIC_ALL_METHODS)
                                        .map(AntPathRequestMatcher::antMatcher)
                                        .toArray(AntPathRequestMatcher[]::new)
                        ).permitAll()

                        .requestMatchers(
                                java.util.Arrays.stream(PUBLIC_GET_ENDPOINTS)
                                        .map(pattern -> AntPathRequestMatcher.antMatcher(HttpMethod.GET, pattern))
                                        .toArray(AntPathRequestMatcher[]::new)
                        ).permitAll()

                        .requestMatchers(
                                AntPathRequestMatcher.antMatcher("/api/v1/admin/**"),
                                AntPathRequestMatcher.antMatcher("/api/admin/**"),
                                AntPathRequestMatcher.antMatcher("/admin/**")
                        ).hasRole("ADMIN")

                        .requestMatchers(
                                AntPathRequestMatcher.antMatcher("/api/v1/farmer/**"),
                                AntPathRequestMatcher.antMatcher("/api/farmer/**"),
                                AntPathRequestMatcher.antMatcher("/farmer/**")
                        ).hasAnyRole("FARMER", "ADMIN")

                        .requestMatchers(
                                AntPathRequestMatcher.antMatcher("/api/v1/buyer/**"),
                                AntPathRequestMatcher.antMatcher("/api/buyer/**"),
                                AntPathRequestMatcher.antMatcher("/buyer/**")
                        ).hasAnyRole("BUYER", "BUSINESS_BUYER", "ADMIN")

                        .requestMatchers(
                                AntPathRequestMatcher.antMatcher("/api/v1/logistics/**"),
                                AntPathRequestMatcher.antMatcher("/logistics/**")
                        ).hasAnyRole("LOGISTICS", "LOGISTICS_PROVIDER", "ADMIN", "FARMER", "BUYER", "BUSINESS_BUYER")

                        .anyRequest().authenticated()
                )
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint((req, res, e) -> {
                            res.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                            res.setContentType("application/json");
                            res.getWriter().write("{\"error\":\"Unauthorized\"}");
                        })
                        .accessDeniedHandler((req, res, e) -> {
                            res.setStatus(HttpServletResponse.SC_FORBIDDEN);
                            res.setContentType("application/json");
                            res.getWriter().write("{\"error\":\"Forbidden\"}");
                        })
                )
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
