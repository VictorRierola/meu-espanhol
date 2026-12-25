const path = require("path");
module.exports = { content: [path.join(__dirname, "src/**/*.{js,jsx,html}").replace(/\\/g, "/")], theme: { extend: {} }, plugins: [] };
