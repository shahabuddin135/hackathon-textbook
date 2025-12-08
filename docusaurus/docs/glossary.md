---
sidebar_label: 'Glossary'
---

# Robotics Glossary

A comprehensive glossary of 100+ terms used throughout the course. It’s like a dictionary, but with fewer existential crises and more robots. Use this to decode acronyms before you pretend you knew them all along.

## A

**Action** - A ROS 2 communication pattern for long-running tasks with feedback and cancellation capability.

**Actuator** - A mechanical component that creates motion (motors, servos, pneumatics).

**Autonomy** - Ability of a robot to operate without human intervention.

Tip: True autonomy means your robot ignores you respectfully, not violently. We aim for the former.

## B

**Bipedal** - Two-legged locomotion, as in humanoid robots.

Fun fact: Bipedal robots fall exactly like humans—gracefully, then suddenly.

## C

**Collision** - Detection of physical contact between objects in simulation or reality.

Reminder: In simulation, collisions make you sad. In reality, collisions make your accountant sad.

**Control Loop** - Repetitive process of sensing, computing, and actuating.

## D

**DDS (Data Distribution Service)** - Middleware protocol used by ROS 2 for communication.

**Digital Twin** - Virtual replica of a physical robot used for simulation and testing.

Analogy: Like your robot’s Instagram filter—except it actually helps you debug.

**DOF (Degrees of Freedom)** - Number of independent ways a robot can move.

## E

**Embodied AI** - AI systems that interact with the physical world through sensors and actuators.

If the world hits back, congratulations: you’ve achieved embodiment.

**End Effector** - Tool or gripper at the end of a robot arm.

## F

**Forward Kinematics** - Computing end effector position from joint angles.

## G

**Gazebo** - Open-source robotics simulator with physics engine.

Pro tip: Gazebo is where dreams are tested and gravity wins.

**Grasp Planning** - Computing how to grip an object securely.

## I

**IMU (Inertial Measurement Unit)** - Sensor measuring acceleration and rotation.

Also known as “the sensor that proves your robot wasn’t drunk; it just has bad control gains.”

**Inverse Kinematics** - Computing joint angles to reach a desired end effector position.

**Isaac Sim** - NVIDIA's photorealistic robot simulator built on Omniverse.

## J

**Joint** - Connection between robot links allowing relative motion.

Joints require limits. Robots understand this. Humans, less so.

## K

**Kinematics** - Study of motion without considering forces.

## L

**LIDAR** - Laser-based distance sensor.

**Lifecycle Node** - ROS 2 node with managed states (configure, activate, deactivate).

Think of it as “adulting” for nodes.

## M

**Manipulation** - Robot tasks involving grasping and moving objects.

**Motion Planning** - Computing collision-free paths for robot movement.

## N

**Node** - Independent process in ROS 2 that performs computation.

Rule of thumb: When in doubt, make another node. Then when confused, make a diagram.

## O

**Odometry** - Estimation of robot position from wheel encoders or sensors.

**Omniverse** - NVIDIA's platform for 3D simulation and collaboration.

## P

**Parameter** - Runtime configuration value for ROS 2 nodes.

Parameters are how you avoid hardcoding and future regret.

**Perception** - Robot's ability to understand its environment through sensors.

**PhysX** - NVIDIA's physics simulation engine.

When things fly off the table in simulation, it’s “realism.” When they do in the lab, it’s “incident paperwork.”

**Publisher** - ROS 2 node that sends messages on a topic.

## Q

**QoS (Quality of Service)** - Policies for reliable vs best-effort communication in ROS 2.

Like choosing between a punctual friend and one who brings memes.

**Qdrant** - Vector database for storing embeddings.

## R

**RAG (Retrieval-Augmented Generation)** - AI technique combining search with language generation.

Or: “Ask your notes before pretending you remember.”

**ROS 2** - Robot Operating System 2, middleware framework for robotics.

## S

**SLAM (Simultaneous Localization and Mapping)** - Building a map while tracking robot position.

The art of getting lost with style—and logging it.

**Sensor Fusion** - Combining data from multiple sensors for robust perception.

**Service** -ROS 2 request-response communication pattern.

Best used when you want answers now, not eventually.

**Subscriber** - ROS 2 node that receives messages from a topic.

## T

**Topic** - Named channel for asynchronous message passing in ROS 2.

Topics are like group chats: lots of messages, few apologies.

**Trajectory** - Planned path with time and velocity information.

## U

**URDF (Unified Robot Description Format)** - XML format for robot models.

You will forget a tag. URDF will remember. Together you’ll find the bug.

## V

**VLA (Vision-Language-Action)** - AI models that map images and text to robot actions.

Robots that read, look, and do. Like interns, but with reproducible results.

## X

**Xacro** - XML macro language for generating URDFs programmically.

Macro magic to avoid copy-paste purgatory.

## Z

**ZMP (Zero Moment Point)** - Point on ground where robot's weight appears concentrated, used for balance control.

Keep the ZMP in the foot, and the robot keeps its dignity.

---

—

How to use this glossary: skim before labs, search during panics, and annotate liberally. For full deep dives, see the respective chapter sections.
