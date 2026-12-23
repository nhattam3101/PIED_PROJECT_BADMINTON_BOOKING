import type { z } from "zod";
import type { UserRole } from "@/shared/types";
import type { loginSchema, registerSchema, verifySchema } from "./schema";

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type VerifyInput = z.infer<typeof verifySchema>;

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
  roles: UserRole[];
  permissions: string[];
}
