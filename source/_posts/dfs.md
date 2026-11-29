---
title: DFS
date: 2026-11-29 22:21:13
tags:
  - 算法
  - 学习
---

# DFS（深度优先搜索）

新概念：’回溯‘    ’剪枝‘

不具有最短性（一条路走到黑，然后再返回到最上端接着走下一个分支，总路径和树状很像）

对应数据结构：```stack```

空间:O(n)

## 简示

### 1. 原代码

```cpp
#include <bits/stdc++.h>
using namespace std;
const int N = 10000;
int n;
int path[N];  // 路径：存答案
bool st[N];   // 状态：存约束

void dfs(int u)
{
    if (u == n) {                  // 填完了，输出
        for (int i = 0; i < n; i++) cout << path[i] << " ";
        cout << endl;
        return;
    }
    for (int i = 1; i <= n; i++) { // 枚举所有候选数字
        if (!st[i]) {              // 只选没用过的
            path[u] = i;           // ① 写答案
            st[i] = true;          // ② 记约束
            dfs(u + 1);            // ③ 递归填下一格
            st[i] = false;         // ④ 撤销约束（回溯）
        }
    }
}

int main() {
    cin >> n;
    dfs(0);
    return 0;
}
```

### 2. 思路: 把排列看成「从左到右填 n 个空位」

| 抽象           | 代码对应         |
| :------------- | :--------------- |
| 填第 u 个格子  | `dfs(u)`         |
| 当前填法       | `path[]`         |
| 哪些数字还能用 | `st[]`           |
| 枚举候选       | `for (i = 1到n)` |
| 换一个候选重试 | `st[i] = false`  |

通用模板四件套：**路径 + 选择列表 + 递归 + 撤销**。

### 3. u 是什么

-   u 是**递归深度**：从根 `dfs(0)` 往下走了几层。
-   因为设计成「每深入一层恰好填一个格子，从左到右」，所以 u 同时等于：
    -   已填好的格子数
    -   下一个待填位置的下标 → 可以直接写 `path[u] = i`
    -   `st[]` 中 `true` 的个数
-   这些身份相等是**设计结果，不是定义**。若改成一层填两格或从两端填，深度和下标就分家，必须拆成 `depth` 和 `pos` 两个变量。
-   `u == n` 表示深度到顶、格子填满，即终止条件。

### 4. 为什么是 `path[u] = i` 和 `st[i] = true`

两个数组的**坐标轴不同**：

-   ```path[k]```= 第 k 个位置上放的数字 → 下标必须是位置 u，值是数字 i。
    -   写成 `path[i] = u` 会变成「第 i 个格子放数字 u」，位置与数字颠倒。
-   ```st[k]```= 数字 k 有没有被用过 → 下标必须是数字 i，值是布尔。
    -   写成 `st[u] = true` 会把位置当数字记账，导致数字 i 被重复选、数字 u 被误跳过。

u 取 `0 ~ n-1`，i 取 `1 ~ n`。`path[0]` 有意义，`st[0]` 永远不用。

### 5. 为什么只撤销 st，不撤销 path

-   回到本层后，for 循环下一个 i 会直接覆盖 `path[u]`；更深层的旧值也会在下次进入时被覆盖 → **会被自动覆盖，不用撤**。
-   `st` 是全局标记，不手动还原就会污染后续所有分支 → **不会自动复原，必须撤**。

判断原则：会被覆盖的不撤，不会自动复原的手动撤。

### 动画示例

 {% url_for "查看dfs示例动画" /demos/dfs-permutation-animation.html %}

## n-皇后问题

### 与简示的区别

这个问题多了一个难点在于对角线和反对角线的表示和理解,可以这么理解：

**斜线上的坐标不变量**。设 h 是行号（从上到下 0~n-1），l 是列号（从左到右 0~n-1）：

-   沿「右下」方向走一步：(h+1, l+1) → **h − l 不变**，h + l 变。
-   沿「左下」方向走一步：(h+1, l−1) → **h + l 不变**，h − l 变。
-   意味着要表示同一条对角线的时候就可以用对应的h和l值（动画放在后面可以加深一下理解）

```c++
#include <bits/stdc++.h>
using namespace std;

int n;
const int N = 20;
char a[N][N];
bool st[N], dg[N], udg[N];

void dfs(int u)
{
    if(u == n)
    {
        for(int i = 0; i < n; i++)
        {
            for(int j = 0; j < n; j ++)
            {
                cout << a[i][j];
            }
            cout << endl;
        }
        cout << endl;
        return;
    }
    
    for(int i = 0; i < n; i++)
    {
        if(!st[i] && !dg[u + i] && !udg[u - i + n])
        {
            a[u][i] = 'Q';
            st[i] = dg[u + i] = udg[u - i + n] = true;
            dfs(u + 1);
            a[u][i] = '.';
            st[i] = dg[u + i] = udg[u - i + n] = false;
        }
    }
    return;
}
int main()
{
    cin >> n;
    for(int i = 0; i < n; i++)
    {
        for(int j = 0; j < n; j ++)
        {
            a[i][j] = '.';
        }
    }
    dfs(0);
    return 0;
}
```

## 动画

{% url_for "查看n皇后动画" /demos/nqueens-animation.html %}
