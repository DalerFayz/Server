import { Router } from "express";
import getUploads from "../controllers/uploads/getUploads.js";
import * as auth from "../utils/checkauth.js";
import multer from "multer";

const router = Router();
const storage = multer.diskStorage({
        destination: (_, __, cb) => {
            cb(null, 'uploads');
        },
        filename: (_, file, cb) => {
            cb(null, file.originalname)
        }
});
const upload = multer({storage});

router.post('/', auth, upload.single('image'), getUploads);


export default router;