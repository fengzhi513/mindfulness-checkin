# CODEBUDDY.md This file provides guidance to CodeBuddy when working with code in this repository.

## 项目概述

基于《了凡四训》的正念打卡工具，帮助用户建立每日修行的习惯。每天只能打卡一次，通过完成六种修行主题来培养正念心态。应用使用 localStorage 进行数据持久化。

## 开发命令

### 安装依赖
```bash
npm install
```

### 开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

### 代码检查
```bash
npm run lint
```

## 项目架构

### 核心功能模块

**数据存储层** (`src/utils/storage.ts`)
- 基于 localStorage 的数据持久化
- 存储打卡记录日期数组
- 存储最后打卡日期用于状态判断

**日期处理** (`src/utils/dateUtils.ts`)
- `getToday()`: 获取当天日期字符串 (YYYY-MM-DD)
- `calculateStreak()`: 计算当前连续打卡天数（从今天或昨天向前计算连续天数）
- `calculateLongestStreak()`: 计算历史最长连续打卡天数

**自定义 Hooks**
- `useCheckin`: 管理打卡状态和操作，包括打卡、检查今日是否已打卡、清空数据
- `useProgress`: 基于打卡记录计算并返回用户进度（总天数、当前连续、最长连续、打卡日期列表）

### 组件结构

**主应用** (`src/App.tsx`)
- 整合所有功能模块
- 管理全局状态：成功弹窗显示、日历视图切换
- 根据是否已打卡显示不同界面

**任务卡片** (`src/components/TaskCard.tsx`)
- 展示单个修行主题（标题、描述、图标）
- 点击触发打卡操作
- 使用渐变背景和悬停动画

**进度卡片** (`src/components/ProgressCard.tsx`)
- 显示累计天数、当前连续、最长连续三个指标
- 使用网格布局和渐变背景

**日历视图** (`src/components/CalendarView.tsx`)
- 展示最近30天的打卡日历
- 已打卡日期使用渐变紫色标记
- 支持鼠标悬停显示完整日期

**成功弹窗** (`src/components/SuccessModal.tsx`)
- 打卡成功后的庆祝弹窗
- 包含淡入和滑上动画效果

### 数据流

1. 用户选择任务 → 调用 `checkin()` → 更新打卡记录数组 → 保存到 localStorage
2. 组件通过 `useCheckin` 和 `useProgress` hooks 获取最新数据
3. 数据变化触发重新渲染，更新 UI 显示

### 任务数据

预定义的修行主题存储在 `src/data/tasks.ts`，基于《了凡四训》包含6个主题：
- 积善：做一件善事，不论大小
- 改过：反省今日过失并改正
- 谦德：保持谦卑态度
- 慎独：独处时亦保持正念
- 慈悲：对他人怀有慈悲心
- 精进：今日努力不懈

## 重要说明

- 所有日期格式统一使用 ISO 格式 (YYYY-MM-DD)
- 打卡逻辑：每天只能打卡一次，重复点击不会重复记录
- 连续天数计算：如果今天或昨天有打卡，从最新打卡日期向前计算连续天数；否则连续天数为0
- localStorage 数据存储键名：`mindfulness_checkin_records` 和 `mindfulness_last_checkin`
- Windows 开发环境，项目路径：`d:\soft\prgram`
