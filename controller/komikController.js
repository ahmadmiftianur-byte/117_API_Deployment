
const db = require("../models");
const Komik = db.Komik;

// GET semua komik
async function getAll(req, res) {
    try {
        const komik = await Komik.findAll();
        res.status(200).json(komik);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// GET komik berdasarkan ID
async function getById(req, res) {
    try {
        const komik = await Komik.findByPk(req.params.id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan"
            });
        }

        res.status(200).json(komik);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// POST tambah komik
async function create(req, res) {
    try {
        const { title, description, author } = req.body;

        const komik = await Komik.create({
            title,
            description,
            author
        });

        res.status(201).json(komik);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// PUT ubah komik
async function update(req, res) {
    try {
        const komik = await Komik.findByPk(req.params.id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan"
            });
        }

        const { title, description, author } = req.body;

        await komik.update({
            title,
            description,
            author
        });

        res.status(200).json(komik);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE hapus komik
async function remove(req, res) {
    try {
        const komik = await Komik.findByPk(req.params.id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan"
            });
        }

        await komik.destroy();

        res.status(200).json({
            message: "Komik berhasil dihapus"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
