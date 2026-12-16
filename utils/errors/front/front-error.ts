import { ApiErrorDetail } from "shared/types/api/response/ApiResponse.type";

export class ApiError extends Error {
  statusCode: number;
  code: string;
  details?: ApiErrorDetail[];

  constructor(
    message: string,
    statusCode: number,
    code: string,
    details?: ApiErrorDetail[],
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}
