package com.smartclinic.backend.receptionist;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReceptionistRepository extends JpaRepository<Receptionist, Long> {
  boolean existsByUserId(Long userId);
  Optional<Receptionist> findByUserId(Long userId);
}
