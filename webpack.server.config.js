// ./webpack.server.config.js

const path = require('path');
const webpackNodeExternals = require('webpack-node-externals');
const { merge } = require('webpack-merge');
const sharedConfig = {}; //require('./webpack.shared.config.js');

let config = {
    target: 'node', // [A]

    entry: './src/server/server.js', // [B]

    output: { // [C]
        path: path.join(__dirname, './build/server'), 
        filename: 'bundle.js',
    },
    externalsPresets: { node: true }, // in order to ignore built-in modules like path, fs, etc.
    externals: 
      [webpackNodeExternals()] // [D]
    ,
    mode: 'development',
    module: {
        rules: [{
            test: /\.(css|less)$/, // [E]
            use: [
                {
                    loader: 'css-loader',
                    options: {
                        modules: {
                            exportOnlyLocals: true,
                            exportLocalsConvention: 'camelCase',
                            localIdentName: '[local]_[hash:base64:5]'
                        },
                    }
                },
            ]
        }],
    },
};

module.exports = merge(sharedConfig, config); // [F]
