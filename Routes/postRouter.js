import { Router } from "express";
import getAll from '../controllers/post/getAll.js';
import getOne from '../controllers/post/getOne.js';
import removeOne from '../controllers/post/removeOne.js';
import createOne from '../controllers/post/createOne.js';
import updateOne from '../controllers/post/updateOne.js';
import auth from "../utils/checkauth.js";
import { postValid } from "../validations.js";
import { check } from "../utils/handleValidationError.js";

const router = Router();

router.get('/', auth, getAll);
router.get('/:id', auth, getOne);
router.delete('/:id', auth, removeOne);
router.post('/', auth, postValid, check, createOne);
router.patch('/:id', auth, updateOne);

export default router; 