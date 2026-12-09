package vn.cuongnguyen.BE_Job.config;

import org.springframework.security.core.userdetails.AuthenticationUserDetailsService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.preauth.PreAuthenticatedAuthenticationToken;
import org.springframework.stereotype.Component;

import vn.cuongnguyen.BE_Job.service.UserService;

@Component("preAuthProvider")
public class PreAuthProviderCustom implements AuthenticationUserDetailsService<PreAuthenticatedAuthenticationToken> {

    private final UserService userService;

    public PreAuthProviderCustom(UserService userService) {
        this.userService = userService;
    }

    @Override
    public UserDetails loadUserDetails(PreAuthenticatedAuthenticationToken token) throws UsernameNotFoundException {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'loadUserDetails'");
    }
}
