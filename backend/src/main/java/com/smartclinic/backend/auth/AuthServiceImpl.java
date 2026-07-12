package com.smartclinic.backend.auth;

import com.smartclinic.backend.auth.dto.AuthResponse;
import com.smartclinic.backend.auth.dto.LoginRequest;
import com.smartclinic.backend.auth.dto.RegisterRequest;
import com.smartclinic.backend.common.exception.BadRequestException;
import com.smartclinic.backend.common.exception.UnauthorizedException;
import com.smartclinic.backend.role.Role;
import com.smartclinic.backend.role.RoleRepository;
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
  private final RoleRepository roleRepository;

  public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService, RoleRepository roleRepository) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
    this.roleRepository = roleRepository;
  }

  @Override
  public AuthResponse login(LoginRequest request) {
    String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

    User user = userRepository.findWithRolesByEmailIgnoreCase(normalizedEmail)
      .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
      throw new UnauthorizedException("Invalid email or password");
    }

    return buildAuthResponse(user);
  }

  @Override
  @Transactional
  public AuthResponse register(RegisterRequest request) {
    String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

    if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
      throw new BadRequestException("Email đã được sử dụng. Vui lòng dùng email khác.");
    }

    Role patientRole = roleRepository.findByNameIgnoreCase("ROLE_PATIENT")
      .orElseThrow(() -> new IllegalStateException("ROLE_PATIENT not found in database"));

    User user = new User();
    user.setFullName(request.getFullName().trim());
    user.setEmail(normalizedEmail);
    user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
    if (request.getPhone() != null && !request.getPhone().isBlank()) {
      user.setPhone(request.getPhone().trim());
    }
    user.getRoles().add(patientRole);

    userRepository.save(user);

    // Re-fetch with roles to ensure eager load for response
    User savedUser = userRepository.findWithRolesByEmailIgnoreCase(normalizedEmail)
      .orElseThrow();

    return buildAuthResponse(savedUser);
  }

  @Override
  @Transactional
  public void changePasswordFirstLogin(Long userId, String newPassword) {
    User user = userRepository.findById(userId)
      .orElseThrow(() -> new BadRequestException("User not found"));

    if (!Boolean.TRUE.equals(user.getIsFirstLogin())) {
      throw new BadRequestException("Tài khoản này không yêu cầu đổi mật khẩu lần đầu");
    }

    user.setPasswordHash(passwordEncoder.encode(newPassword));
    user.setIsFirstLogin(false);
    userRepository.save(user);
  }

  @Override
  public void logout() {
    org.springframework.security.core.context.SecurityContextHolder.clearContext();
  }

  private AuthResponse buildAuthResponse(User user) {
    List<String> roles = user.getRoles().stream()
      .map(Role::getName)
      .sorted()
      .collect(Collectors.toList());

    UserPrincipal principal = new UserPrincipal(
      user.getId(),
      user.getFullName(),
      user.getEmail(),
      user.getPasswordHash(),
      user.getIsFirstLogin(),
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
      roles,
      user.getIsFirstLogin()
    );
  }
}