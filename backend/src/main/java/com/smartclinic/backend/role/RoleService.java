package com.smartclinic.backend.role;

import com.smartclinic.backend.common.response.PageResponse;
import com.smartclinic.backend.role.dto.RoleCreateRequest;
import com.smartclinic.backend.role.dto.RoleResponse;
import com.smartclinic.backend.role.dto.RoleUpdateRequest;

public interface RoleService {

  RoleResponse create(RoleCreateRequest request);

  RoleResponse getById(Long id);

  PageResponse<RoleResponse> getAll(int page, int size);

  RoleResponse update(Long id, RoleUpdateRequest request);

  void delete(Long id);
}