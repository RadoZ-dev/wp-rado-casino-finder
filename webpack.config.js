const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const path = require('path');
const FixStyleOnlyEntriesPlugin = require('webpack-fix-style-only-entries');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

const config = {
    ...defaultConfig,
    entry: {
        'css/main.min': path.resolve(__dirname, 'assets/public/src/scss/main.scss'),
        'js/main.min': path.resolve(__dirname, 'assets/public/src/js/main.js'),
        'css/main': path.resolve(__dirname, 'assets/public/src/scss/main.scss'),
        'js/main': path.resolve(__dirname, 'assets/public/src/js/main.js')
    },
    output: {
        path: path.resolve(__dirname, 'assets/public/dist'),
        filename: '[name].js'
    },
    module: {
        ...defaultConfig.module,
        rules: defaultConfig.module.rules.map(rule => {
            if (rule.test && rule.test.toString().includes('sc|sa')) {
                return {
                    ...rule,
                    use: rule.use.map(loader => {
                        if (typeof loader === 'object' && loader.loader && loader.loader.includes('sass-loader')) {
                            const currentSassOptions = loader.options?.sassOptions || {};
                            return {
                                ...loader,
                                options: {
                                    ...loader.options,
                                    api: 'modern',
                                    sassOptions: {
                                        ...currentSassOptions,
                                        style: 'expanded'
                                    }
                                }
                            };
                        }
                        return loader;
                    })
                };
            }
            return rule;
        })
    },
    optimization: {
        minimize: true,
        minimizer: [
            new TerserPlugin({
                include: /\.min\.js$/,
                extractComments: false,
                terserOptions: {
                    compress: {
                        drop_console: false,
                    },
                    format: {
                        comments: false,
                    },
                },
            }),
            new CssMinimizerPlugin({
                include: /\.min\.css$/,
                minimizerOptions: {
                    preset: [
                        'default',
                        {
                            discardComments: { removeAll: true },
                        },
                    ],
                },
            }),
        ],
    },
    plugins: [
        ...defaultConfig.plugins.filter(plugin => 
            plugin.constructor.name !== 'RtlCssPlugin'
        ),
        new FixStyleOnlyEntriesPlugin()
    ]
};

module.exports = config;
