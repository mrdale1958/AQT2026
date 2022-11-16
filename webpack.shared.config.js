// ./webpack.shared.config.js

module.exports = {
    mode: process.env.NODE_ENV === 'production' // [A]
        ? 'production' 
        : 'development',

    module: {
        rules: [
            { // [B]
                test: /\.jsx?$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader?cacheDirectory=true',
                }},{
                test: /\.json$/,
                use: {
                    loader: 'json-loader'
                    }
                }
                //,
                //options: {
                //    presets: ['@babel/react', '@babel/env'],
                //    plugins: ['@babel/proposal-class-properties']
                //  }
        ],
    },

    resolve: {
        extensions: ['.js',  '.less'], // [C]
    },
};