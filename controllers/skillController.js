const skillModel = require('../models/skillModel');
const HttpError = require('../middleware/HttpError');

function load(req, res, next, id) {
  const skill = skillModel.find(req.profile, id);
  if (!skill) {
    return next(new HttpError(404, 'SKILL_NOT_FOUND', 'The requested skill does not exist.'));
  }
  req.skill = skill;
  next();
}

function list(req, res) {
  res.json(skillModel.list(req.profile));
}

function get(req, res) {
  res.json(req.skill);
}

function create(req, res) {
  const skill = skillModel.create(req.profile, req.validatedBody);
  res.location(`${req.baseUrl}/${skill.id}`).status(201).json(skill);
}

function update(req, res) {
  res.json(skillModel.update(req.skill, req.validatedBody));
}

function remove(req, res) {
  skillModel.remove(req.profile, req.skill);
  res.status(204).end();
}

module.exports = { load, list, get, create, update, remove };
