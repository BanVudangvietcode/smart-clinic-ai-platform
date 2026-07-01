package com.smartclinic.backend.user;

import com.smartclinic.backend.common.exception.BadRequestException;
import com.smartclinic.backend.common.exception.NotFoundException;
import com.smartclinic.backend.common.response.PageResponse;
import com.smartclinic.backend.user.dto.UserCreateRequest;
import com.smartclinic.backend.user.dto.UserResponse;
import com.smartclinic.backend.user.dto.UserUpdateRequest;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class UserServiceImpl implements UserService {

  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;

  public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
  }

  @Override
  public UserResponse create(UserCreateRequest request) {
    if (userRepository.existsByEmailIgnoreCase(request.getEmail())) {
      throw new BadRequestException("Email already exists");
    }

    User user = new User();
    user.setFullName(request.getFullName());
    user.setEmail(request.getEmail().trim().toLowerCase());
    user.setPhone(request.getPhone());
    user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
    user.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "ACTIVE" : request.getStatus().trim().toUpperCase());

    return toResponse(userRepository.save(user));
  }

  @Override
  @Transactional(readOnly = true)
  public UserResponse getById(Long id) {
    return toResponse(findUserOrThrow(id));
  }

  @Override
  @Transactional(readOnly = true)
  public PageResponse<UserResponse> getAll(int page, int size) {
    Page<User> users = userRepository.findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "id")));
    List<UserResponse> content = users.getContent().stream().map(this::toResponse).toList();

    return new PageResponse<>(
      content,
      users.getNumber(),
      users.getSize(),
      users.getTotalElements(),
      users.getTotalPages(),
      users.hasNext()
    );
  }

  @Override
  public UserResponse update(Long id, UserUpdateRequest request) {
    User user = findUserOrThrow(id);

    if (request.getEmail() != null && !request.getEmail().isBlank()) {
      String normalizedEmail = request.getEmail().trim().toLowerCase();
      userRepository.findByEmailIgnoreCase(normalizedEmail)
        .filter(existingUser -> !existingUser.getId().equals(id))
        .ifPresent(existingUser -> {
          throw new BadRequestException("Email already exists");
        });
      user.setEmail(normalizedEmail);
    }

    if (request.getFullName() != null) {
      user.setFullName(request.getFullName());
    }

    if (request.getPhone() != null) {
      user.setPhone(request.getPhone());
    }

    if (request.getPassword() != null && !request.getPassword().isBlank()) {
      user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
    }

    if (request.getStatus() != null && !request.getStatus().isBlank()) {
      user.setStatus(request.getStatus().trim().toUpperCase());
    }

    return toResponse(userRepository.save(user));
  }

  @Override
  public void delete(Long id) {
    User user = findUserOrThrow(id);
    userRepository.delete(user);
  }

  private User findUserOrThrow(Long id) {
    return userRepository.findById(id)
      .orElseThrow(() -> new NotFoundException("User not found with id: " + id));
  }

  private UserResponse toResponse(User user) {
    return new UserResponse(
      user.getId(),
      user.getFullName(),
      user.getEmail(),
      user.getPhone(),
      user.getStatus(),
      user.getCreatedAt(),
      user.getUpdatedAt()
    );
  }
}