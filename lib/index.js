const greet = name => `Hello, ${String(name).trim().replace(/\s+/g, ' ')}!`

module.exports = { greet }
