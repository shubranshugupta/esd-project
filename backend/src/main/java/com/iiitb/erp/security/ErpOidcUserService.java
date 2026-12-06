package com.iiitb.erp.security;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ErpOidcUserService extends OidcUserService {
    public static final String UNREGISTERED = "unregistered";

    private final UserRoleResolver roleResolver;

    public ErpOidcUserService(UserRoleResolver roleResolver) {
        this.roleResolver = roleResolver;
    }

    @Override
    public OidcUser loadUser(OidcUserRequest userRequest) throws OAuth2AuthenticationException {
        OidcUser googleUser = super.loadUser(userRequest);
        String email = googleUser.getEmail();

        String role = roleResolver.resolveRole(email)
                .orElseThrow(() -> new OAuth2AuthenticationException(
                        new OAuth2Error(UNREGISTERED), "Email " + email + " is not registered in the ERP"));

        return new DefaultOidcUser(List.of(new SimpleGrantedAuthority(role)),
                googleUser.getIdToken(), googleUser.getUserInfo(), "email");
    }
}
