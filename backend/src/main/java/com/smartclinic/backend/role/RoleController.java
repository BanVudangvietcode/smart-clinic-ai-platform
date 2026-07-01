package com.smartclinic.backend.role;

import com.smartclinic.backend.common.response.ApiResponse;
import com.smartclinic.backend.common.response.PageResponse;
import com.smartclinic.backend.role.dto.RoleCreateRequest;
import com.smartclinic.backend.role.dto.RoleResponse;
import com.smartclinic.backend.role.dto.RoleUpdateRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/roles")
public class RoleController {

  private final RoleService roleService;

  public RoleController(RoleService roleService) {
    this.roleService = roleService;
  }

  @PostMapping
  public ResponseEntity<ApiResponse<RoleResponse>> create(@Valid @RequestBody RoleCreateRequest request) {
    RoleResponse response = roleService.create(request);
    return ResponseEntity.status(HttpStatus.CREATED)
      .body(ApiResponse.success("Role created successfully", response));
  }

  @GetMapping("/{id}")
  public ResponseEntity<ApiResponse<RoleResponse>> getById(@PathVariable Long id) {
    return ResponseEntity.ok(ApiResponse.success(roleService.getById(id)));
  }

  @GetMapping
  public ResponseEntity<ApiResponse<PageResponse<RoleResponse>>> getAll(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "10") int size
  ) {
    return ResponseEntity.ok(ApiResponse.success(roleService.getAll(page, size)));
  }

  @PutMapping("/{id}")
  public ResponseEntity<ApiResponse<RoleResponse>> update(
    @PathVariable Long id,
    @Valid @RequestBody RoleUpdateRequest request
  ) {
    return ResponseEntity.ok(ApiResponse.success("Role updated successfully", roleService.update(id, request)));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
    roleService.delete(id);
    return ResponseEntity.ok(ApiResponse.success("Role deleted successfully", null));
  }
}