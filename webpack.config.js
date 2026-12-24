// Webpack Config File

const path = require("path");

module.exports = {
    mode: "production",
    entry: "./src/index.js",
    target: "node",
    optimization: { 
        minimize: false 
    },
    output: {
        filename: "bundle.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },
};
