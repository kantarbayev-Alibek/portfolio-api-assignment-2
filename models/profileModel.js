const { randomUUID } = require('node:crypto');

const profiles = [];

function list() {
  return profiles;
}

function find(id) {
  return profiles.find((profile) => profile.id === id);
}

function create(fields) {
  const profile = { id: randomUUID(), ...fields, skills: [] };
  profiles.push(profile);
  return profile;
}

function update(profile, fields) {
  return Object.assign(profile, fields);
}

function remove(profile) {
  profiles.splice(profiles.indexOf(profile), 1);
}

module.exports = { list, find, create, update, remove };
