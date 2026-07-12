package com.smartclinic.backend.security;

import java.util.Collection;
import java.util.List;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

public class UserPrincipal implements UserDetails {

  private final Long id;
  private final String fullName;
  private final String username;
  private final String password;
  private final Boolean isFirstLogin;
  private final Collection<? extends GrantedAuthority> authorities;

  public UserPrincipal(Long id, String fullName, String username, String password, Boolean isFirstLogin, Collection<? extends GrantedAuthority> authorities) {
    this.id = id;
    this.fullName = fullName;
    this.username = username;
    this.password = password;
    this.isFirstLogin = isFirstLogin;
    this.authorities = authorities == null ? List.of() : authorities;
  }

  public Long getId() {
    return id;
  }

  public String getFullName() {
    return fullName;
  }

  public Boolean getIsFirstLogin() {
    return isFirstLogin;
  }

  @Override
  public Collection<? extends GrantedAuthority> getAuthorities() {
    return authorities;
  }

  @Override
  public String getPassword() {
    return password;
  }

  @Override
  public String getUsername() {
    return username;
  }

  @Override
  public boolean isAccountNonExpired() {
    return true;
  }

  @Override
  public boolean isAccountNonLocked() {
    return true;
  }

  @Override
  public boolean isCredentialsNonExpired() {
    return true;
  }

  @Override
  public boolean isEnabled() {
    return true;
  }
}