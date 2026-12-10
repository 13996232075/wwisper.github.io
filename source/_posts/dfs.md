---
title: DFS
cover: '/wwisper.github.io/img/1003347EDE21710EAD9728571AB97826.jpg'
date: 2026-12-9 15：42：00
tags:
  - 算法
  - 学习
post_demos:
  - path: demos/dfs-permutation-animation.html
    title: dfs模板
  - path: demos/nqueens-animation.html
    title: N皇后
  - path: demos/p3916-reverse-graph-animation.html
    title: P3916
---

# DFS（深度优先搜索）

新概念:

 `回溯` ：走完一个节点，返回上一级，同时返回到处状态

 `剪枝`: DFS 搜索时，在某个节点提前判断"这条分支走下去不可能合法 / 不可能更优"，于是当场砍掉，不再递归，直接回到上一层。

{% img /img/dfs.png %}

## 剪枝应用

[洛谷5194](https://www.luogu.com.cn/problem/P5194)

```cpp
#include <bits/stdc++.h>
using namespace std;

int n;
long long c, ans;
long long w[1005];

void dfs(int i, long long cur)
{
    if(cur > ans) ans = cur;
    if(i == 0) return;

    if(cur + w[i] <= ans) return;//剪枝

    long long weight = w[i] - w[i - 1];
    if(cur + weight <= c)
    {
        dfs(i - 1, cur + weight);
    }
    dfs(i - 1, cur);
}
int main()
{
    cin >> n >> c;

    for(int i = 1; i <= n; i++)
    {
        cin >> w[i];
        w[i] += w[i - 1];
    }

    dfs(n, 0);
    cout << ans;
    return 0;
}
```

不具有最短性（一条路走到黑，然后再返回到最上端接着走下一个分支，总路径和树状很像）

对应数据结构：```stack```

空间:O(n)

## 模板题

[洛谷1706](https://www.luogu.com.cn/problem/P1706)

### 1. 原代码

```cpp
#include <bits/stdc++.h>
using namespace std;
const int N = 10000;
int n;
int path[N];  // 路径：存答案
bool st[N];   // 记录是否走过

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

## n-皇后问题

[洛谷1219](https://www.luogu.com.cn/problem/P1219)

### 与模板题的区别

这个问题多了一个难点在于对角线和反对角线的表示和理解,可以这么理解：

**斜线上的坐标不变量**。设 h 是行号（从上到下 0-n-1），l 是列号（从左到右 0-n-1）：

-   沿「右下」方向走一步：(h+1, l+1) → **h − l 不变**，h + l 变。
-   沿「左下」方向走一步：(h+1, l−1) → **h + l 不变**，h − l 变。（但为了保证h-l是个正数，就可以整体加个n，此时还是同一对角线）
-   意味着要表示同一条对角线的时候就可以用对应的h和l值（动画放在后面可以加深一下理解）

### 代码示例

```cpp
#include <bits/stdc++.h>
using namespace std;

int n;
const int N = 20;
char a[N][N];
bool st[N], dg[N], udg[N];//dg是主对角线， udg是反对角线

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

## 邻接表和dfs

这道题难度在于要反向建表，还要从大到小遍历才能保证输出的编号一定是最大的，了解建表的基础上再想这道题

[洛谷3916](https://www.luogu.com.cn/problem/P3916)

```c++
#include <bits/stdc++.h>
using namespace std;

const int N = 1e5 + 10;
int n, m;
vector<int> g[N];   // 反向图：g[v] 存「谁能到达 v」（注意是反着存的）
int ans[N];         // ans[i] = 从 i 出发能到达的最大编号

// dfs(u, cur)：u 能到达 cur（cur 是当前从大到小遍历到的编号）
void dfs(int u, int cur) {
    if (ans[u] != 0) return;   // 剪枝：已经被更大的编号标记过了，跳过
    ans[u] = cur;              // u 能到达的最大编号就是 cur
    for (int v : g[u]) {       // 遍历「谁能到 u」→ 这些点也都能到 cur
        dfs(v, cur);           // 顺着反向边继续往回标
    }
}

int main() {
    cin >> n >> m;
    for (int i = 1; i <= m; i++) {
        int u, v;
        cin >> u >> v;
        g[v].push_back(u);     // 反向建图！正向边 u→v，反着存成 g[v] 里有 u
    }

    // 从大到小遍历：保证每个点第一次被标记时，标它的编号就是最大编号
    for (int i = n; i >= 1; i--)
        dfs(i, i);

    for (int i = 1; i <= n; i++)
        cout << ans[i] << " ";   // 输出每个点的答案
    return 0;
}

```

