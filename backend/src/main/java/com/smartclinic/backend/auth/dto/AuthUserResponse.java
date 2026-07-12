package com.smartclinic.backend.auth.dto;

import java.util.List;

public class AuthUserResponse {

  private Long id;
  private String fullName;
  private String email;
  private List<String> roles;
  private Boolean isFirstLogin;

  public AuthUserResponse() {
  }

  public AuthUserResponse(Long id, String fullName, String email, List<String> roles, Boolean isFirstLogin) {
    this.id = id;
    this.fullName = fullName;
    this.email = email;
    this.roles = roles;
    this.isFirstLogin = isFirstLogin;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getFullName() {
    return fullName;
  }

  public void setFullName(String fullName) {
    this.fullName = fullName;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public List<String> getRoles() {
    return roles;
  }

  public void setRoles(List<String> roles) {
    this.roles = roles;
  }

  public Boolean getIsFirstLogin() {
    return isFirstLogin;
  }

  public void setIsFirstLogin(Boolean isFirstLogin) {
    this.isFirstLogin = isFirstLogin;
  }
}