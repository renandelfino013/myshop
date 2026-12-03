import { ApiResult } from "shared/types/api/response/ApiResponse.type";
import { ApiError } from "./front-error";

export async function handleApiResponse<T>(res: Response): Promise<T> {
  const body: ApiResult<T> = await res.json();

  if (body.success === false) {
    throw new ApiError(
      body.error.code,
      res.status,
      body.error.code,
      body.error.details,
    );
  }

  if (!res.ok) {
    throw new Error("Unexpected API response");
  }

  return body.data;
}
