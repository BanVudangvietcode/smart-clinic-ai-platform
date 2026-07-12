package com.smartclinic.backend.auth;

import com.smartclinic.backend.auth.dto.AuthResponse;
import com.smartclinic.backend.auth.dto.LoginRequest;
import com.smartclinic.backend.auth.dto.RegisterRequest;

public interface AuthService {

  AuthResponse login(LoginRequest request);

  AuthResponse register(RegisterRequest request);

  void changePasswordFirstLogin(Long userId, String newPassword);

  void logout();
}