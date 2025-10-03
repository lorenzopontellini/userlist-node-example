// all’inizio del file
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// middleware auth
const basicAuth = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    return res.status(401).send('Autenticazione richiesta');
  }
  const base64Credentials = auth.split(' ')[1];
  const [username, password] = Buffer.from(base64Credentials, 'base64').toString('ascii').split(':');

  // esempio semplice: verifica fissa username e password
  if (username === 'admin' && password === 'admin') {
    next();
  } else {
    res.status(401).send('Credenziali non valide');
  }
};

// endpoint login (verifica Basic Auth)
router.get('/login', basicAuth, (req, res) => {
  res.sendStatus(200);
});

// protegge le rotte /users con auth
router.use('/users', basicAuth);

router.get('/users', userController.getAllUsers);
router.get('/users/:id', userController.getUser);
router.post('/users', userController.createUser);
router.put('/users/:id', userController.updateUser);
router.patch('/users/:id', userController.patchUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;
