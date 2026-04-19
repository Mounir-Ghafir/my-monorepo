const express = require('express');
const {
    getAllInvestors,
    getAllOwners,
    getOwnerPortfolio,
    getInvestorPortfolio
} = require('../controllers/adminController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/investors', getAllInvestors);
router.get('/owners', getAllOwners);
router.get('/owners/:id/portfolio', getOwnerPortfolio);
router.get('/investors/:id/portfolio', getInvestorPortfolio);

module.exports = router;
