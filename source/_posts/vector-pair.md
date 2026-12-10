---
title: vector-pair
cover: '/wwisper.github.io/img/A30E92D5B37A3975875F97E778B932AB.jpg'
date: 2026-11-28 21:45:10
tags: 
  - 学习
---

放这个的原因是补题的时候碰到了这种解法，感觉后面会用吧。

# 1. 概念理解

| 名词           | 是什么               | 类比       |
| -------------- | -------------------- | ---------- |
| `pair`         | 装两个值的"结构体"   | 一个结构体 |
| `vector<pair>` | 元素是 pair 的"数组" | 结构体数组 |

**一句话**：`pair` 是结构体，`vector` 包一层就变成数组。

# 2. 声明

```cpp
vector<pair<long long, char>> s;   // 动态数组，元素是 (长度, 字符)
vector<pair<int, char>> s(10);     // 也可以指定初始大小 10
```

- **不需要预定义大小**，`vector` 是动态数组，自动扩容。
- 末尾 `>>` 两个尖括号连写即可（C++11 起）。

# 3. 添加元素

```cpp
s.push_back({2, 'a'});   // 加一个 (2,'a')
s.push_back({3, 'b'});   // 加一个 (3,'b')
```

注意：`cin` **不能直接读 pair/vector**，需要先读基本类型再组装：

```cpp
long long a; char c;
cin >> a >> c;          // 读基本类型
s.push_back({a, c});    // 打包放进 vector
```

# 4. 访问元素

分两层：先拿"某个 pair"，再取 pair 内部的值。

```cpp
s[0];            // 第 0 个 pair
s.back();        // 最后一个 pair（最新加入的）
s.front();       // 第一个 pair

s[0].first;      // 第 0 个 pair 的第一个值（长度）
s[0].second;     // 第 0 个 pair 的第二个值（字符）
s.back().second; // 最后一个 pair 的字符
```

# 5. 遍历

```cpp
// 方式1：下标
for (int i = 0; i < s.size(); i++)
    cout << s[i].first << " " << s[i].second << endl;

// 方式2：范围 for
for (auto &p : s)
    cout << p.first << " " << p.second << endl;
```

# 6. 越界问题（重点）

**什么是越界**：访问不存在的位置。

```cpp
vector<pair<long long, char>> s;  // 空数组
s[0].first = 2;   // ❌ 越界！空数组没有下标0
s.back();         // ❌ 越界！空数组没有 back
```

**怎么避免**：

```cpp
if (!s.empty())
    cout << s.back().second;   // 先判断非空再访问
```

**易错点**：`[]` 不做边界检查，越界是"未定义行为"，可能不报错但结果错。

# 7. back() 的用途

`back()` 取**最后一个元素**，常用于"获取刚加入的上一段"：

```cpp
// 合并相邻同字符段
if (!s.empty() && s.back().second == c)   // 先判非空，再看最后一段字符
    s.back().first += a;                   // 合并：长度累加
else
    s.push_back({a, c});                   // 不能合并：新开一段
```

**为什么用 back**：顺序读入时，"相邻的上一段"永远在数组末尾。

# 8. 常见函数速查

| 函数           | 作用           |
| -------------- | -------------- |
| `push_back(x)` | 末尾加元素     |
| `back()`       | 取最后一个元素 |
| `front()`      | 取第一个元素   |
| `size()`       | 元素个数       |
| `empty()`      | 是否为空       |
| `clear()`      | 清空           |
