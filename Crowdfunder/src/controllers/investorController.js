const Project = require('../models/Project');
const Investment = require('../models/Investment');
const User = require('../models/User');

exports.getOpenProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({ status: 'open' });

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (err) {
        next(err);
    }
};

exports.getProject = async (req, res, next) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }

        res.status(200).json({ success: true, data: project });
    } catch (err) {
        next(err);
    }
};

exports.investInProject = async (req, res, next) => {
    try {
        const { amount } = req.body;
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ success: false, error: 'Project not found' });
        }

        if (project.status !== 'open') {
            return res.status(400).json({ success: false, error: 'Project is closed for investments' });
        }

        const remainingCapital = project.targetCapital - project.currentCapital;
        if (amount > remainingCapital) {
            return res.status(400).json({ success: false, error: `Investment exceeds remaining capital (${remainingCapital})` });
        }

        const userInvestments = await Investment.find({
            investor: req.user.id,
            project: req.params.id
        });

        const totalUserInvested = userInvestments.reduce((sum, inv) => sum + inv.amount, 0);
        const maxAllowed = (project.maxInvestPercent / 100) * project.targetCapital;

        if (totalUserInvested + amount > maxAllowed) {
            return res.status(400).json({ 
                success: false, 
                error: `Total investment by you in this project cannot exceed ${project.maxInvestPercent}% of target capital (${maxAllowed})` 
            });
        }

        const user = await User.findById(req.user.id);
        if (user.balance < amount) {
            return res.status(400).json({ success: false, error: 'Insufficient balance' });
        }

        const investment = await Investment.create({
            investor: req.user.id,
            project: req.params.id,
            amount,
            percentage: (amount / project.targetCapital) * 100
        });

        project.currentCapital += amount;

        if (project.currentCapital >= project.targetCapital) {
            project.status = 'closed';
        }
        await project.save();

        user.balance -= amount;
        await user.save();

        res.status(201).json({
            success: true,
            data: investment
        });
    } catch (err) {
        next(err);
    }
};

exports.getMyInvestments = async (req, res, next) => {
    try {
        const investments = await Investment.find({ investor: req.user.id }).populate('project', 'title targetCapital status');

        const myPortfolio = investments.map(inv => ({
            id: inv._id,
            project: inv.project.title,
            targetCapital: inv.project.targetCapital,
            status: inv.project.status,
            amount: inv.amount,
            percentage: (inv.amount / inv.project.targetCapital) * 100
        }));

        res.status(200).json({
            success: true,
            count: myPortfolio.length,
            data: myPortfolio
        });
    } catch (err) {
        next(err);
    }
};

exports.addBalance = async (req, res, next) => {
    try {
        const { amount } = req.body;
        if (!amount || amount <= 0) {
            return res.status(400).json({ success: false, error: 'Please provide a valid amount' });
        }

        const user = await User.findById(req.user.id);
        user.balance += amount;
        await user.save();

        res.status(200).json({
            success: true,
            data: { balance: user.balance }
        });
    } catch (err) {
        next(err);
    }
};
