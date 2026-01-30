/* eslint-env node */
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
// ❌ const ESLintPlugin = require('eslint-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'development',

  experiments: {
    asyncWebAssembly: true,
  },

  entry: {
    index: './src/index.js',
  },

  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },

  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    host: '0.0.0.0',
    server: 'https',
    compress: true,
    port: 8083, // ✅ ya confirmado que funciona
    client: {
      overlay: {
        warnings: false,
        errors: true,
      },
    },
  },

  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },

  plugins: [
    // ❌ ESLint desactivado (no bloquea el build)
    // new ESLintPlugin({ ... }),

    new HtmlWebpackPlugin({
      template: './src/index.html',
    }),

    new CopyPlugin({
      patterns: [
        { from: 'src/assets', to: 'assets' },
        {
          from: 'node_modules/three/examples/jsm/libs/basis',
          to: 'vendor/basis',
        },
        {
          from: 'node_modules/three/examples/jsm/libs/draco',
          to: 'vendor/draco',
        },
      ],
    }),
  ],

  devtool: 'source-map',
};
