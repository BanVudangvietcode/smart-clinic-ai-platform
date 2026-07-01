package com.smartclinic.backend.auth;

import com.smartclinic.backend.auth.dto.AuthResponse;
import com.smartclinic.backend.auth.dto.LoginRequest;

public interface AuthService {

  AuthResponse login(LoginRequest request);
}