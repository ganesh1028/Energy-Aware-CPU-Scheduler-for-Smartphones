# Energy-Aware CPU Scheduler for Smartphones

Smartphones must balance performance, battery life, and thermal limits.
This project simulates an Energy-Aware CPU Scheduler to demonstrate how mobile operating systems schedule tasks efficiently.

## Problem Statement
Traditional CPU scheduling focuses mainly on performance.
In smartphones, this leads to high battery drain and overheating.
This project addresses that by introducing energy-aware scheduling.

## Objectives
- Simulate energy-aware CPU scheduling
- Visualize task execution using a Gantt chart
- Calculate waiting time and energy usage
- Improve understanding of mobile OS scheduling

## Features
- Add tasks with arrival time, CPU demand, and energy priority
- Energy-aware scheduling based on battery and thermal level
- Gantt chart visualization
- Task statistics and energy metrics
- Light/Dark theme toggle
- Runs fully in the browser

## Technologies Used
- HTML5 – UI structure
- CSS3 – Styling and themes
- JavaScript (ES6) – Scheduling logic and simulation

## Scheduling Formula
Energy Score is calculated as:

Energy Score = (Priority × (100 − Battery Level)) + (Thermal Level × CPU Demand)

Lower energy score gets higher priority.

## How to Run
1. Download or clone the repository
2. Open index.html in any browser
3. Add tasks or load demo tasks
4. Click Run Scheduler

## Future Scope
- Preemptive scheduling algorithms
- Multi-core CPU simulation
- AI-based scheduling recommendations
- Export reports and analytics

## Author
Ganesh
