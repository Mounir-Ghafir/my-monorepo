const express = require('express');
const {
    getOpenProjects,
    getProject,
    investInProject,
    getMyInvestments,
    addBalance
} = require('../controllers/investorController');

const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validator');
const { investSchema, addBalanceSchema } = require('../validation/investorValidation');

const router = express.Router();

router.use(protect);
router.use(authorize('investor', 'admin'));

router.get('/projects', getOpenProjects);
router.get('/projects/:id', getProject);
router.post('/projects/:id/invest', validate(investSchema), investInProject);
router.get('/investments/my', getMyInvestments);
router.patch('/balance', validate(addBalanceSchema), addBalance);

module.exports = router;
