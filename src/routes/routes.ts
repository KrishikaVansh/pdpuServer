
import express from 'express';
import authorize from '../middlewares/middleware.js';

import { getAuthStatus } from '../controllers/authController.js';
import { getDbStatus } from '../controllers/dbController.js';
import { getStorageStatus } from '../controllers/storageController.js';

const router = express.Router();

router.get('/auth', authorize('auth'), getAuthStatus);

router.get('/DB', authorize('DB'), getDbStatus);

router.get('/storage', authorize('storage'), getStorageStatus);

export default router;