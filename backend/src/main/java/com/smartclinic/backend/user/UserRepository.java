package com.smartclinic.backend.user;

import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

  Optional<User> findByEmailIgnoreCase(String email);

  @EntityGraph(attributePaths = "roles")
  Optional<User> findWithRolesByEmailIgnoreCase(String email);

  boolean existsByEmailIgnoreCase(String email);
}