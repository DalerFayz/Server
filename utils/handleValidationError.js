import { validationResult } from "express-validator";
import errorReq from "../error.js";

export const check = (req, res, next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) { errorReq(400, errors.array()[0].msg) }
    next()
}