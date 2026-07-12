package com.smartclinic.backend.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterRequest {

  @NotBlank(message = "Họ và tên không được để trống.")
  @Size(max = 100, message = "Họ và tên không được vượt quá 100 ký tự.")
  private String fullName;

  @NotBlank(message = "Email không được để trống.")
  @Email(message = "Email không đúng định dạng.")
  @Size(max = 150)
  private String email;

  @NotBlank(message = "Mật khẩu không được để trống.")
  @Size(min = 6, max = 255, message = "Mật khẩu phải có ít nhất 6 ký tự.")
  private String password;

  @Size(max = 20)
  private String phone;

  public String getFullName() { return fullName; }
  public void setFullName(String fullName) { this.fullName = fullName; }

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }
}
