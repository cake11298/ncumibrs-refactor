const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: './src/js/main.js',
    
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? 'js/[name].[contenthash].js' : 'js/[name].js',
      clean: true
    },

    devServer: {
      static: {
        directory: path.join(__dirname, 'dist'),
      },
      port: 3000,
      open: true,
      hot: true,
      liveReload: true
    },

    module: {
      rules: [
        // CSS 文件處理
        {
          test: /\.css$/i,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader'
          ],
        },
        
        // 圖片文件處理
        {
          test: /\.(png|jpe?g|gif|svg|ico)$/i,
          type: 'asset',
          parser: {
            dataUrlCondition: {
              maxSize: 8 * 1024 // 8kb
            }
          },
          generator: {
            filename: 'assets/img/[name].[hash][ext]'
          }
        },
        
        // 字體文件處理
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'assets/fonts/[name].[hash][ext]'
          }
        }
      ]
    },

    plugins: [
      new CleanWebpackPlugin(),
      
      // 處理主頁面
      new HtmlWebpackPlugin({
        template: './src/pages/index.html',
        filename: 'index.html',
        inject: 'body'
      }),
      
      // 處理內頁
      new HtmlWebpackPlugin({
        template: './src/pages/inner-page.html',
        filename: 'inner-page.html',
        inject: 'body'
      }),
      
      // 如果你有歷屆幹部頁面，取消註釋下面的代碼
      // new HtmlWebpackPlugin({
      //   template: './src/pages/committee-history.html',
      //   filename: 'committee-history.html',
      //   inject: 'body'
      // }),
      
      // 複製靜態資源
      new CopyWebpackPlugin({
        patterns: [
          {
            from: 'src/assets',
            to: 'assets',
            globOptions: {
              ignore: ['**/.DS_Store']
            }
          }
        ]
      }),
      
      // 生產環境下提取 CSS
      ...(isProduction ? [
        new MiniCssExtractPlugin({
          filename: 'css/[name].[contenthash].css'
        })
      ] : [])
    ],

    optimization: {
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          }
        }
      }
    },

    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    }
  };
};