const State = require('../models/state');

// exports.getState = async (req, res, next) => {
//     const { nom, fleur } = req.body;
//     if (!nom || !fleur) {
//         return res.status(400).json({ error: 'Le nom et la fleur de la carte sont requis' });
//     }
//     try {
//         const state = await State.getState(nom, fleur);
//         res.json(state);
//     } catch (error) {
//         next(error);
//     }
// };

exports.getCards = async (req, res, next) => {
    try {
        const state = await State.getCards();
        res.json(state);
    } catch (error) {
        next(error);
    }
};

exports.findState = async (req, res, next) => {
    try {
        const states = await State.findState();
        res.json(states);
    } catch (error) {
        next(error);
    }
};

exports.changeState = async (req, res, next) => {
    const { nom, fleur, etat } = req.body;
    if (!nom || !fleur || !etat) {
        return res.status(400).json({ error: "Le nom, la fleur et l'état de la carte sont requis" });
    }
    try {
        await State.changeState(nom, fleur, etat);
        res.status(200).json({ message: "L'état de la carte a été changé avec succès" });
    } catch (error) {
        next(error);
    }
};

exports.resetState = async (req, res, next) => {
    try {
        await State.resetState();
        res.status(200).json({ message: "L'état des cartes a été réinitialisé avec succès" });
    } catch (error) {
        next(error);
    }
};

exports.correctCard = async (req, res, next) => {
    const { id } = req.body;
    if (!id ) {
        return res.status(400).json({ error: "L'ID de la carte est requis" });
    }
    try {
        await State.correctCard(id);
        res.status(200).json({ message: "L'état de la carte a été corrigé avec succès" });
    } catch (error) {
        next(error);
    }
};