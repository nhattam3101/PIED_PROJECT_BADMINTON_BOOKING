import { isAxiosError } from "axios";

export interface FieldError {
  field: string;
  code: string;
  message: string;
}

/** Lỗi API đã chuẩn hóa: `message` để hiển thị, `code` để rẽ nhánh, `errors` để gắn vào field. */
export class ApiError extends Error {
  name = "ApiError";
  code: string;
  status?: number;
  errors: FieldError[];
  traceId?: string;

  constructor(code: string, message: string, status?: number, errors: FieldError[] = [], traceId?: string) {
    super(message);
    this.code = code;
    this.status = status;
    this.errors = errors;
    this.traceId = traceId;
  }
}

interface ProblemDetails {
  detail?: string;
  code?: string;
  traceId?: string;
  errors?: FieldError[];
}

/** Mã `Client.*` là của FE, dùng khi phản hồi không phải ProblemDetails của BE. */
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  const axiosError = isAxiosError<ProblemDetails>(error) ? error : undefined;
  const status = axiosError?.response?.status;
  const body = axiosError?.response?.data;

  if (status === 429) {
    return new ApiError("Common.RateLimited", "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.", status);
  }
  if (typeof body?.code === "string") {
    return new ApiError(body.code, body.detail ?? "Đã có lỗi xảy ra.", status, body.errors, body.traceId);
  }
  if (axiosError?.code === "ECONNABORTED" || axiosError?.code === "ETIMEDOUT") {
    return new ApiError("Client.Timeout", "Máy chủ phản hồi quá lâu. Vui lòng thử lại.");
  }
  if (status === undefined) {
    return new ApiError("Client.Network", "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
  }
  return new ApiError(
    "Client.BadResponse",
    status >= 500
      ? "Máy chủ đang gặp sự cố. Vui lòng thử lại sau."
      : `Không thực hiện được yêu cầu (lỗi ${status}). Vui lòng thử lại.`,
    status,
  );
}
