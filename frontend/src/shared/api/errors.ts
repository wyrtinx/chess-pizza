import type { components } from './schema';

type Schemas = components['schemas'];

export type ErrorCode = Schemas['ErrorCode'];
export type ErrorDetail = Schemas['ErrorDetailDto'];
export type ApiErrorCode = ErrorCode | 'NETWORK_ERROR' | 'UNKNOWN_ERROR';

interface ApiErrorInit {
  code: ApiErrorCode;
  status: number;
  details?: ErrorDetail[];
  requestId?: string;
}

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number;
  readonly details: ErrorDetail[];
  readonly requestId: string | undefined;

  constructor({ code, status, details = [], requestId }: ApiErrorInit, options?: ErrorOptions) {
    super(code, options);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
    this.requestId = requestId;
  }

  get isClientError() {
    return this.status >= 400 && this.status < 500;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

function isErrorBody(body: unknown): body is Schemas['ErrorResponseDto'] {
  return (
    typeof body === 'object' &&
    body !== null &&
    'code' in body &&
    typeof body.code === 'string' &&
    'statusCode' in body &&
    typeof body.statusCode === 'number'
  );
}

interface FetchResult<T> {
  data?: T;
  error?: unknown;
  response: Response;
}

/** Resolves openapi-fetch result to data or throws ApiError — for TanStack Query. */
export async function unwrap<T>(request: Promise<FetchResult<T>>): Promise<T> {
  let result: FetchResult<T>;
  try {
    result = await request;
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'AbortError') throw cause;
    throw new ApiError({ code: 'NETWORK_ERROR', status: 0 }, { cause });
  }

  const { data, error, response } = result;
  if (response.ok && data !== undefined) return data;

  if (isErrorBody(error)) {
    throw new ApiError({
      code: error.code,
      status: response.status,
      details: error.details,
      requestId: error.requestId,
    });
  }
  throw new ApiError({ code: 'UNKNOWN_ERROR', status: response.status });
}
