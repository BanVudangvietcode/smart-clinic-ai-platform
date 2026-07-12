package com.smartclinic.backend.admin;

import com.smartclinic.backend.admin.dto.RegisterDoctorRequest;
import com.smartclinic.backend.admin.dto.RegisterReceptionistRequest;
import com.smartclinic.backend.admin.dto.StaffResponse;
import com.smartclinic.backend.common.exception.BadRequestException;
import com.smartclinic.backend.doctor.Doctor;
import com.smartclinic.backend.doctor.DoctorRepository;
import com.smartclinic.backend.doctor.Specialty;
import com.smartclinic.backend.doctor.SpecialtyRepository;
import com.smartclinic.backend.receptionist.Receptionist;
import com.smartclinic.backend.receptionist.ReceptionistRepository;
import com.smartclinic.backend.role.Role;
import com.smartclinic.backend.role.RoleRepository;
import com.smartclinic.backend.user.User;
import com.smartclinic.backend.user.UserRepository;
import java.util.Locale;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import com.smartclinic.backend.common.response.PageResponse;
import java.util.List;
import java.util.Arrays;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminStaffServiceImpl implements AdminStaffService {

  private final UserRepository userRepository;
  private final RoleRepository roleRepository;
  private final DoctorRepository doctorRepository;
  private final ReceptionistRepository receptionistRepository;
  private final PasswordEncoder passwordEncoder;
  private final SpecialtyRepository specialtyRepository;

  public AdminStaffServiceImpl(
      UserRepository userRepository,
      RoleRepository roleRepository,
      DoctorRepository doctorRepository,
      ReceptionistRepository receptionistRepository,
      PasswordEncoder passwordEncoder,
      SpecialtyRepository specialtyRepository) {
    this.userRepository = userRepository;
    this.roleRepository = roleRepository;
    this.doctorRepository = doctorRepository;
    this.receptionistRepository = receptionistRepository;
    this.passwordEncoder = passwordEncoder;
    this.specialtyRepository = specialtyRepository;
  }

  @Override
  public PageResponse<StaffResponse> getAllStaff(int page, int size) {
    Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
    Page<User> userPage = userRepository.findByRoles_NameIn(Arrays.asList("ROLE_DOCTOR", "ROLE_RECEPTIONIST"), pageable);

    List<StaffResponse> staffList = userPage.getContent().stream().map(user -> {
      String roleName = user.getRoles().stream()
          .map(Role::getName)
          .filter(name -> name.equals("ROLE_DOCTOR") || name.equals("ROLE_RECEPTIONIST"))
          .findFirst()
          .orElse("");
      String department = null;
      String licenseNumber = null;
      if ("ROLE_DOCTOR".equals(roleName)) {
        java.util.Optional<com.smartclinic.backend.doctor.Doctor> dOpt = doctorRepository.findByUserId(user.getId());
        if (dOpt.isPresent()) {
          department = dOpt.get().getSpecialty() != null ? dOpt.get().getSpecialty().getName() : null;
          licenseNumber = dOpt.get().getLicenseNumber();
        }
      } else if ("ROLE_RECEPTIONIST".equals(roleName)) {
        department = receptionistRepository.findByUserId(user.getId())
            .map(Receptionist::getShift)
            .orElse(null);
      }
      return new StaffResponse(user.getId(), user.getFullName(), user.getEmail(), user.getPhone(), user.getStatus(), roleName, department, licenseNumber);
    }).collect(Collectors.toList());

    return new PageResponse<>(
        staffList,
        userPage.getNumber(),
        userPage.getSize(),
        userPage.getTotalElements(),
        userPage.getTotalPages(),
        userPage.isLast()
    );
  }

  @Override
  @Transactional
  public StaffResponse registerDoctor(RegisterDoctorRequest request) {
    String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

    if (userRepository.existsByEmailIgnoreCase(email)) {
      throw new BadRequestException("Email đã được sử dụng: " + email);
    }

    Role doctorRole = roleRepository.findByNameIgnoreCase("ROLE_DOCTOR")
        .orElseThrow(() -> new IllegalStateException("ROLE_DOCTOR not found"));

    User user = new User();
    user.setFullName(request.getFullName().trim());
    user.setEmail(email);
    user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
    if (request.getPhone() != null && !request.getPhone().isBlank()) {
      user.setPhone(request.getPhone().trim());
    }
    user.getRoles().add(doctorRole);
    user.setIsFirstLogin(true);
    userRepository.save(user);

    Specialty specialtyObj = specialtyRepository.findByNameIgnoreCase(request.getSpecialty().trim())
        .orElseGet(() -> {
          Specialty newSpecialty = new Specialty();
          newSpecialty.setName(request.getSpecialty().trim());
          return specialtyRepository.save(newSpecialty);
        });

    Doctor doctor = new Doctor();
    doctor.setUser(user);
    doctor.setSpecialty(specialtyObj);
    if (request.getLicenseNumber() != null && !request.getLicenseNumber().isBlank()) {
      doctor.setLicenseNumber(request.getLicenseNumber().trim());
    }
    if (request.getDegree() != null && !request.getDegree().isBlank()) {
      doctor.setDegree(request.getDegree().trim());
    }
    if (request.getBio() != null && !request.getBio().isBlank()) {
      doctor.setBio(request.getBio().trim());
    }
    doctorRepository.save(doctor);

    return new StaffResponse(user.getId(), user.getFullName(), user.getEmail(), user.getPhone(), user.getStatus(), "ROLE_DOCTOR", specialtyObj.getName(), request.getLicenseNumber());
  }

  @Override
  @Transactional
  public StaffResponse registerReceptionist(RegisterReceptionistRequest request) {
    String email = request.getEmail().trim().toLowerCase(Locale.ROOT);

    if (userRepository.existsByEmailIgnoreCase(email)) {
      throw new BadRequestException("Email đã được sử dụng: " + email);
    }

    Role receptionistRole = roleRepository.findByNameIgnoreCase("ROLE_RECEPTIONIST")
        .orElseThrow(() -> new IllegalStateException("ROLE_RECEPTIONIST not found"));

    User user = new User();
    user.setFullName(request.getFullName().trim());
    user.setEmail(email);
    user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
    if (request.getPhone() != null && !request.getPhone().isBlank()) {
      user.setPhone(request.getPhone().trim());
    }
    user.getRoles().add(receptionistRole);
    user.setIsFirstLogin(true);
    userRepository.save(user);

    Receptionist receptionist = new Receptionist();
    receptionist.setUser(user);
    if (request.getShift() != null && !request.getShift().isBlank()) {
      receptionist.setShift(request.getShift().trim());
    }
    receptionistRepository.save(receptionist);

    return new StaffResponse(user.getId(), user.getFullName(), user.getEmail(), user.getPhone(), user.getStatus(), "ROLE_RECEPTIONIST", null, null);
  }
}
