package com.iiitb.erp.security;

import com.iiitb.erp.dto.MeDto;
import com.iiitb.erp.entity.Student;
import com.iiitb.erp.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CurrentUserService {
    private final StudentRepository studentRepository;

    @Transactional(readOnly = true)
    public MeDto me() {
        Authentication auth = authentication();
        String email = email(auth);
        String name = displayName(auth, email);

        if (isAdmin(auth)) {
            return new MeDto(email, name, Roles.ADMIN, null, null);
        }
        Student student = findStudent(email);
        Integer domainId = student.getDomain() == null ? null : student.getDomain().getId();
        String domainName = student.getDomain() == null ? null : student.getDomain().getDisplayName();
        return new MeDto(email, name, Roles.USER, domainId, domainName);
    }

    public boolean isAdmin() {
        return isAdmin(authentication());
    }

    @Transactional(readOnly = true)
    public Integer currentStudentDomainId() {
        Student student = findStudent(email(authentication()));
        if (student.getDomain() == null) {
            throw new AccessDeniedException("You are not assigned to any domain yet");
        }
        return student.getDomain().getId();
    }

    @Transactional(readOnly = true)
    public void assertCanViewDomain(Integer domainId) {
        if (isAdmin()) {
            return;
        }
        if (!domainId.equals(currentStudentDomainId())) {
            throw new AccessDeniedException("You can only view the timetable of your own domain");
        }
    }

    private Student findStudent(String email) {
        return studentRepository.findByEmailWithDomain(email)
                .orElseThrow(() -> new AccessDeniedException("No student record found for " + email));
    }

    private static Authentication authentication() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth instanceof AnonymousAuthenticationToken) {
            throw new AuthenticationCredentialsNotFoundException("Not logged in");
        }
        return auth;
    }

    private static boolean isAdmin(Authentication auth) {
        return auth.getAuthorities().stream().anyMatch(a -> Roles.ROLE_ADMIN.equals(a.getAuthority()));
    }

    private static String email(Authentication auth) {
        if (auth.getPrincipal() instanceof OidcUser oidc && oidc.getEmail() != null) {
            return oidc.getEmail();
        }
        return auth.getName();
    }

    private static String displayName(Authentication auth, String fallback) {
        if (auth.getPrincipal() instanceof OidcUser oidc && oidc.getFullName() != null) {
            return oidc.getFullName();
        }
        return fallback;
    }
}
