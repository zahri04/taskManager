import { Router } from "express";
import * as controller from "../controllers/task.controller.js"

const router = Router();

router.post('/', controller.create);
router.put('/:id', controller.replace);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);
export default router;