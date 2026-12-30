const pool = require("../config/db");

async function getAllProfiles(title) {
    if (title) {
        const result = await pool.query(
            "SELECT * FROM profiles WHERE professional_title ILIKE $1 ORDER BY id",
            [`%${title}%`]
        );
        return result.rows;
    }

    const result = await pool.query(
        "SELECT * FROM profiles ORDER BY id"
    );
    return result.rows;
}

async function getProfileById(id) {
    const result = await pool.query(
        "SELECT * FROM profiles WHERE id = $1",
        [id]
    );
    return result.rows[0];
}

async function createProfile(name, email, professional_title, bio) {
    const result = await pool.query(
        "INSERT INTO profiles (name, email, professional_title, bio) VALUES ($1, $2, $3, $4) RETURNING *",
        [name, email, professional_title, bio]
    );
    return result.rows[0];
}

async function updateProfile(id, name, email, professional_title, bio) {
    const result = await pool.query(
        "UPDATE profiles SET name = $1, email = $2, professional_title = $3, bio = $4 WHERE id = $5 RETURNING *",
        [name, email, professional_title, bio, id]
    );
    return result.rows[0];
}

async function deleteProfile(id) {
    const result = await pool.query(
        "DELETE FROM profiles WHERE id = $1",
        [id]
    );
    return result.rowCount;
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};