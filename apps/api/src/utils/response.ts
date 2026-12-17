import { Response } from "express";

export function ok(
  res: Response,
  statusCode: number,
  message: string,
  data: unknown = null,
) {
  return res
    .status(statusCode)
    .json({ success: true, statusCode, message, data });
}

export function fail(
  res: Response,
  statusCode: number,
  message: string,
  details?: unknown,
) {
  return res
    .status(statusCode)
    .json({
      success: false,
      statusCode,
      message,
      ...(details ? { details } : {}),
    });
}
