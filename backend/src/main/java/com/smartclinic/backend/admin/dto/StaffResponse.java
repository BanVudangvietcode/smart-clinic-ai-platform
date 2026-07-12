package com.smartclinic.backend.admin.dto;

public class StaffResponse {
  private Long userId;
  private String fullName;
  private String email;
  private String phone;
  private String status;
  private String role;
  private String department;
  private String licenseNumber;

  public StaffResponse(Long userId, String fullName, String email, String phone, String status, String role, String department, String licenseNumber) {
    this.userId = userId;
    this.fullName = fullName;
    this.email = email;
    this.phone = phone;
    this.status = status;
    this.role = role;
    this.department = department;
    this.licenseNumber = licenseNumber;
  }

  public Long getUserId() { return userId; }
  public String getFullName() { return fullName; }
  public String getEmail() { return email; }
  public String getPhone() { return phone; }
  public String getStatus() { return status; }
  public String getRole() { return role; }
  public String getDepartment() { return department; }
  public String getLicenseNumber() { return licenseNumber; }
}
