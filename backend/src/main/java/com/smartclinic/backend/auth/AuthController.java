package com.smartclinic.backend.auth;

import com.smartclinic.backend.auth.dto.AuthResponse;
import com.smartclinic.backend.auth.dto.AuthUserResponse;
import com.smartclinic.backend.auth.dto.LoginRequest;
import com.smartclinic.backend.auth.dto.RegisterRequest;
import com.smartclinic.backend.common.response.ApiResponse;
import com.smartclinic.backend.security.UserPrincipal;
import jakarta.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final AuthService authService;

  public AuthController(AuthService authService) {
    this.authService = authService;
  }

  @PostMapping("/login")
  public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
    return ResponseEntity.status(HttpStatus.OK)
      .body(ApiResponse.success("Login successful", authService.login(request)));
  }

  @PostMapping("/register")
  public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody com.smartclinic.backend.auth.dto.RegisterRequest request) {
    return ResponseEntity.status(HttpStatus.CREATED)
      .body(ApiResponse.success("Đăng ký thành công", authService.register(request)));
  }

  @PostMapping("/logout")
  public ResponseEntity<ApiResponse<Void>> logout() {
    authService.logout();
    return ResponseEntity.ok(ApiResponse.success("Logout successful", null));
  }

  @GetMapping("/me")
  public ResponseEntity<ApiResponse<AuthUserResponse>> me(@AuthenticationPrincipal UserPrincipal principal) {
    List<String> roles = principal.getAuthorities().stream()
      .map(authority -> authority.getAuthority())
      .collect(Collectors.toList());

    AuthUserResponse response = new AuthUserResponse(
      principal.getId(),
      principal.getFullName(),
      principal.getUsername(),
      roles,
      principal.getIsFirstLogin()
    );

    return ResponseEntity.ok(ApiResponse.success(response));
  }

  @PostMapping("/first-login/change-password")
  public ResponseEntity<ApiResponse<Void>> changePasswordFirstLogin(
      @Valid @RequestBody com.smartclinic.backend.auth.dto.ChangePasswordRequest request,
      @AuthenticationPrincipal UserPrincipal principal) {
    authService.changePasswordFirstLogin(principal.getId(), request.getNewPassword());
    return ResponseEntity.ok(ApiResponse.success("Đổi mật khẩu thành công. Vui lòng tiếp tục sử dụng hệ thống.", null));
  }
}