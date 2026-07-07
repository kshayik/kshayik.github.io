---
layout: project
title: "Spiderbot: Hexapod Leg Mechanisms"
date: 2024-02-10
description: "Development of hexapod leg mechanisms focusing on dynamic forces and inverse kinematics."
categories: [Robotics, Kinematics, Control]
3d_model: true
model_path: "assets/models/hexapod_leg.gltf" # PLACEHOLDER: Upload your hexapod leg .gltf file to /assets/models/
images:
  - "assets/images/hexapod_assembly.jpg" # PLACEHOLDER: Upload leg assembly render/photo to /assets/images/
---

## Project Overview

This project involved the mechanical design and kinematic modeling of a leg mechanism for a hexapod robot ("Spiderbot"). The core challenge lay in managing the dynamic forces exerted on the joints during multi-legged, alternating tripod gaits, ensuring smooth and efficient locomotion.

### Key Engineering Contributions:
* **Mechanism Design:** Developed a multi-DOF (Degree of Freedom) leg assembly optimized for maximum workspace and minimal torque requirements at the servo joints.
* **Dynamic Analysis:** Analyzed the dynamic forces and payload distribution across the legs during various phases of the walking cycle.
* **Mathematical Modeling:** Implemented inverse kinematics equations to translate desired foot-tip coordinates into precise joint angles.

### Inverse Kinematics Modeling
Below is a simplified snippet of the inverse kinematics mathematical modeling used to calculate the joint trajectories for the leg:

```python
import numpy as np
import math

def calculate_inverse_kinematics(x, y, z, coxa, femur, tibia):
    """
    Calculates joint angles (theta1, theta2, theta3) for a 3-DOF hexapod leg.
    """
    # Calculate Coxa angle (theta1)
    theta1 = math.atan2(y, x)
    
    # Calculate horizontal distance from coxa joint to foot
    L1 = math.sqrt(x**2 + y**2) - coxa
    
    # Calculate distance from femur joint to foot
    L_diag = math.sqrt(L1**2 + z**2)
    
    # Use Law of Cosines to calculate Femur (theta2) and Tibia (theta3) angles
    cos_theta3 = (femur**2 + tibia**2 - L_diag**2) / (2 * femur * tibia)
    theta3 = math.acos(np.clip(cos_theta3, -1.0, 1.0))
    
    alpha1 = math.atan2(z, L1)
    cos_alpha2 = (femur**2 + L_diag**2 - tibia**2) / (2 * femur * L_diag)
    alpha2 = math.acos(np.clip(cos_alpha2, -1.0, 1.0))
    
    theta2 = alpha1 + alpha2
    
    return math.degrees(theta1), math.degrees(theta2), math.degrees(theta3)

# Example target coordinates
print(calculate_inverse_kinematics(100, 50, -80, 30, 80, 120))
```
