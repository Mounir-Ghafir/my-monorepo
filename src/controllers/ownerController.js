const Project = require('../models/Project');
const Investment = require('../models/Investment');
const User = require('../models/User');

exports.createProject = async (req, res, next) => {
    try {
        req.body.owner = req.user.id;
        
        const { title, description, targetCapital, maxInvestPercent, initialInvest } = req.body;

        const project = await Project.create({
            title,
            description,
            targetCapital,
            maxInvestPercent: maxInvestPercent || 50,
            initialInvest: initialInvest || 0,
            currentCapital: initialInvest || 0,
            owner: req.user.id
        });

        res.status(201).json({
            success: true,
            data: project
        });
    } catch (err) {
        next(err);
    }
};

exports.getMyProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({ owner: req.user.id });

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (err) {
        next(err);
    }
};

exports.updateProject = async (req, res, next) => {
    try {
        let project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }

        if (project.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        if (project.status === 'closed') {
            return res.status(400).json({ success: false, error: 'Cannot update a closed project' });
        }

        project = await Project.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: project });
    } catch (err) {
        next(err);
    }
};

exports.deleteProject = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }

        if (project.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        await project.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};

exports.closeProject = async (req, res, next) => {
    try {
        let project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }

        if (project.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        project.status = 'closed';
        await project.save();

        res.status(200).json({ success: true, data: project });
    } catch (err) {
        next(err);
    }
};

exports.getProjectInvestors = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }

        if (project.owner.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        const investments = await Investment.find({ project: req.params.id }).populate('investor', 'name');

        const investorList = investments.map(inv => ({
            name: inv.investor.name,
            amount: inv.amount,
            percentage: (inv.amount / project.targetCapital) * 100
        }));

        res.status(200).json({
            success: true,
            count: investorList.length,
            data: investorList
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

        res.status(200).json({
            success: true,
            data: {
                investor: investor.name,
                investments: portfolio
            }
        });
    } catch (err) {
        next(err);
    }
};
