package com.smartclinic.backend.admin.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterDoctorRequest {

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

  @NotBlank(message = "Chuyên khoa không được để trống.")
  @Size(max = 100)
  private String specialty;

  @Size(max = 50)
  private String licenseNumber;

  @Size(max = 100)
  private String degree;

  private String bio;

  public String getFullName() { return fullName; }
  public void setFullName(String fullName) { this.fullName = fullName; }
  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }
  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }
  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }
  public String getSpecialty() { return specialty; }
  public void setSpecialty(String specialty) { this.specialty = specialty; }
  public String getLicenseNumber() { return licenseNumber; }
  public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
  public String getDegree() { return degree; }
  public void setDegree(String degree) { this.degree = degree; }
  public String getBio() { return bio; }
  public void setBio(String bio) { this.bio = bio; }
}
