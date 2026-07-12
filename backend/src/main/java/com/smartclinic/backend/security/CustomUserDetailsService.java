package com.smartclinic.backend.security;

import com.smartclinic.backend.role.Role;
import com.smartclinic.backend.user.User;
import com.smartclinic.backend.user.UserRepository;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CustomUserDetailsService implements UserDetailsService {

  private final UserRepository userRepository;

  public CustomUserDetailsService(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  @Override
  @Transactional(readOnly = true)
  public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
    User user = userRepository.findWithRolesByEmailIgnoreCase(username)
      .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

    List<SimpleGrantedAuthority> authorities = user.getRoles().stream()
      .map(Role::getName)
      .map(roleName -> roleName.toUpperCase(Locale.ROOT))
      .map(SimpleGrantedAuthority::new)
      .collect(Collectors.toList());

    return new UserPrincipal(user.getId(), user.getFullName(), user.getEmail(), user.getPasswordHash(), user.getIsFirstLogin(), authorities);
  }
}