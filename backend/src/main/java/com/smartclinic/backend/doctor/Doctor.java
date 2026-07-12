package com.smartclinic.backend.doctor;

import com.smartclinic.backend.user.User;
import com.smartclinic.backend.clinic.Branch;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "doctors")
public class Doctor {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @OneToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false, unique = true)
  private User user;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "specialty_id", nullable = false)
  private Specialty specialty;

  @Column(name = "license_number", length = 50, unique = true)
  private String licenseNumber;

  @Column(length = 100)
  private String degree;

  @Column(columnDefinition = "TEXT")
  private String bio;

  @Column(name = "default_consultation_minutes", nullable = false)
  private Integer defaultConsultationMinutes = 30;

  @Column(nullable = false, length = 30)
  private String status = "ACTIVE";

  @ManyToMany(fetch = FetchType.LAZY)
  @JoinTable(
    name = "doctor_branch_assignments",
    joinColumns = @JoinColumn(name = "doctor_id"),
    inverseJoinColumns = @JoinColumn(name = "branch_id")
  )
  private Set<Branch> branches = new HashSet<>();

  @Column(name = "created_at", updatable = false)
  private LocalDateTime createdAt;

  @Column(name = "updated_at")
  private LocalDateTime updatedAt;

  @PrePersist
  void onCreate() {
    this.createdAt = LocalDateTime.now();
    this.updatedAt = LocalDateTime.now();
    if (this.defaultConsultationMinutes == null) {
      this.defaultConsultationMinutes = 30;
    }
    if (this.status == null) {
      this.status = "ACTIVE";
    }
  }

  @PreUpdate
  void onUpdate() {
    this.updatedAt = LocalDateTime.now();
  }

  public Long getId() { return id; }
  public User getUser() { return user; }
  public void setUser(User user) { this.user = user; }
  public Specialty getSpecialty() { return specialty; }
  public void setSpecialty(Specialty specialty) { this.specialty = specialty; }
  public String getLicenseNumber() { return licenseNumber; }
  public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
  public String getDegree() { return degree; }
  public void setDegree(String degree) { this.degree = degree; }
  public String getBio() { return bio; }
  public void setBio(String bio) { this.bio = bio; }
  public Integer getDefaultConsultationMinutes() { return defaultConsultationMinutes; }
  public void setDefaultConsultationMinutes(Integer defaultConsultationMinutes) { this.defaultConsultationMinutes = defaultConsultationMinutes; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public Set<Branch> getBranches() { return branches; }
  public void setBranches(Set<Branch> branches) { this.branches = branches; }
  public LocalDateTime getCreatedAt() { return createdAt; }
  public LocalDateTime getUpdatedAt() { return updatedAt; }
}
