const express = require('express')
const router = express.Router()
const {protect} = require('../middleware/authMiddleware')

// GET /api/data/me
// Esta rota SÓ PODE ser acessada por usuários autenticados com JWT válidos
router.get('/me', protect, (req, res) => {
    // graças ao middleware 'protect', temos acesso ao usuário autenticado em 'req.user'
    res.status(200).json({
        msg: `Olá ${req.user.email}! Estes são seus dados protegidos`, 
        id: req.user._id,
        email: req.user.email
    })
})

module.exports = router