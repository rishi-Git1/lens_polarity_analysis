# 🕶️ Sunglasses Profiler

**Live Demo:** [https://lens-polarity-analysis.onrender.com](https://lens-polarity-analysis.onrender.com)

A mobile-first web application built with **Vite, React, and Tailwind CSS** that allows users to test and analyze their sunglasses' tint, Visible Light Transmission (VLT), and polarization directly in the browser. 

Instead of relying on a camera—which can be hindered by smudges, scratches, and auto-white-balance algorithms—this tool uses a **subjective calibration approach**. Users manually adjust screen color and brightness until they perceive "true white" through their lenses.

---

## ⚙️ How It Works

The application walks the user through a 5-step calibration wizard:

| Step | Purpose |
| :--- | :--- |
| **1. Welcome** | Introduction and instructions for using the tool while wearing sunglasses. |
| **2. Brightness & VLT** | Full-screen white field paired with a slider to estimate VLT and ISO Category (Cat 0–4). |
| **3. Color Shift** | RGB sliders and a color picker to match "true white" through the lenses. |
| **4. Polarization** | Diagonal stripe pattern where the user tilts their glasses to check for dimming/blackout. |
| **5. Results** | Comprehensive profile dashboard displaying tint category, VLT, and practical recommendations. |

### The Analysis Engine
*   **VLT (Visible Light Transmission):** Derived from how much brightness compensation the user needs. More compensation indicates a darker lens and a lower VLT percentage.
*   **Tint Category:** Reverse-engineered from the RGB delta needed to make the screen appear neutral white through the lenses.
*   **Polarization:** Based on the subjective user report from the physical stripe pattern test.

---

## 📁 Key Files & Project Structure

*   `src/utils/lensAnalyzer.ts` — The core analysis engine. It takes raw calibration inputs and returns VLT %, ISO category, tint classification (Neutral Gray, G-15 Green, Warm Brown/Copper, Rose, Cool Blue), polarization status, and specific use-case recommendations (driving, sports, screen usability).
*   `src/App.tsx` — The main state machine managing the wizard flow and state transitions.
*   `src/components/steps/` — Directory containing the individual UI components for each step of the wizard.
*   `render.yaml` — Configuration file for deploying as a static site on Render (includes SPA rewrite rules).

---

## 🚀 Getting Started (Local Development)

You don't need to run this locally to use it (just visit the [live site](https://lens-polarity-analysis.onrender.com)), but if you want to contribute or modify the code, you can run it locally:

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Create a production build (outputs to the /dist folder)
npm run build

# Preview the production build locally
npm run preview
```

---

## ☁️ Deployment to Render

This project is configured for seamless deployment on **Render**.

1. Connect this repository to your Render account.
2. Render will automatically detect the `render.yaml` configuration file.
3. It will automatically set up a **Static Site** with the build command `npm install && npm run build` and set the publish directory to `./dist`.
