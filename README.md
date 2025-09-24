cocktail-club-website/
├── src/
│   ├── js/
│   │   └── main.js                # 整合後的主要 JavaScript 檔案
│   ├── scss/ (沒有這個文件夾)
│   │   ├── main.scss              # 主要樣式檔 
│   │   └── components/            # 樣式組件
│   │       ├── _header.scss
│   │       ├── _hero.scss
│   │       ├── _committee-history.scss
│   │       └── _animations.scss
│   ├── pages/
│   │   ├── index.html             # 首頁
│   │   ├── committee-history.html # 新增：歷屆幹部頁面
│   │   └── inner-page.html        # 內頁模板
│   └── assets/
│       ├── img/                   # 圖片資源
│       └── vendor/               # 第三方資源
├── dist/                          # 建置輸出目錄
├── webpack.config.js              # Webpack 配置
└── package.json                   # 專案配置