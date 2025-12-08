---
sidebar_label: 'Digital Twin Workstation'
sidebar_position: 1
---

# Hardware Setup: Digital Twin Workstation

Build the workstation your robot deserves (and your future self will thank you for). This section balances practicality with a sprinkle of humor—because debugging GPUs at 2 a.m. needs comic relief.

## Recommended Specifications

### Minimum
- **CPU**: Intel i5 / AMD Ryzen 5
- **RAM**: 16GB
- **GPU**: NVIDIA RTX 3060 (6GB VRAM)
- **Storage**: 256GB SSD
- **OS**: Ubuntu 22.04 LTS

Reality check: Minimum specs will run the course. Recommended specs will run the course without crying.

### Recommended
- **CPU**: Intel i7 / AMD Ryzen 7
- **RAM**: 32GB
- **GPU**: NVIDIA RTX 4070 (12GB VRAM)
- **Storage**: 512GB NVMe SSD

Optional luxury: A quiet PSU and a case that doesn’t scream “I was built in a rush.”

## Installation Guide

### 1. Install Ubuntu 22.04

Download from [ubuntu.com](https://ubuntu.com/download/desktop)

Pro tip: If dual-booting, back up your thesis, your cat photos, and your dignity.

### 2. Install NVIDIA Drivers

```bash
sudo apt update
sudo apt install nvidia-driver-535
sudo reboot

If you see a black screen: don’t panic. Try `Ctrl+Alt+F3`, log in, and reinstall the driver. If panicking anyway, breathe and check the logs.
```

### 3. Install ROS 2 Humble

```bash
sudo apt install ros-humble-desktop
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc

If you open a new terminal and `ros2` isn’t found, re-source your `~/.bashrc` or check if you pasted the line without newlines (it happens).
```

### 4. Install Gazebo

```bash
sudo apt install ros-humble-gazebo-ros-pkgs

If Gazebo crashes: update your GPU drivers, or blame physics and reduce complexity.
```

### 5. Install Isaac Sim (Optional)

Download from [NVIDIA Developer Portal](https://developer.nvidia.com/isaac-sim)

Heads-up: Isaac Sim loves VRAM. Close your 47 Chrome tabs.

## Verification

```bash
# Test ROS 2
ros2 run demo_nodes_cpp talker

# Test Gazebo
gazebo

# Test GPU
nvidia-smi

You’ll know it’s working when `nvidia-smi` lists your GPU and power draw looks suspiciously high.
```

You're ready to start the course!

Bad Advice (Do Not Follow): “Install Gentoo for performance.” Good Advice: Don’t.
