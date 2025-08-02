import { body } from "express-validator"

export const signUpValid =  [
    body('email', 'emailing').isEmail(),
    body('password', 'passing'),
    body('fullName', 'naming'),
];

export const signInValid = [
    body('email', 'type the correct email').isEmail(),
    body('password', 'type the correct password').isLength({min: 5})
]

export const postValid = [
    body('title', 'type the correct title').isLength({min: 3}),
    body('text', 'type the correct text').isLength({min: 5}),
    body('tags', 'type the normal tag').optional().isArray(),
    body('imageUrl', 'type the correct link to the image').optional().isString(),
];