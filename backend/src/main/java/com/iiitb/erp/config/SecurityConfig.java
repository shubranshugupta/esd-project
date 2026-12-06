package com.iiitb.erp.config;

import com.iiitb.erp.security.ErpOidcUserService;
import com.iiitb.erp.security.JsonSecurityHandlers;
import com.iiitb.erp.security.Roles;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.logout.HttpStatusReturningLogoutSuccessHandler;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {
    @Value("${app.frontend-url}")
    private String frontendUrl;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, ErpOidcUserService oidcUserService)
            throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/oauth2/**", "/login/**", "/error").permitAll()
                        .requestMatchers("/api/courses/*/students").hasRole(Roles.ADMIN)
                        .requestMatchers("/api/**").hasAnyRole(Roles.ADMIN, Roles.USER)
                        .anyRequest().authenticated())

                .oauth2Login(oauth -> oauth
                        .userInfoEndpoint(u -> u.oidcUserService(oidcUserService))
                        .defaultSuccessUrl(frontendUrl + "/timetable", true)
                        .failureHandler((req, res, ex) -> {
                            String code = (ex instanceof OAuth2AuthenticationException o)
                                    ? o.getError().getErrorCode() : "login_failed";
                            res.sendRedirect(frontendUrl + "/login?error=" + code);
                        }))

                .logout(logout -> logout
                        .logoutUrl("/api/logout")
                        .logoutSuccessHandler(new HttpStatusReturningLogoutSuccessHandler(HttpStatus.OK)))

                .exceptionHandling(ex -> ex
                        .defaultAuthenticationEntryPointFor(
                                JsonSecurityHandlers.unauthorized(),
                                PathPatternRequestMatcher.withDefaults().matcher("/api/**"))
                        .accessDeniedHandler(JsonSecurityHandlers.forbidden()));

        return http.build();
    }
}
