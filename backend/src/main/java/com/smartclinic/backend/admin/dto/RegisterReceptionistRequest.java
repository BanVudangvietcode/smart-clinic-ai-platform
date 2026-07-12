package com.smartclinic.backend.admin.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterReceptionistRequest {

  @NotBlank(message = "Họ và tên không được để trống.")
  @Size(max = 100)
  private String fullName;

  @NotBlank @Email
  @Size(max = 150)
  private String email;

  @NotBlank
  @Size(min = 6, max = 255, message = "Mật khẩu phải có ít nhất 6 ký tự.")
  private String password;

  @Size(max = 20)
  private String phone;

  @Size(max = 50)
  private String shift;

  public String getFullName() { return fullName; }
  public void setFullName(String fullName) { this.fullName = fullName; }
  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }
  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }
  public String getShift() { return shift; }
  public void setShift(String shift) { this.shift = shift; }
}
