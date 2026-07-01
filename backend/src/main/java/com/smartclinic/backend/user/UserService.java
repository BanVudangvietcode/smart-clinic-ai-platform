package com.smartclinic.backend.user;

import com.smartclinic.backend.common.response.PageResponse;
import com.smartclinic.backend.user.dto.UserCreateRequest;
import com.smartclinic.backend.user.dto.UserResponse;
import com.smartclinic.backend.user.dto.UserUpdateRequest;

public interface UserService {

  UserResponse create(UserCreateRequest request);

  UserResponse getById(Long id);

  PageResponse<UserResponse> getAll(int page, int size);

  UserResponse update(Long id, UserUpdateRequest request);

  void delete(Long id);
}