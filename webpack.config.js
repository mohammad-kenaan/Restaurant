const HtmlWebpackPlugin = require("html-webpack-plugin");
const { type } = require("os");
const path = require("path");

module.exports = {
  devtool: "eval-source-map",
  devServer: {
    watchFiles: ["./src/*.html"],
    hot:true,
    static: './dist',
  },
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
  ],
  module: {
    rules: [
      { test: /\.css$/i, use: ["style-loader", "css-loader"] },
      { test: /\.html$/i, loader: "html-loader" },
      { test: /\.(webp|png|jpg)$/i, type: "asset/resource" },
      { test: /\.(woff|woff2)$/i, type: "asset/resource" }
    ]
  },
}