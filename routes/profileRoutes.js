const { Router } = require('express');
const controller = require('../controllers/profileController');
const validateFields = require('../middleware/validateFields');
const skillRoutes = require('./skillRoutes');

const router = Router();
const validateProfile = validateFields({
  name: null,
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'Enter a valid email address.',
  title: null,
  biography: null,
});

router.param('profileId', controller.load);
router.route('/')
  .get(controller.list)
  .post(validateProfile, controller.create);
router.route('/:profileId')
  .get(controller.get)
  .put(validateProfile, controller.update)
  .delete(controller.remove);
router.use('/:profileId/skills', skillRoutes);

module.exports = router;
