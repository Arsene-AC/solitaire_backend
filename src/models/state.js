const pool = require('../config/db');

const State = {
    // // Obtenir l'Etat de la carte
    // getState: async (nom, fleur) => {
    //     const [results] = await pool.query('SELECT etat_carte FROM carte WHERE nom_carte = ? AND fleur_carte = ?', [nom, fleur]);
    //     return results;
    // },

    // Trouver l'Etat de la carte
    findState: async () => {
        const [results] = await pool.query('SELECT etat_carte FROM carte');
        return results;
    },

    // Obtenir les cartes à corriger
    getCards: async () => {
        const [results] = await pool.query("SELECT id, nom_carte, fleur_carte FROM carte WHERE etat_carte = 'Ouvert' OR etat_carte = 'Pioche'");
        return results;
    },

    // Changer l'Etat de la carte
    changeState: async (nom, fleur, etat) => {
        await pool.query('UPDATE carte SET etat_carte = ? WHERE nom_carte = ? AND fleur_carte = ?', [etat, nom, fleur]);
    },

    // Reinitialiser l'Etat de toutes les cartes
    resetState: async () => {
        await pool.query("UPDATE carte SET etat_carte = 'Cache'");
    },

    // Corriger l'Etat de la carte
    correctCard: async (id) => {
        await pool.query("UPDATE carte SET etat_carte = 'Cache' WHERE id = ?", [id]);
    },   
};

module.exports = State;