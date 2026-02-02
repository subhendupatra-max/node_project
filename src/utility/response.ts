import { Response } from "express";
import { STATUS } from "./constants";

export const successResponse = (
  res: Response,
  data: any,
  message: string,
  statusCode = 200
) => {
  return res.status(statusCode).json({
    status: STATUS.SUCCESS,
    statusCode: statusCode,
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode = 500,
  details?: any
) => {
  return res.status(statusCode).json({
    status: STATUS.ERROR,
    statusCode: statusCode,
    message,
    ...(details && { details }),
  });
};


export const unauthorizedResponse = (
  res: Response,
  message: string,
) => {
  return res.status(401).json({
    status: STATUS.ERROR,
    statusCode: 401,
    message,
  })
};

