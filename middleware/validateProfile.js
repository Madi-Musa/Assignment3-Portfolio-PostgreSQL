function validateProfile(req, res, next) {
    const { name, email, title, biography } = req.body || {};

    if (!name || !email || !title || !biography) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    next();
}

module.exports = validateProfile;