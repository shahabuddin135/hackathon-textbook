---
sidebar_label: 'Physical AI Edge Kit'
sidebar_position: 2
---

# Hardware Setup: Physical AI Edge Kit (Jetson)

Robotics at the edge: tiny, efficient, and occasionally warm. Jetson boards are perfect for on-robot compute, especially when hauling a desktop isn’t an option.

## Overview

NVIDIA Jetson Orin Nano is ideal for edge robotics applications.

It’s the Swiss Army knife of robot brains: small enough to strap to a humanoid, powerful enough to run inference without sounding like a jet engine.

## Specifications

- **GPU**: 1024-core NVIDIA Ampere
- **CPU**: 6-core Arm Cortex-A78AE
- **RAM**: 8GB LPDDR5
- **Storage**: MicroSD / NVMe SSD
- **Power**: 7-15W

Translation: it sips power compared to desktop GPUs, but don’t expect miracles without optimization.

## Setup

1. Flash JetPack 6.0
2. Install ROS 2 Humble (ARM64)
3. Configure power mode for performance

```bash
sudo nvpmodel -m 0  # Max performance
sudo jetson_clocks   # Lock clocks

If your battery cries, dial back `nvpmodel`. Performance mode is for demos, not all-day deployments.
```

## Limitations   

- Limited compute compared to desktop GPU
- Focus on optimized models (TensorRT)

Reality: You’ll prune, quantize, and optimize like a chef prepping a 7‑course meal.

See [NVIDIA Jetson Docs](https://developer.nvidia.com/embedded/jetson-orin-nano-developer-kit)

Bad Advice (Do Not Follow): “Train large language models on Jetson.” Good Advice: Use the cloud, deploy on Jetson.
