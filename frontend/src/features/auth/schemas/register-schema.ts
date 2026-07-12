import { z } from "zod";

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ và tên.")
    .max(100, "Họ và tên không được vượt quá 100 ký tự."),
  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email.")
    .email("Email chưa đúng định dạng."),
  password: z
    .string()
    .min(6, "Mật khẩu phải có ít nhất 6 ký tự."),
  phone: z
    .string()
    .trim()
    .max(20, "Số điện thoại không hợp lệ.")
    .optional()
    .or(z.literal("")),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
