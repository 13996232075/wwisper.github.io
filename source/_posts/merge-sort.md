---
title: 归并排序
cover: '/wwisper.github.io/img/ADD214553617D330589DDC05263284A3.jpg'
date: 2026-11-28 17:11:54
tags:
  - 算法
  - 排序
  - 学习
post_demos:
  - path: demos/merge-sort.html
    title: 归并排序动画
---

# 大致思路

确定分界点（下标mid = (l + r )/ 2)

递归左右两个区间

合二为一（归并）

# 代码模板

```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 1e5 + 10;
int n;
int a[N], temp[N];

void merge(int a[], int l, int r)
{
    if(l >= r) return;
    
    int mid = l + r >> 1;
    merge(a, l, mid);
    merge(a, mid + 1, r);
    
    int k = 0, i = l, j = mid + 1;//i是左半区间起点， j是右半区间起点
    while(i <= mid && j <= r)
    {
        if(a[i] < a[j]) temp[k ++] = a[i ++];
        else temp[k ++] = a[j ++];
    }
    
    while(i <= mid) temp[k ++] = a[i ++];
    while(j <= r) temp[k ++] = a[j ++];
    
    for(i = l, j = 0; i <= r; i++, j++) a[i] = temp[j];
}

int main()
{
    scanf("%d", &n);
    
    for(int i = 0;i < n; i++)
    {
        scanf("%d", &a[i]);
    }
    merge(a, 0, n - 1);
    
    for(int i = 0; i < n; i++)
    {
        printf("%d ", a[i]);
    }
    
    return 0;
}
```
