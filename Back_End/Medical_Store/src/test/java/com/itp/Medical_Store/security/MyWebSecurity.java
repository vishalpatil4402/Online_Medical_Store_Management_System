package com.itp.Medical_Store.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class MyWebSecurity {

    private final UserDetailsService userDetailsService;

    public MyWebSecurity(UserDetailsService userDetailsService) {
        this.userDetailsService = userDetailsService;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors().and()
            .authorizeHttpRequests()
                .requestMatchers(
                    "/api/auth/login", 
                    "/api/auth/signup", 
                    "/api/user/current-user"
                ).permitAll()

                .requestMatchers(
                    "/addUserForm", "/addMedicineForm", "/deleteMedicine/**", "/deleteUser/**",
                    "/updateMedicineForm/**", "/updateUserForm/**", "/showAllUser"
                ).hasAuthority("ROLE_ADMIN")

                .requestMatchers(
                    "/showAllOrder", "/showAllMed", "/payment/**", "/orderMedicine/**", 
                    "/api/order/**", "/cart/**"
                ).hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")

                .anyRequest().authenticated()
            .and()
                .formLogin().disable()
                .httpBasic().disable()
                .logout()
                    .logoutUrl("/api/auth/logout")
                    .logoutSuccessHandler((request, response, authentication) -> {
                        response.setStatus(200);
                    })
                    .permitAll();

        return http.build();
    }
}
