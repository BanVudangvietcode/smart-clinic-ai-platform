import { apiFetch } from "@/lib/api/api-client";
import type { ApiResponse } from "@/lib/api/api-types";

export type RegisterDoctorPayload = {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  specialty: string;
  licenseNumber?: string;
  degree?: string;
  bio?: string;
};

export type RegisterReceptionistPayload = {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
  shift?: string;
};

export type StaffResponse = {
  userId: number;
  fullName: string;
  email: string;
  phone?: string;
  status?: string;
  role: string;
  department?: string;
  licenseNumber?: string;
};

export const staffApi = {
  async registerDoctor(data: RegisterDoctorPayload): Promise<StaffResponse> {
    const response = await apiFetch("/api/admin/staff/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const payload = (await response.json()) as ApiResponse<StaffResponse>;
    if (!payload.success || !payload.data) {
      const { ApiError } = await import("@/lib/api/api-error");
      throw new ApiError(
        payload.message ?? "Không thể tạo tài khoản bác sĩ.",
        response.status,
        payload,
      );
    }
    return payload.data;
  },

  async registerReceptionist(data: RegisterReceptionistPayload): Promise<StaffResponse> {
    const response = await apiFetch("/api/admin/staff/receptionists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const payload = (await response.json()) as ApiResponse<StaffResponse>;
    if (!payload.success || !payload.data) {
      const { ApiError } = await import("@/lib/api/api-error");
      throw new ApiError(
        payload.message ?? "Không thể tạo tài khoản lễ tân.",
        response.status,
        payload,
      );
    }
    return payload.data;
  },

  async getStaffList(page: number = 0, size: number = 10) {
    const response = await apiFetch(`/api/admin/staff?page=${page}&size=${size}`);
    const payload = (await response.json()) as ApiResponse<{
      content: StaffResponse[];
      pageNumber: number;
      pageSize: number;
      totalElements: number;
      totalPages: number;
      isLast: boolean;
    }>;
    if (!payload.success || !payload.data) {
      const { ApiError } = await import("@/lib/api/api-error");
      throw new ApiError(
        payload.message ?? "Không thể tải danh sách nhân sự.",
        response.status,
        payload,
      );
    }
    return payload.data;
  },
};
