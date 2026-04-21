# Academic Web Project

## 项目介绍
该项目是一个学术网页应用，旨在提供一个平台，用于展示研究成果、数据集和预测系统。用户可以通过该网页了解项目的背景、框架、研究方法以及如何使用预测系统。

## 项目结构
```
academic-web-project
├── backend
│   ├── app.py                # 后端应用的入口点
│   ├── models
│   │   └── predictor.py      # 封装预测模型的代码
│   ├── routes
│   │   └── predict.py        # 定义预测相关的路由
│   └── requirements.txt      # 项目所需的Python依赖库
├── frontend
│   ├── public
│   │   └── index.html        # 前端应用的主HTML文件
│   └── src
│       ├── components
│       │   ├── AboutProject.jsx        # 项目介绍组件
│       │   ├── Framework.jsx           # 项目框架和研究方法组件
│       │   ├── Dataset.jsx             # 数据集组件
│       │   ├── PredictionSystem.jsx     # 预测系统组件
│       │   └── ContactUs.jsx           # 联系我们组件
│       ├── App.jsx                     # 前端应用的主组件
│       └── index.js                    # 前端应用的入口点
└── README.md
```

## 使用方法
1. **后端**：
   - 进入 `backend` 目录，安装依赖：
     ```
     pip install -r requirements.txt
     ```
   - 启动后端应用：
     ```
     python web_api.py
     ```

2. **前端**：
   - 进入 `frontend` 目录，安装依赖：
     ```
     npm install
     ```
   - 启动前端应用：
     ```
     npm start
     ```

## 联系我们
如有任何问题或建议，请通过以下方式联系我们：
- 邮箱: example@example.com
- 电话: 123-456-7890

感谢您的关注与支持！
