export class NotFoundError extends Error {
  readonly status = 404;
}

export class ValidationError extends Error {
  readonly status = 400;
}

export class ConflictError extends Error {
  readonly status = 409;
}

export type HttpError = NotFoundError | ValidationError | ConflictError;

export function isHttpError(error: unknown): error is HttpError {
  return (
    error instanceof NotFoundError ||
    error instanceof ValidationError ||
    error instanceof ConflictError
  );
}
