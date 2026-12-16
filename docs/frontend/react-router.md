---
title: React Router 路由实践
description: 声明式路由、嵌套布局、动态参数与路由守卫的实现方式。
date: 2026-12-17
category: Frontend
tags:
  - React
  - React Router
  - 路由
type: tutorial
level: intermediate
featured: false
---

# React Router 路由实践

## 内容简介

React Router v6/v7 是 React 生态的标准路由方案。本文整理日常开发高频用法：路由定义、嵌套布局、参数、导航与鉴权守卫。

## 基础路由

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">首页</Link>
        <Link to="/about">关于</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
```

`Routes` 会自上而下匹配，选中唯一最匹配的路由。`path="*"` 是兜底 404。

## 嵌套路由与布局

```jsx
<Routes>
  <Route element={<Layout />}>
    <Route path="/" element={<Home />} />
    <Route path="/users" element={<Users />}>
      <Route path=":id" element={<UserDetail />} />
    </Route>
  </Route>
</Routes>

function Layout() {
  return (
    <>
      <Header />
      <Outlet /> {/* 子路由在此渲染 */}
      <Footer />
    </>
  )
}
```

`Outlet` 是布局组件里子路由的出口——等价于 Vue Router 的 `<RouterView>`。

## 路由参数

```jsx
import { useParams, useSearchParams } from 'react-router-dom'

function UserDetail() {
  const { id } = useParams() // /users/123 → id = '123'
  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab') // ?tab=posts → 'posts'

  return <div>用户 {id}，标签 {tab}</div>
}
```

## 编程式导航

```jsx
import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  async function handleLogin() {
    await api.login()
    navigate('/dashboard', { replace: true }) // replace 不留历史记录
    // navigate(-1) 返回上一页
  }

  return <button onClick={handleLogin}>登录</button>
}
```

## 路由守卫

React Router 没有内置守卫 API，用组件包装实现：

```jsx
function RequireAuth({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    // 把当前路径带上，登录后跳回
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}

// 使用
<Route path="/dashboard" element={
  <RequireAuth><Dashboard /></RequireAuth>
} />
```

登录页读取来源：

```jsx
const location = useLocation()
const from = location.state?.from?.pathname || '/'
navigate(from, { replace: true })
```

## 数据加载（Loader）

React Router v6.4+ 提供路由级数据加载：

```jsx
const router = createBrowserRouter([
  {
    path: '/users/:id',
    element: <UserDetail />,
    loader: async ({ params }) => fetchUser(params.id)
  }
])

// 组件中
const user = useLoaderData()
```

优势：数据在路由切换前加载完成，配合 `errorElement` 可统一处理错误边界。

## 常见问题

**Q：BrowserRouter 刷新子路由 404？**
A：服务端需配置 fallback——所有非静态资源请求返回 `index.html`。Nginx 配置见 [Nginx 反向代理](/engineering/nginx-reverse-proxy) 的 `try_files` 部分。

**Q：Link 和普通 `<a>` 的区别？**
A：`Link` 阻止页面整体刷新，由 React Router 接管；`<a>` 会整页重载。站内跳转一律用 `Link`。

**Q：HashRouter 什么时候用？**
A：无法控制服务端配置时（如纯静态文件直接打开）。URL 会带 `#`，SEO 与美观较差，能用 BrowserRouter 就别用 HashRouter。

## 总结

日常四件套：**`Routes/Route` 定义、`Outlet` 布局、`useParams/useNavigate` 取参与跳转、包装组件做守卫**。需要路由级数据加载再上 Loader。

## 相关知识

- [React 基础与 JSX](/frontend/react-basics)
- [React 学习路线](/roadmaps/react)
- [Nginx 反向代理](/engineering/nginx-reverse-proxy)
