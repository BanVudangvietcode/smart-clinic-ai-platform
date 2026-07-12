package com.smartclinic.backend.doctor;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
  boolean existsByUserId(Long userId);
  Optional<Doctor> findByUserId(Long userId);
}
