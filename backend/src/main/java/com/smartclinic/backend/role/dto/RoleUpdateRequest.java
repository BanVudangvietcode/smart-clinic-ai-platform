package com.smartclinic.backend.role.dto;

import jakarta.validation.constraints.Size;

public class RoleUpdateRequest {

  @Size(max = 50)
  private String name;

  @Size(max = 255)
  private String description;

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }
}