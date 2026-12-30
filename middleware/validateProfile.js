function validateProfile(req, res, next) {
    const { name, email, professional_title, bio } = req.body || {};

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof professional_title !== "string" || !professional_title.trim()
    ) {
        return res.status(400).json({
            error: "Name, email and professional title are required"
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            error: "Invalid email format"
        });
    }

    if (name.length > 100 || email.length > 150 || professional_title.length > 100) {
        return res.status(400).json({
            error: "Field length exceeded"
        });
    }

    if (bio !== undefined && bio !== null && typeof bio !== "string") {
        return res.status(400).json({
            error: "Invalid bio"
        });
    }

    next();
}

module.exports = validateProfile;