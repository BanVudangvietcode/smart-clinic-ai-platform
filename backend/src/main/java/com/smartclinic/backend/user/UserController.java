package com.smartclinic.backend.user;

import com.smartclinic.backend.common.response.ApiResponse;
import com.smartclinic.backend.common.response.PageResponse;
import com.smartclinic.backend.user.dto.UserCreateRequest;
import com.smartclinic.backend.user.dto.UserResponse;
import com.smartclinic.backend.user.dto.UserUpdateRequest;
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
@RequestMapping("/api/users")
public class UserController {

  private final UserService userService;

  public UserController(UserService userService) {
    this.userService = userService;
  }

  @PostMapping
  public ResponseEntity<ApiResponse<UserResponse>> create(@Valid @RequestBody UserCreateRequest request) {
    UserResponse response = userService.create(request);
    return ResponseEntity.status(HttpStatus.CREATED)
      .body(ApiResponse.success("User created successfully", response));
  }

  @GetMapping("/{id}")
  public ResponseEntity<ApiResponse<UserResponse>> getById(@PathVariable Long id) {
    return ResponseEntity.ok(ApiResponse.success(userService.getById(id)));
  }

  @GetMapping
  public ResponseEntity<ApiResponse<PageResponse<UserResponse>>> getAll(
    @RequestParam(defaultValue = "0") int page,
    @RequestParam(defaultValue = "10") int size
  ) {
    return ResponseEntity.ok(ApiResponse.success(userService.getAll(page, size)));
  }

  @PutMapping("/{id}")
  public ResponseEntity<ApiResponse<UserResponse>> update(
    @PathVariable Long id,
    @Valid @RequestBody UserUpdateRequest request
  ) {
    return ResponseEntity.ok(ApiResponse.success("User updated successfully", userService.update(id, request)));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
    userService.delete(id);
    return ResponseEntity.ok(ApiResponse.success("User deleted successfully", null));
  }
}