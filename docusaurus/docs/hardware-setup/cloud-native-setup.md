---
sidebar_label: 'Cloud-Native Setup'
sidebar_position: 3
---

# Hardware Setup: Cloud-Native (AWS/Azure)

When your laptop wheezes at the mere mention of Isaac Sim, the cloud steps in like a rented superhero. Use this when you need heavy compute, team collaboration, or a break from driver roulette.

## When to Use Cloud

- No local GPU available
- Need more compute power
- Team collaboration

Also great when you want your robot experiments to survive spilled coffee.

## AWS Setup

### EC2 Instance

- **Type**: g5.xlarge (NVIDIA A10G)
- **OS**: Ubuntu 22.04 Deep Learning AMI
- **Cost**: ~$1.00/hour

Reminder: That’s compute cost. Data egress is the plot twist.

### Launch Instance

```bash
# SSH into instance
ssh -i key.pem ubuntu@<instance-ip>

# ROS 2 already installed in Deep Learning AMI
source /opt/ros/humble/setup.bash

# Install Gazebo
sudo apt install ros-humble-gazebo-ros-pkgs

# (Optional) Install common tools
sudo apt install -y build-essential git tmux htop
```

## Cost Optimization

- Use spot instances (70% cheaper)
- Stop instances when not in use
- Use smaller instances for non-GPU tasks

Hidden cost: Leaving instances running because “I’ll shut it down later.” Set alarms. Future you will be grateful.

## Remote Desktop

```bash
# Install NoMachine or x2go for GUI access
sudo apt install x2goserver

SSH tip: Use `tmux` so your long install won’t die when Wi‑Fi does.
```

Budget: ~$50-100 for full course

Bad Advice (Do Not Follow): “Just run everything on free tier.” Good Advice: Don’t.
