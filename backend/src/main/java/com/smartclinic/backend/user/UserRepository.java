package com.smartclinic.backend.user;

import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import java.util.Optional;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

  Optional<User> findByEmailIgnoreCase(String email);

  @EntityGraph(attributePaths = "roles")
  Optional<User> findWithRolesByEmailIgnoreCase(String email);

  boolean existsByEmailIgnoreCase(String email);

  @EntityGraph(attributePaths = "roles")
  Page<User> findByRoles_NameIn(List<String> roles, Pageable pageable);
}