import { Router } from "express";
import { signInValid, signUpValid } from "../validations.js";
import { complete } from "../controllers/user/signUp/complete.js";
import * as auth from '../utils/checkauth.js';
import * as check from '../utils/handleValidationError.js';
import authMe from '../controllers/user/authMe/auth.js';
import email from "../controllers/user/signUp/email.js";
import verify from "../controllers/user/signUp/verify.js";
import signIn from "../controllers/user/signIn/signIn.js";

const router = Router();

router.post('/signup/email', email);
router.post('/signup/verify', verify);
router.post('/signup/complete', signUpValid, check, complete);

router.post('/signin/email', signInValid, check, signIn);

router.get('/me', auth, authMe);

export default router;