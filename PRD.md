# 产品需求文档 (PRD): Sonder

## 1. 产品概述 (Overview)
*   **产品名称**: Sonder
*   **核心理念**: "Sonder" —— 意识到每一个随机路人都在过着和你一样生动而复杂的生活。
*   **产品形态**: 沉浸式匿名树洞 Web 应用。
*   **核心功能**: 用户可以将心事装进“漂流瓶”投入虚拟海洋，也可以捞起他人的瓶子进行非语言的情感回应（点赞/拥抱/亮灯）。
*   **目标用户**: 寻求情感宣泄、孤独感强烈、喜爱极简美学与白噪音的用户。

---

## 2. 设计与视觉风格 (Design & Aesthetics)
设计师需严格遵循以下风格以还原视频中的沉浸感。

### 2.1 情绪板 (Mood Board)
*   **关键词**: 深海、静谧、孤独、微光、治愈、极简。
*   **背景**: 动态的深海模拟。需要有微小的粒子浮动（类似浮游生物或星尘），营造出水下或夜空的深邃感。

### 2.2 配色方案 (Color Palette)
*   **主背景色**: 深午夜蓝 (接近 `#0B1026` 到 `#050814` 的渐变)。
*   **强调色 (文字/图标)**: 柔和的银白色/月光白 (`#E0E0E0`)，带有轻微的透明度。
*   **交互高亮**:
    *   按钮悬停: 略微提亮背景或增加外发光。
    *   情绪标签色: 极低饱和度的彩色（如暗淡的粉色、蓝色、橙色）。

### 2.3 排版 (Typography)
*   **标题字体 (Sonder)**: 经典衬线体 (Serif)，类似 *Playfair Display* 或 *Didot*。高雅、纤细。
*   **正文/UI字体**: 干净的无衬线体 (Sans-serif)，类似 *Roboto* 或 *Lato*。易读性强。

---

## 3. 功能模块详解 (Functional Requirements)

### 3.1 引导页 (Landing / Intro)
*   **界面元素**:
    *   **中心标题**: 大号衬线体 "SONDER"。
    *   **副标题 (Quote)**: *"The realization that each random passerby is living a life as vivid and complex as your own."*
    *   **入口按钮**: 幽灵按钮 (Ghost Button)，文案 "ENTER THE OCEAN"。悬停时有微弱发光或背景填色动画。
    *   **底部文案**: 小字居中 "ANONYMITY • EMPATHY • CONNECTION"。
    *   **音效开关**: 右上角常驻喇叭图标，默认开启背景白噪音（海浪声/深海低频）。
    *   **背景动画**：一个缓慢旋转的点状 3D Globe，代表地球。
*   **交互**: 点击按钮后，淡入过渡到主界面。

### 3.2 主界面 (The Ocean View)
*   **视觉表现**:
    *   全屏深海背景。
    *   **漂浮物**: 画面中漂浮着许多微小的漂流瓶图标，代表已发布的消息。它们应该有轻微的呼吸动效和随机的漂浮轨迹。
*   **顶部信息**:
    *   标题: "THE DRIFT" (大写，衬线体)。
    *   计数器: "1,240 SOULS DRIFTED TODAY" (数字动态增长)。
*   **底部操作栏**:
    *   两个圆形大按钮，图标风格极简线条化。
    *   左侧按钮: **RELEASE** (图标：笔/羽毛) —— 发布消息。
    *   右侧按钮: **PICK UP** (图标：波浪/打捞) —— 获取消息。
*   **音效控制**: 右上角常驻。

### 3.3 功能：捞瓶子 (Pick Up)
*   **交互逻辑**: 点击 "PICK UP" 按钮 -> 随机从数据库调取一条陌生人的消息 -> 弹出模态框 (Modal)。
*   **阅读卡片 (Modal) 样式**:
    *   深色半透明玻璃拟态背景 (Dark Glassmorphism)。
    *   **头部**: 左侧显示位置 (如 "BERLIN, GERMANY")，右侧显示情绪胶囊标签 (如 "MELANCHOLY", "HOPEFUL")。
    *   **正文**: 消息内容。字体较大，居中或左对齐。
    *   **底部**: 发布时间 (如 "Drifting for 12h ago")。
*   **互动反馈 (Reactions)**:
    *   卡片底部设有三个图标按钮。
    *   **爱心 (Heart)**: 代表 "Warmth" (温暖)。
    *   **拥抱 (Hug/Bear)**: 代表 "Virtual Hug" (拥抱)。
    *   **太阳 (Sun/Light)**: 代表 "Ray of Light" (光芒/希望)。
*   **点击反馈**:
    *   点击任意图标，图标高亮/变色。
    *   底部出现 Toast 提示 (例如: *"Sent a virtual hug."*)。
    *   用户不能回复文字（保持匿名和低压力）。
    *   点击卡片外的区域或右上角关闭按钮，返回主界面。

### 3.4 功能：扔瓶子 (Release)
*   **交互逻辑**: 点击 "RELEASE" 按钮 -> 弹出输入模态框。
*   **输入卡片样式**:
    *   **标题**: "CAST A BOTTLE"。
    *   **副标题**: "YOUR WORDS WILL DRIFT ANONYMOUSLY." (你的文字将匿名漂流)。
    *   **输入框**: 多行文本域，无边框，背景透明。Placeholder: *"Write what weighs on your heart..."* (写下你心中的重担...)。
    *   **情绪选择**: 必须选择一个情绪标签 (Button Group)。
        *   选项: Hopeful, Melancholy, Grateful, Anxious。
        *   选中后按钮高亮。
    *   **提交按钮**: "RELEASE INTO THE OCEAN"。
*   **发布反馈**:
    *   点击发布后，模态框关闭。
    *   底部 Toast 提示: *"Your bottle has been cast into the deep."*
    *   视觉上可以在海洋中新增一个漂浮的瓶子图标。

---

## 4. 文案清单 (Copywriting Strategy)
请开发人员直接复制以下文案，区分大小写。

| 位置 | 英文原文 | 中文备注 (仅供参考) |
| :--- | :--- | :--- |
| **Intro Title** | SONDER | 标题 |
| **Intro Quote** | "The realization that each random passerby is living a life as vivid and complex as your own." | 引导页名言 |
| **Intro Button** | ENTER THE OCEAN | 进入按钮 |
| **Footer** | ANONYMITY • EMPATHY • CONNECTION | 底部核心词 |
| **Main Header** | THE DRIFT | 主页标题 |
| **Counter** | [Number] SOULS DRIFTED TODAY | 计数器 |
| **Action Left** | RELEASE | 发布 |
| **Action Right** | PICK UP | 捞取 |
| **Input Title** | CAST A BOTTLE | 扔瓶子标题 |
| **Input Sub** | YOUR WORDS WILL DRIFT ANONYMOUSLY. | 匿名提示 |
| **Placeholder** | Write what weighs on your heart... | 输入框占位符 |
| **Input Button** | RELEASE INTO THE OCEAN | 扔进大海按钮 |
| **Success Toast** | Your bottle has been cast into the deep. | 发布成功提示 |
| **Mood Tags** | Hopeful, Melancholy, Grateful, Anxious | 情绪标签 |
| **Reaction 1** | Sent warmth to the stranger. | 发送温暖反馈 |
| **Reaction 2** | Sent a virtual hug. | 发送拥抱反馈 |
| **Reaction 3** | Sent a ray of light. | 发送亮光反馈 |

---

## 5. 技术实现要点 (Technical Specifications)

### 5.1 前端 (Frontend)
*   **动画 (Animation)**: 整个应用的核心。
    *   使用 `Three.js` 或 `Canvas` API 实现背景的粒子流和“海洋”效果。
    *   文字和模态框的出现需要使用 `Fade-in` 和 `Slide-up` 的缓动效果 (Ease-in-out)，节奏要慢，符合“深海”的阻力感。
*   **地理位置 (Geolocation)**:
    *   在发布消息时，通过 IP 地址获取用户的大致位置 (City, Country)，用于在阅读卡片上显示 (如 "SEOUL, KOREA")。若获取失败，可显示 "SOMEWHERE IN THE DEEP"。
*   **响应式**:
    *   需完美适配桌面端和移动端。移动端触摸区域需增大。

### 5.2 后端 (Backend)
*   **数据库**: 使用 Supabase 存储消息内容、地理位置、情绪标签、时间戳、被点赞/拥抱/亮灯的次数。
*   **随机算法**: "PICK UP" 功能需要一个算法，优先推送最近发布的消息，或者完全随机，但要避免用户连续读到同一条。
*   **匿名性**: 不强制用户注册/登录。使用 Device ID 或 Local Storage 限制短时间内的恶意刷屏发布。

### 5.3 音效 (Audio)
*   **背景音**: 循环播放高质量的深海环境音（低沉的水流声 + 偶尔的气泡声）。
*   **交互音效**:
    *   点击 Pick Up: 水声/气泡声。
    *   发送反馈: 轻灵的风铃声或柔和的提示音。

---

## 6. 开发优先级 (Roadmap)
1.  **P0**: 完成静态 UI 复刻（深海背景、字体、布局）。
2.  **P0**: 实现“发布”与“读取”的核心数据流通过程。
3.  **P1**: 添加地理位置识别与情绪标签系统。
4.  **P1**: 完善微交互动效（Hover, Modal Transitions）。
5.  **P2**: 集成背景音效与开关控制。
