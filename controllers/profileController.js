const profiles = require("../models/profileModel");

async function getAllProfiles(req, res, next) {
    try {
        const result = await profiles.getAllProfiles(req.query.title);
        res.json(result);
    } catch (error) {
        next(error);
    }
}

async function getProfileById(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: "Invalid ID" });
        }

        const profile = await profiles.getProfileById(id);

        if (!profile) {
            return res.status(404).json({ error: "Profile not found" });
        }

        res.json(profile);
    } catch (error) {
        next(error);
    }
}

async function createProfile(req, res, next) {
    try {
        const { name, email, professional_title, bio } = req.body;

        const profile = await profiles.createProfile(
            name, email, professional_title, bio
        );

        res.status(201).json(profile);
    } catch (error) {
        next(error);
    }
}

async function updateProfile(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: "Invalid ID" });
        }

        const { name, email, professional_title, bio } = req.body;

        const profile = await profiles.updateProfile(
            id, name, email, professional_title, bio
        );

        if (!profile) {
            return res.status(404).json({ error: "Profile not found" });
        }

        res.json(profile);
    } catch (error) {
        next(error);
    }
}

async function deleteProfile(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: "Invalid ID" });
        }

        const deleted = await profiles.deleteProfile(id);

        if (!deleted) {
            return res.status(404).json({ error: "Profile not found" });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};