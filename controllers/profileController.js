const profiles = require("../models/profileModel");

function getAllProfiles(req, res) {
    res.json(profiles);
}

function getProfileById(req, res) {
    const id = Number(req.params.id);
    const profile = profiles.find(p => p.id === id);

    if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
    }

    res.json(profile);
}

let nextId = Math.max(0, ...profiles.map(p => p.id)) + 1;

function createProfile(req, res) {
    const profile = {
        id: nextId++,
        name: req.body.name,
        email: req.body.email,
        title: req.body.title,
        biography: req.body.biography
    };

    profiles.push(profile);
    res.status(201).json(profile);
}

function updateProfile(req, res) {
    const id = Number(req.params.id);
    const profile = profiles.find(p => p.id === id);

    if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
    }

    profile.name = req.body.name;
    profile.email = req.body.email;
    profile.title = req.body.title;
    profile.biography = req.body.biography;

    res.json(profile);
}

function deleteProfile(req, res) {
    const id = Number(req.params.id);
    const index = profiles.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Profile not found" });
    }

    profiles.splice(index, 1);
    res.json({ message: "Profile deleted" });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};