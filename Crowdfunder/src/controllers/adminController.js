const User = require('../models/User');
const Project = require('../models/Project');
const Investment = require('../models/Investment');

exports.getAllInvestors = async (req, res, next) => {
    try {
        const investors = await User.find({ role: 'investor' });
        res.status(200).json({ success: true, count: investors.length, data: investors });
    } catch (err) {
        next(err);
    }
};

exports.getAllOwners = async (req, res, next) => {
    try {
        const owners = await User.find({ role: 'owner' });
        res.status(200).json({ success: true, count: owners.length, data: owners });
    } catch (err) {
        next(err);
    }
};

exports.getOwnerPortfolio = async (req, res, next) => {
    try {
        const owner = await User.findById(req.params.id);
        if (!owner || owner.role !== 'owner') {
            return res.status(404).json({ success: false, error: 'Owner not found' });
        }

        const projects = await Project.find({ owner: req.params.id });

        const portfolio = projects.map(proj => ({
            id: proj._id,
            title: proj.title,
            targetCapital: proj.targetCapital,
            currentCapital: proj.currentCapital,
            status: proj.status,
            raisedPercentage: (proj.currentCapital / proj.targetCapital) * 100
        }));

        const totalRaised = projects.reduce((sum, proj) => sum + proj.currentCapital, 0);

        res.status(200).json({
            success: true,
            data: {
                owner: owner.name,
                totalProjects: projects.length,
                totalRaised,
                projects: portfolio
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.getInvestorPortfolio = async (req, res, next) => {
    try {
        const investor = await User.findById(req.params.id);
        if (!investor || investor.role !== 'investor') {
            return res.status(404).json({ success: false, error: 'Investor not found' });
        }

        const investments = await Investment.find({ investor: req.params.id }).populate('project', 'title targetCapital');

        const portfolio = investments.map(inv => ({
            project: inv.project.title,
            amount: inv.amount,
            percentage: (inv.amount / inv.project.targetCapital) * 100
        }));

        const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);

        res.status(200).json({
            success: true,
            data: {
                investor: investor.name,
                totalInvested,
                investments: portfolio
            }
        });
    } catch (err) {
        next(err);
    }
};
