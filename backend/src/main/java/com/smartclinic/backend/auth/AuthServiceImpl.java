package com.smartclinic.backend.auth;

import com.smartclinic.backend.auth.dto.AuthResponse;
import com.smartclinic.backend.auth.dto.LoginRequest;
import com.smartclinic.backend.common.exception.UnauthorizedException;
import com.smartclinic.backend.role.Role;
import com.smartclinic.backend.security.JwtService;
import com.smartclinic.backend.security.UserPrincipal;
import com.smartclinic.backend.user.User;
import com.smartclinic.backend.user.UserRepository;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class AuthServiceImpl implements AuthService {

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;

  public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
  }

  @Override
  public AuthResponse login(LoginRequest request) {
    String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

    User user = userRepository.findWithRolesByEmailIgnoreCase(normalizedEmail)
      .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
      throw new UnauthorizedException("Invalid email or password");
    }

    List<String> roles = user.getRoles().stream()
      .map(Role::getName)
      .sorted()
      .collect(Collectors.toList());

    UserPrincipal principal = new UserPrincipal(
      user.getId(),
      user.getFullName(),
      user.getEmail(),
      user.getPasswordHash(),
      user.getRoles().stream().map(role -> new org.springframework.security.core.authority.SimpleGrantedAuthority(role.getName())).collect(Collectors.toList())
    );

    String token = jwtService.generateToken(principal);
    Instant expiresAt = Instant.now().plusMillis(24L * 60L * 60L * 1000L);

    return new AuthResponse(
      token,
      "Bearer",
      expiresAt,
      user.getId(),
      user.getFullName(),
      user.getEmail(),
      roles
    );
  }
}