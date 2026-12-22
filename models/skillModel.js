const { randomUUID } = require('node:crypto');

function list(profile) {
  return profile.skills;
}

function find(profile, id) {
  return profile.skills.find((skill) => skill.id === id);
}

function create(profile, fields) {
  const skill = { id: randomUUID(), ...fields };
  profile.skills.push(skill);
  return skill;
}

function update(skill, fields) {
  return Object.assign(skill, fields);
}

function remove(profile, skill) {
  profile.skills.splice(profile.skills.indexOf(skill), 1);
}

module.exports = { list, find, create, update, remove };
