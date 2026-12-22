const profileModel = require('../models/profileModel');
const HttpError = require('../middleware/HttpError');

function load(req, res, next, id) {
  const profile = profileModel.find(id);
  if (!profile) {
    return next(new HttpError(404, 'PROFILE_NOT_FOUND', 'The requested profile does not exist.'));
  }
  req.profile = profile;
  next();
}

function list(req, res) {
  res.json(profileModel.list());
}

function get(req, res) {
  res.json(req.profile);
}

function create(req, res) {
  const profile = profileModel.create(req.validatedBody);
  res.location(`/api/profiles/${profile.id}`).status(201).json(profile);
}

function update(req, res) {
  res.json(profileModel.update(req.profile, req.validatedBody));
}

function remove(req, res) {
  profileModel.remove(req.profile);
  res.status(204).end();
}

module.exports = { load, list, get, create, update, remove };
