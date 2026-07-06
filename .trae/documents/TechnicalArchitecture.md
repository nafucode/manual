# 电梯项目海报生成器 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A["用户浏览器"] --> B["React + Vite SPA"]
    B --> C["表单状态 (Zustand / useState)"]
    B --> D["海报预览组件 (React)"]
    B --> E["图片上传 (URL.createObjectURL)"]
    B --> F["导出模块 (html-to-image)"]
    C --> G["localStorage 本地缓存"]
    F --> H["浏览器下载 PNG"]

    subgraph "前端层 (纯静态)"
        B
        C
        D
        E
        F
    end

    subgraph "浏览器存储层"
        G
    end
```

产品为纯前端静态单页应用（SPA），无后端服务，无数据库，可直接部署到 Vercel/Netlify/GitHub Pages。所有数据处理均在浏览器本地完成，图片使用 `URL.createObjectURL` 生成临时预览地址，不上传服务器。

## 2. 技术描述
- **前端框架**：React@18 + TypeScript + Vite@5
- **样式方案**：Tailwind CSS@3
- **初始化工具**：vite-init（`npm create vite@latest . -- --template react-ts`）
- **状态管理**：React 内置 `useState` + `useReducer`（数据结构简单，无需引入 Zustand）
- **图标库**：lucide-react
- **图片导出库**：html-to-image（比 html2canvas 对现代 CSS 支持更好，输出更清晰）
- **字体**：通过 Google Fonts / 本地字体加载 `Space Grotesk`、`Inter`、`JetBrains Mono`
- **本地缓存**：浏览器原生 localStorage
- **后端**：无
- **数据库**：无（如需保存历史，仅使用 localStorage）
- **部署**：Vercel（Vite 默认输出 `dist/` 目录，Vercel 自动识别构建）

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 海报编辑器主页面（唯一页面） |

## 4. API 定义
本项目为纯前端应用，不涉及后端 API。

### 4.1 前端核心数据模型（TypeScript 类型定义）

```typescript
// 项目数据模型
interface ProjectData {
  // 基本信息
  projectName: string;         // 项目名称
  country: string;             // 国家/地区
  countryCode?: string;        // ISO 国家代码，用于显示国旗
  usage: string;               // 用途：住宅/商业/酒店/医院/办公/交通枢纽等
  year?: string;               // 竣工年份

  // 电梯参数
  units: number;               // 电梯台数
  load: number;                // 载重 (kg)
  speed: number;               // 速度 (m/s)
  floors?: number;             // 层站数
  driveType?: string;          // 驱动方式（可选，如 无齿轮永磁同步）
  controlType?: string;        // 控制方式（可选，如 智能群控）

  // 特点描述
  description: string;         // 多行文本描述
  features: string[];          // 特点标签数组（如 ["静音", "节能", "高速"]）

  // 图片
  mainImage?: string;          // 主图 dataURL / objectURL
  subImages: string[];         // 辅图 dataURL / objectURL 数组，最多 3 张

  // 主题
  theme: 'dark' | 'light';     // 海报主题
}
```

### 4.2 关键前端方法

```typescript
// 状态操作
setField<K extends keyof ProjectData>(key: K, value: ProjectData[K]): void

// 图片操作
handleUpload(file: File, target: 'main' | 'sub'): Promise<void>
removeImage(target: 'main' | 'sub', index?: number): void

// 导出海报
exportPoster(node: HTMLElement, filename: string): Promise<void>
// 内部实现：使用 html-to-image 的 toPng() 方法，
// 传入 pixelRatio: 2 保证高清，backgroundColor 与主题匹配

// 本地缓存
saveToStorage(data: ProjectData): void
loadFromStorage(): ProjectData | null
resetAll(): void
```

## 5. 服务器架构图
本项目为纯前端静态站点，无服务器架构。构建产物为静态 HTML/JS/CSS，部署至 Vercel CDN 直接分发。

## 6. 数据模型
本项目无数据库。数据仅存于内存（React state）与浏览器 localStorage。数据结构见第 4.1 节 `ProjectData`。

### 6.1 localStorage 存储键约定
| Key | 值类型 | 说明 |
|-----|--------|------|
| `elevator_poster_data_v1` | JSON string | 序列化后的 `ProjectData`（不含图片 blob，仅存 dataURL 或图片元数据） |

## 7. 部署到 Vercel 说明
1. 项目根目录包含 `package.json` 与 `vite.config.ts`
2. 在 Vercel Dashboard 导入 GitHub 仓库
3. Framework Preset 选 **Vite**（自动识别）
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. 无需任何环境变量，无需后端函数
