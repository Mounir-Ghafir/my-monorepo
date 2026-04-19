const express = require('express');
const {
    createProject,
    getMyProjects,
    updateProject,
    deleteProject,
    getProjectInvestors,
    closeProject,
    getInvestorPortfolio
} = require('../controllers/ownerController');

const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validator');
const { createProjectSchema, updateProjectSchema } = require('../validation/projectValidation');

const router = express.Router();

router.use(protect);
router.use(authorize('owner', 'admin'));

router.post('/projects', validate(createProjectSchema), createProject);
router.get('/projects/my', getMyProjects);
router.route('/projects/:id')
    .patch(validate(updateProjectSchema), updateProject)
    .delete(deleteProject);

router.patch('/projects/:id/close', closeProject);
router.get('/projects/:id/investors', getProjectInvestors);
router.get('/investors/:id/portfolio', getInvestorPortfolio);

module.exports = router;
