package com.smartclinic.backend.admin;

import com.smartclinic.backend.admin.dto.RegisterDoctorRequest;
import com.smartclinic.backend.admin.dto.RegisterReceptionistRequest;
import com.smartclinic.backend.admin.dto.StaffResponse;
import com.smartclinic.backend.common.response.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import com.smartclinic.backend.common.response.PageResponse;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

  private final AdminStaffService adminStaffService;

  public AdminController(AdminStaffService adminStaffService) {
    this.adminStaffService = adminStaffService;
  }

  @GetMapping("/staff")
  public ResponseEntity<ApiResponse<PageResponse<StaffResponse>>> getAllStaff(
      @RequestParam(defaultValue = "0") int page,
      @RequestParam(defaultValue = "10") int size) {
    PageResponse<StaffResponse> response = adminStaffService.getAllStaff(page, size);
    return ResponseEntity.ok(ApiResponse.success(response));
  }

  @PostMapping("/staff/doctors")
  public ResponseEntity<ApiResponse<StaffResponse>> registerDoctor(
      @Valid @RequestBody RegisterDoctorRequest request) {
    StaffResponse response = adminStaffService.registerDoctor(request);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(ApiResponse.success("Tạo tài khoản bác sĩ thành công", response));
  }

  @PostMapping("/staff/receptionists")
  public ResponseEntity<ApiResponse<StaffResponse>> registerReceptionist(
      @Valid @RequestBody RegisterReceptionistRequest request) {
    StaffResponse response = adminStaffService.registerReceptionist(request);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(ApiResponse.success("Tạo tài khoản lễ tân thành công", response));
  }
}
