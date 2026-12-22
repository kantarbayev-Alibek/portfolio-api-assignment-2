const { Router } = require('express');
const controller = require('../controllers/skillController');
const validateFields = require('../middleware/validateFields');

const router = Router();
const validateSkill = validateFields({ name: null });

router.param('skillId', controller.load);
router.route('/')
  .get(controller.list)
  .post(validateSkill, controller.create);
router.route('/:skillId')
  .get(controller.get)
  .put(validateSkill, controller.update)
  .delete(controller.remove);

module.exports = router;
