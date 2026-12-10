---
title: 图论
date: 2026-12-08 21:56:39
cover: '/wwisper.github.io/img/76F82FACD4236E23C4CEFB4B8F4C9FB7.gif'
tags:
  - 学习
  - 算法
post_demos:
  - path: demos/邻接表.html
    title: 邻接表
  - path: demos/邻接矩阵.html
    title: 邻接矩阵
---



# 前言

学习dfs和bfs前，比较建议先看看图论，虽然dfs和bfs大部分都是模板，但是还是要了解他的思路

# 图论

## 图的种类

### 有向图

#### 定义

若i和j之间有边，则G[i] [j] = 1(或权重)， 无边则G[i] [j] = 0(或无穷大)

```度（节点数，一定是有向图才有）```

```出度（从本节点指出去的节点数）```

``` 入度（指向本节点的节点数）```

强连通图 -> ```连通性（图中任何一个节点都可以到达其余所有节点）```  **此时需要考虑方向性**

强连通分量 -> ```一个整图中的极大强连通子图```

### 无向图

 连通图 -> ```连通性（图中任何一个节点都可以到达其余所有节点）```

 连通分量  -> ```一个整图中的极大连通子图```

## 图的构造

### 邻接矩阵

#### 定义

使用一个二维数组G[N] [N] 表示顶点之间的的连接关系

#### 特点

边多节点少， 查边快， 算度快（行和=出度数量， 列和=入度数量）

矩阵关于主对角线对称， G[i] [j] = G[j] [i];(存储时可以只存上三角或下三角来省空间)

#### 代码实现

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 1005;          // 最大顶点数
int g[MAXN][MAXN];              // 邻接矩阵，全局数组自动初始化为 0

//或者用vector存，可以避免数组开太大
// 顶点从 1 编号，所以开 n+1 行
vector<vector<int>> g(n + 1, vector<int>(n + 1, 0));

int main() 
{
    int n, m;                   // n 个顶点，m 条边
    cin >> n >> m;

    // 读入 m 条边：每行 "u v" 表示 u 和 v 之间有一条边
    for (int i = 0; i < m; i++) 
    {
        int u, v;
        cin >> u >> v;
        g[u][v] = 1;
        g[v][u] = 1;            // 无向图要双向标记, 有向图只写一个就行
    }

	//有权重时
	for (int i = 0; i < m; i++) 
    {
        int u, v;
        cin >> u >> v >> w;
        g[u][v] = w;
        g[v][u] = w;           
    }
```

### 邻接表

#### 定义

数组与链表的结合， 每个顶点建立一个单链表，链表中存储该顶点的所有邻居

#### 特点

边少节点多， 只存实际存在的边

#### 无向图

需要在两个顶点的链表中分别存储， 易求度（链表长度就是度）

#### 带权图

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
vector<int> g[MAXN];        // g[u] 存顶点 u 的所有邻居

struct Edge
{ 
	int to, w; 
};
vector<Edge> g[MAXN];

int main() 
{
    int n, m;               // n 个顶点，m 条边
    cin >> n >> m;

	// 读入
	for(int i = 0; i < m; i++)
	{
        int u, v, w;
        cin >> u >> v >> w;
        g[u].push_back({v, w});
        g[v].push_back({u, w});      // 无向图
    }
    
    //遍历
    for (Edge e : g[u]) { ... }     // 带权，用 e.to / e.w
}
```

#### 代码实现

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 100005;
vector<int> g[MAXN];        // g[u] 存顶点 u 的所有邻居， 代替结构体

int main() 
{
    int n, m;               // n 个顶点，m 条边
    cin >> n >> m;

    for (int i = 0; i < m; i++) 
    {
        int u, v;
        cin >> u >> v;
        g[u].push_back(v);
        g[v].push_back(u);   // 无向图双向；有向图删掉这行
    }
    
    //遍历
    for (int v : g[u]) { ... }
    return 0;
}

```

##  解释一个新概念  vector  < int >  g[N]

###  1. `vector<int> g[N]` 是什么

```cpp
vector<int> g[N];   // 数组的数组
```

-   `g` 是一个**数组**，长度 `N`，每个格子装一个 `vector<int>`
-   `g[u]` 是一个**独立的动态数组**，存「和 u 相连的所有点」

```cpp
g[1] → [2, 3]
g[2] → [1, 4]
g[3] → [1, 4]
g[4] → [2, 3]
```

### 2. 为什么 `g[u]` 能放很多数

因为 `vector` 是**动态数组**，`push_back` 会自动扩容：

```cpp
g[x].push_back(y);   // 往 g[x] 末尾追加 y，想放几个放几个
```

### 3. 带权图 vs 无权图

|          | 无权图               | 带权图                       |
| :------- | :------------------- | :--------------------------- |
| 存法     | `vector<int> g[N]`   | `vector<pair<int,int>> g[N]` |
| 每个元素 | 邻居编号             | `{邻居, 权值}`               |
| 加边     | `g[x].push_back(y);` | `g[u].push_back({v, w});`    |

带权图：`g[u]` 里每个元素是 `pair{终点 v, 权值 w}`。

### 二、遍历：范围 for 循环

```cpp
for (auto v : g[u]) { ... }   // v 依次取 g[u] 里的每个元素
```

等价于：

```cpp
for (int i = 0; i < g[u].size(); i++) {
    int v = g[u][i];
    ...
}
```

带权图用结构化绑定一次性拆出邻居和权值：

```cpp
for (auto [v, w] : g[u]) { ... }   // v = 邻居, w = 权值
```
