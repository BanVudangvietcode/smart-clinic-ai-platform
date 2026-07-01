package com.smartclinic.backend.role;

import com.smartclinic.backend.common.exception.BadRequestException;
import com.smartclinic.backend.common.exception.NotFoundException;
import com.smartclinic.backend.common.response.PageResponse;
import com.smartclinic.backend.role.dto.RoleCreateRequest;
import com.smartclinic.backend.role.dto.RoleResponse;
import com.smartclinic.backend.role.dto.RoleUpdateRequest;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class RoleServiceImpl implements RoleService {

  private final RoleRepository roleRepository;

  public RoleServiceImpl(RoleRepository roleRepository) {
    this.roleRepository = roleRepository;
  }

  @Override
  public RoleResponse create(RoleCreateRequest request) {
    String normalizedName = request.getName().trim().toUpperCase();

    if (roleRepository.existsByNameIgnoreCase(normalizedName)) {
      throw new BadRequestException("Role name already exists");
    }

    Role role = new Role();
    role.setName(normalizedName);
    role.setDescription(request.getDescription());

    return toResponse(roleRepository.save(role));
  }

  @Override
  @Transactional(readOnly = true)
  public RoleResponse getById(Long id) {
    return toResponse(findRoleOrThrow(id));
  }

  @Override
  @Transactional(readOnly = true)
  public PageResponse<RoleResponse> getAll(int page, int size) {
    Page<Role> roles = roleRepository.findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.ASC, "id")));
    List<RoleResponse> content = roles.getContent().stream().map(this::toResponse).toList();

    return new PageResponse<>(
      content,
      roles.getNumber(),
      roles.getSize(),
      roles.getTotalElements(),
      roles.getTotalPages(),
      roles.hasNext()
    );
  }

  @Override
  public RoleResponse update(Long id, RoleUpdateRequest request) {
    Role role = findRoleOrThrow(id);

    if (request.getName() != null && !request.getName().isBlank()) {
      String normalizedName = request.getName().trim().toUpperCase();
      roleRepository.findByNameIgnoreCase(normalizedName)
        .filter(existingRole -> !existingRole.getId().equals(id))
        .ifPresent(existingRole -> {
          throw new BadRequestException("Role name already exists");
        });
      role.setName(normalizedName);
    }

    if (request.getDescription() != null) {
      role.setDescription(request.getDescription());
    }

    return toResponse(roleRepository.save(role));
  }

  @Override
  public void delete(Long id) {
    Role role = findRoleOrThrow(id);
    roleRepository.delete(role);
  }

  private Role findRoleOrThrow(Long id) {
    return roleRepository.findById(id)
      .orElseThrow(() -> new NotFoundException("Role not found with id: " + id));
  }

  private RoleResponse toResponse(Role role) {
    return new RoleResponse(role.getId(), role.getName(), role.getDescription());
  }
}