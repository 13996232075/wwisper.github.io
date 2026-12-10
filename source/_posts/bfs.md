---
title: BFS
cover: '/wwisper.github.io/img/20A2A4A3A7329F8D60159760EF07CEBE.jpg'
date: 2026-12-09 16:22:21
tags:
  - 学习
  - 算法
post_demos:
  - path: demos/bfs-dfs-animation.html
    title: BFS(1143)-DFS
  - path: demos/elevator-bfs-animation.html
    title: 1135
  - path: demos/bfs-shortest-path-count-animation.html
    title: 1144
---

# BFS（宽度优先搜索）

“最短路”

对应数据结构：```queue```

空间:O(2 ^ n)

## 注意看：旁边把DFS和BFS的模板动画都放进去了😎

{% img /img/bfs.png %}

## 模板题

万能骨架：队列存起点 → 弹一个、扩展邻居 → 判越界 + 判重 → 入队。记住「队列 + 先到先得 = 最短距离」

[洛谷1143](https://www.luogu.com.cn/problem/P1143)

```cpp
#include <bits/stdc++.h>
using namespace std;

int n, m, sx, sy;
int dist[405][405];
bool vis[405][405];

int dx[8] = {-2,-2,-1,-1, 1, 1, 2, 2};
int dy[8] = {-1, 1,-2, 2,-2, 2,-1, 1};

void bfs() {
    memset(dist, -1, sizeof(dist));
    queue<pair<int,int>> q;
    q.push({sx, sy});
    dist[sx][sy] = 0;
    vis[sx][sy] = true;

    while (!q.empty()) {
        auto [x, y] = q.front(); q.pop();
        for (int i = 0; i < 8; i++) {
            int nx = x + dx[i], ny = y + dy[i];
            if (nx < 1 || nx > n || ny < 1 || ny > m) continue; // 越界
            if (vis[nx][ny]) continue;                          // 判重
            vis[nx][ny] = true;
            dist[nx][ny] = dist[x][y] + 1;
            q.push({nx, ny});
        }
    }
}

int main() {
    cin >> n >> m >> sx >> sy;
    bfs();
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++)
            printf("%-5d", dist[i][j]); 
        printf("\n");
    }
    return 0;
}

```

## 电梯问题

代码里注释有点多，全是我跟workbuddy刨根问底写的痕迹，有的问题可能有点蠢，但是万一就卡在那了呢🤔

[洛谷1135](https://www.luogu.com.cn/problem/P1135)

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int N, A, B;
    cin >> N >> A >> B;              // 楼高 N 层，起点 A 楼，目标 B 楼

    vector<int> K(N + 1);            // 动态数组：存 K 和 dist， K[i] = 第 i 楼的数字，下标 1~N 对应楼层 1~N
    for (int i = 1; i <= N; i++) cin >> K[i];

    // ── 疑惑点：初始化全是 -1，会不会比正确答案少一次 ─────────
    // 不会！因为 -1 根本不参与加法：
    //   ① -1 的格子从没来过 → 不在队列里 → 永远轮不到它当 cur
    //   ② 一个楼层要入队，必须先把 dist 从 -1 改写成 >= 1 的数
    //      （见下面 q.push 前的那行 dist[x] = dist[cur] + 1）
    //   ③ 所以从队列弹出的 cur，dist[cur] 必然 >= 0
    //      于是 dist[cur] + 1 至少是 1，绝不会出现「-1 + 1 = 0」
    //   ④ 唯一那个 0 是起点 dist[A] = 0 手动写的（还没按按钮，本来就是 0 次）
    //   ⑤ 计数链：起点 0 → 第 1 步 0+1=1 → 第 2 步 1+1=2 …… 正好不多不少
    // 换句话说：-1 只是「空位标记」，不是「负一次」这个数值，只用于判断和最终输出
    vector<int> dist(N + 1, -1);     // 账本：dist[i] = 从 A 到 i 楼最少按几次按钮

    queue<int> q;                    // 队列清单：装着「还没处理过」的楼层，先进先出

    dist[A] = 0;                     // 起点按 0 次就到了（唯一的 0，手动写）
    q.push(A);                       // 起点进清单，等着被处理

    // ── 疑惑点：为什么用 while 循环而不是递归 ────────────────
    // BFS 是一轮一轮「排队处理」，用 while 循环；递归是 DFS 的常见写法
    while (!q.empty()) {             // 清单空了，说明所有能到的楼都试完了

        // ── 疑惑点：为什么要弹出 ──────────────────────────────
        // 弹出 = 「这个楼层处理完了，从清单里划掉」
        // 不弹出，队首永远是同一个楼，会无限重复算它，卡死
        int cur = q.front();         // 取出清单最前面的楼层（等得最久、次数最小）
        q.pop();                     // 划掉它，处理完就不再回来

        // ── 疑惑点：为什么这里敢直接 break ────────────────────
        // 队列里次数从队首到队尾单调不减（每次只 +1，先进先出）
        // 所以第一次碰到 B，它的次数一定是所有可能里最小的
        // 反证：若有更短路线，那路的倒数第二站次数更小，会更早弹出并更早把 B 记进来
        if (cur == B) break;

        // ── 疑惑点：下一批怎么来的 ────────────────────────────
        // 电梯按「上」到 cur + K[cur]，按「下」到 cur - K[cur]
        // 这是本题唯一需要动脑的地方；换迷宫题就改成上下左右四个格子
        int up   = cur + K[cur];
        int down = cur - K[cur];

        // ── 疑惑点：放队列后面的是谁 ──────────────────────────
        // 放进队尾的是 up / down 这两个「新算出来的楼层」，
        // 检查两件事：① 没越界（1~N 之外按钮失灵）
        //            ② 没来过（dist != -1 说明之前用更少次数到过，跳过）
        //
        // 注意这里的先后顺序（正是「-1 不会少算一次」的关键）：
        //   先判断 dist[up] == -1（确认是空位）
        //   再用 dist[cur] + 1 把空位改写成正数（cur 的 dist >= 0）
        //   最后 q.push(up) 让它入队
        if (up >= 1 && up <= N && dist[up] == -1) {
            dist[up] = dist[cur] + 1;   // 账本记：到 up 楼 = 到 cur 的次数 + 1
            q.push(up);                 // 新楼层排到队尾，等以后处理
        }
        if (down >= 1 && down <= N && dist[down] == -1) {
            dist[down] = dist[cur] + 1;
            q.push(down);
        }
    }

    // ── 疑惑点：最后返回什么 ──────────────────────────────────
    // 输出 dist[B]：账本上 B 楼那格的数字，就是从 A 到 B 的最少按键次数
    // 如果到不了，B 那格还是初始值 -1，正好输出 -1（初始填 -1 在这里又用上了）
    cout << dist[B] << endl;

    return 0;
}
```

## 邻接表和bfs

[洛谷1144](https://www.luogu.com.cn/problem/P1144)(无向无权图)

```cpp
#include <bits/stdc++.h>
using namespace std;
const int MAXN = 100005;
const int MOD = 100003;
vector<int> g[MAXN];   // 邻接表
int dist[MAXN];        // 最短距离
int cnt[MAXN];         // 最短路径条数
int main()
{
    int n, m;
    cin >> n >> m;
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        g[u].push_back(v);
        g[v].push_back(u);   // 无向图双向
    }
    memset(dist, -1, sizeof(dist));
    queue<int> q;
    dist[1] = 0; cnt[1] = 1;
    q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                cnt[v] = cnt[u];
                q.push(v);
            } else if (dist[v] == dist[u] + 1) {
                cnt[v] = (cnt[v] + cnt[u]) % MOD;
            }
        }
    }
    for (int i = 1; i <= n; i++)
        cout << cnt[i] << endl;
    return 0;
}
```

## 未完结， 学了一周，中间笔记没有及时更新，后续想到什么再补充
