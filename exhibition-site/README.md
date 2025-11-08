# Exhibition Schedule Website

## 项目简介
本项目是一个展会日历排期网站，旨在提供展会信息的展示、查询和管理功能。用户可以通过该网站查看各类展会的详细信息，包括时间、地点、类型等。

## 技术栈
- **后端**: Spring Boot, Maven
- **前端**: React, TypeScript, Vite
- **数据库**: MySQL (或其他关系型数据库)
- **容器化**: Docker, Docker Compose

## 项目结构
```
exhibition-site
├── backend                # 后端服务
│   ├── pom.xml           # Maven 配置文件
│   ├── src               # 源代码
│   │   ├── main          # 主代码目录
│   │   │   ├── java      # Java 源代码
│   │   │   │   └── com
│   │   │   │       └── example
│   │   │   │           └── exhibition
│   │   │   │               ├── ExhibitionApplication.java
│   │   │   │               ├── controller
│   │   │   │               │   └── ExhibitionController.java
│   │   │   │               ├── service
│   │   │   │               │   └── ExhibitionService.java
│   │   │   │               ├── model
│   │   │   │               │   └── Exhibition.java
│   │   │   │               └── repository
│   │   │   │                   └── ExhibitionRepository.java
│   │   │   └── resources   # 资源文件
│   │   │       ├── application.yml
│   │   │       └── db
│   │   │           └── schema.sql
│   └── Dockerfile         # Dockerfile
├── frontend               # 前端应用
│   ├── package.json       # 前端配置文件
│   ├── tsconfig.json      # TypeScript 配置文件
│   ├── vite.config.ts     # Vite 配置文件
│   ├── public             # 公共资源
│   │   └── index.html     # 主 HTML 文件
│   └── src                # 前端源代码
│       ├── main.tsx       # 应用入口文件
│       ├── App.tsx        # 主组件
│       ├── pages          # 页面组件
│       │   ├── Home.tsx
│       │   ├── ExhibitionList.tsx
│       │   └── ExhibitionDetail.tsx
│       ├── components      # 组件
│       │   ├── Header.tsx
│       │   ├── Footer.tsx
│       │   ├── CalendarView.tsx
│       │   └── ExhibitionCard.tsx
│       ├── services        # 服务
│       │   └── api.ts
│       ├── hooks           # 自定义 Hook
│       │   └── useFetch.ts
│       └── styles          # 样式
│           └── main.css
├── docker-compose.yml     # Docker Compose 配置
├── .gitignore             # Git 忽略文件
└── README.md              # 项目文档
```

## 安装与运行
1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd exhibition-site
   ```

2. **构建后端**
   ```bash
   cd backend
   mvn clean install
   ```

3. **构建前端**
   ```bash
   cd frontend
   npm install
   ```

4. **启动服务**
   使用 Docker Compose 启动前后端服务：
   ```bash
   docker-compose up
   ```

## 功能特性
- 展会信息展示
- 展会列表和详细信息查询
- 日历视图展示展会时间
- 响应式设计，适配不同设备

## 贡献
欢迎提交问题和贡献代码！请遵循项目的贡献指南。

## 许可证
本项目采用 MIT 许可证，详细信息请查看 LICENSE 文件。