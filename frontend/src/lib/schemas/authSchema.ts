import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email đăng nhập.")
    .email("Email chưa đúng định dạng."),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
