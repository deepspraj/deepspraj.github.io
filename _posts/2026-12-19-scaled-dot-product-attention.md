---
title: "Scaled dot-product attention in 20 lines of PyTorch"
description: "A minimal, readable implementation of the attention mechanism behind transformers, with notes on why the scaling matters."
tags: [Transformers, PyTorch, Tutorial]
---

Attention is the core of every transformer. Here is a small implementation that is easy
to read and matches what the big libraries do.
<!--more-->

## The idea

Each token builds a **query**, a **key** and a **value**. A token's output is a weighted
average of all values, where the weights come from how well its query matches each key.
The scores are divided by `sqrt(d_k)` so they don't grow with the vector size and push
the softmax into regions with tiny gradients.

## The code

```python
import math
import torch
import torch.nn.functional as F

def attention(q, k, v, mask=None):
    """q, k, v: tensors of shape (batch, heads, seq_len, d_k)."""
    d_k = q.size(-1)
    scores = q @ k.transpose(-2, -1) / math.sqrt(d_k)
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ v, weights

# Quick check
q = k = v = torch.randn(1, 2, 4, 8)
out, w = attention(q, k, v)
print(out.shape, w.sum(-1))  # torch.Size([1, 2, 4, 8]) and rows that sum to 1
```

## Shapes at a glance

| Tensor  | Shape                      |
|---------|----------------------------|
| `q`,`k`,`v` | (batch, heads, seq, d_k) |
| `scores`  | (batch, heads, seq, seq) |
| output    | (batch, heads, seq, d_k) |

<p class="callout">Tip: for a causal (GPT-style) model, pass a lower-triangular mask so
each token only attends to earlier tokens.</p>

This post is a sample. Replace it with your own writing, or keep it as a template.
