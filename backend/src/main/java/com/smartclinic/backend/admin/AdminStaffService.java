package com.smartclinic.backend.admin;

import com.smartclinic.backend.admin.dto.RegisterDoctorRequest;
import com.smartclinic.backend.admin.dto.RegisterReceptionistRequest;
import com.smartclinic.backend.admin.dto.StaffResponse;
import com.smartclinic.backend.common.response.PageResponse;

public interface AdminStaffService {
  StaffResponse registerDoctor(RegisterDoctorRequest request);
  StaffResponse registerReceptionist(RegisterReceptionistRequest request);
  PageResponse<StaffResponse> getAllStaff(int page, int size);
}
