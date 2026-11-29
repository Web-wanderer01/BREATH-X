const requestHandler = require('../backend/server');

module.exports = (req, res) => {
  return requestHandler(req, res);
};
