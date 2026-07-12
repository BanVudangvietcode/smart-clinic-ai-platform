"use client";

import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { staffApi } from "@/features/users/api/staff-api";

import { RegisterStaffForm } from "./register-staff-form";

const PAGE_SIZE = 10;

const ROLE_LABELS: Record<string, string> = {
  ROLE_ADMIN: "Quản trị viên",
  ROLE_MANAGER: "Quản lý",
  ROLE_DOCTOR: "Bác sĩ",
  ROLE_RECEPTIONIST: "Lễ tân",
  ROLE_PATIENT: "Bệnh nhân",
};

function getRoleLabel(role?: string) {
  if (!role) return "-";
  return ROLE_LABELS[role] ?? role.replace("ROLE_", "");
}

function getRoleClass(role?: string) {
  switch (role) {
    case "ROLE_DOCTOR":
      return "bg-blue-50 text-blue-700";
    case "ROLE_RECEPTIONIST":
      return "bg-violet-50 text-violet-700";
    case "ROLE_MANAGER":
      return "bg-amber-50 text-amber-700";
    case "ROLE_ADMIN":
      return "bg-red-50 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

function getStatusLabel(status?: string) {
  return status === "ACTIVE" ? "Hoạt động" : "Tạm khóa";
}

function getStatusClass(status?: string) {
  return status === "ACTIVE"
    ? "bg-emerald-50 text-emerald-700"
    : "bg-gray-100 text-gray-600";
}

export function StaffList() {
  const queryClient = useQueryClient();

  const [page, setPage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ["staff", page, PAGE_SIZE],
    queryFn: () => staffApi.getStaffList(page, PAGE_SIZE),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });

  const staff = data?.content ?? [];
  const totalPages = data?.totalPages ?? 0;

  const handleEdit = (memberId: number) => {
    console.log("Sửa nhân sự:", memberId);
  };

  const handleToggleStatus = (
    memberId: number,
    currentStatus: string | undefined,
  ) => {
    console.log({
      memberId,
      currentStatus,
      nextStatus: currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE",
    });
  };

  const handleCreateSuccess = async () => {
    setIsModalOpen(false);

    await queryClient.invalidateQueries({
      queryKey: ["staff"],
    });
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center text-sm text-gray-500">
        Đang tải danh sách nhân sự...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="font-medium text-red-700">
          Không thể tải danh sách nhân sự
        </p>

        <p className="mt-1 text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "Đã xảy ra lỗi không xác định"}
        </p>
      </div>
    );
  }

  return (
    <>
      <section className="rounded-xl border border-gray-200 bg-white">
        <header className="flex flex-col gap-4 border-b border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-950">
              Danh sách nhân sự
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Quản lý tài khoản bác sĩ, lễ tân và quản lý chi nhánh.
            </p>
          </div>

          <Button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="gap-2"
          >
            <PlusIcon />
            Thêm nhân sự
          </Button>
        </header>

        <div className="relative overflow-x-auto">
          {isFetching && (
            <div className="absolute inset-x-0 top-0 h-0.5 animate-pulse bg-gray-900" />
          )}

          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50/70 text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Họ và tên</th>
                <th className="px-4 py-4 font-medium">Email</th>
                <th className="px-4 py-4 font-medium">SĐT</th>
                <th className="px-4 py-4 font-medium">Trạng thái</th>
                <th className="px-4 py-4 font-medium">Vai trò</th>
                <th className="px-4 py-4 font-medium">Chuyên khoa</th>
                <th className="px-4 py-4 font-medium">
                  Số giấy phép
                </th>
                <th className="px-6 py-4 text-right font-medium">
                  Hành động
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {staff.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    Chưa có nhân sự nào.
                  </td>
                </tr>
              ) : (
                staff.map((member) => {
                  /*
                   * Hãy giữ đúng field mà API của bạn trả về.
                   * Ưu tiên specialtyName hoặc specialty.
                   * detail chỉ dùng để tương thích dữ liệu cũ.
                   */
                  const specialty =
                    member.department ??
                    (member as any).specialtyName ??
                    (member as any).specialty ??
                    (member as any).detail ??
                    "-";

                  return (
                    <tr
                      key={member.userId}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 font-medium text-gray-950">
                        {member.fullName}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {member.email}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {member.phone || "-"}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClass(
                            member.status,
                          )}`}
                        >
                          {getStatusLabel(member.status)}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getRoleClass(
                            member.role,
                          )}`}
                        >
                          {getRoleLabel(member.role)}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {member.role === "ROLE_DOCTOR"
                          ? specialty
                          : "-"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {member.role === "ROLE_DOCTOR"
                          ? member.licenseNumber || "-"
                          : "-"}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(member.userId)
                            }
                            className="rounded-md p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900"
                            title="Sửa thông tin"
                            aria-label={`Sửa thông tin ${member.fullName}`}
                          >
                            <EditIcon />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleToggleStatus(
                                member.userId,
                                member.status,
                              )
                            }
                            className={
                              member.status === "ACTIVE"
                                ? "rounded-md p-2 text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                                : "rounded-md p-2 text-emerald-600 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            }
                            title={
                              member.status === "ACTIVE"
                                ? "Khóa tài khoản"
                                : "Mở khóa tài khoản"
                            }
                            aria-label={
                              member.status === "ACTIVE"
                                ? `Khóa tài khoản ${member.fullName}`
                                : `Mở khóa tài khoản ${member.fullName}`
                            }
                          >
                            {member.status === "ACTIVE" ? (
                              <LockIcon />
                            ) : (
                              <UnlockIcon />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <footer className="flex flex-col gap-3 border-t border-gray-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            {data?.totalElements
              ? `Tổng cộng ${data.totalElements} nhân sự`
              : "Không có dữ liệu"}
          </p>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </footer>
      </section>

      <RegisterStaffForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </>
  );
}

function PlusIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 256 256"
      fill="currentColor"
    >
      <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 256 256"
      fill="currentColor"
    >
      <path d="M227.31,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.69,147.31,64l24-24L216,84.69Z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 256 256"
      fill="currentColor"
    >
      <path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208Z" />
    </svg>
  );
}

function UnlockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 256 256"
      fill="currentColor"
    >
      <path d="M208,80H104V56a24,24,0,0,1,48,0,8,8,0,0,0,16,0,40,40,0,0,0-80,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm0,128H48V96H208Z" />
    </svg>
  );
}