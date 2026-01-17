# SIBOL - Smart IoT-Based Biometric Observation for Leveraged Crop Management

> ℹ️ This is the front-end portion of the app.

A modern web-based agricultural monitoring system integrated with Arduino-based IoT sensors for students, farmers, researchers, and agricultural technicians.

![SIBOL Dashboard](https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80)

## 🌱 Overview

SIBOL is a comprehensive IoT agricultural monitoring platform that provides real-time tracking of critical soil and environmental parameters to optimize crop management and detect crop stress early. The system monitors 6 key parameters with threshold-based evaluation and SMS alert notifications.

## ✨ Main Features

### 🎯 Core Functionality
- **Real-time IoT Sensor Monitoring** - Live data from Arduino-based sensors
- **6 Key Agricultural Parameters:**
  - 💧 Soil Moisture (%)
  - ⚗️ Soil pH Level
  - 🌱 Nitrogen (N) Content (mg/kg)
  - 🍃 Phosphorus (P) Content (mg/kg)
  - ⚡ Potassium (K) Content (mg/kg)
  - 🌡️ Root Zone Temperature (°C)
- **Threshold-Based Status Evaluation** - Automatic classification into Normal, Warning, and Critical states
- **Historical Data Visualization** - Interactive charts showing trends over time
- **SMS Alert Notifications** - Configurable alerts for critical conditions
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

### 🎨 User Experience
- Clean, modern agricultural/green tech theme
- Color-coded status indicators (Green: Normal, Yellow: Warning, Red: Critical)
- Real-time data updates with smooth animations
- Intuitive navigation with fixed sidebar
- Dark/light mode support (configurable in Settings)

## 📄 Pages and Sections

### 1. **Landing Page**
- Hero section with project branding
- Feature highlights
- "Enter Dashboard" call-to-action
- System overview

### 2. **Dashboard** (Main Overview)
- **Quick Stats Cards** - Summary of all 6 parameters with color-coded status
- **System Status Indicator** - Overall health status
- **Recent Alerts Panel** - Latest notifications
- **Critical Parameters Section** - Focus on parameters requiring attention
- **Last Updated Timestamp** - Real-time data freshness indicator

### 3. **Soil Assessment**
- **Soil Moisture Card** - Current readings, status, and trend
- **Soil pH Card** - pH level analysis and recommendations
- **NPK Analysis Section:**
  - Nitrogen (N) levels
  - Phosphorus (P) levels
  - Potassium (K) levels
- **Threshold Reference Table** - Normal, Warning, and Critical ranges
- **Assessment Summary** - Overall soil health evaluation

### 4. **Crop Stress Detection**
- **Temperature Monitoring** - Root zone temperature tracking
- **Stress Level Indicator** - Real-time stress classification
- **Environmental Factors Panel** - Contributing factors to crop stress
- **Moisture-Temperature Correlation** - Combined analysis
- **Recommendations Panel** - Actionable insights based on current conditions

### 5. **Historical Trends**
- **6 Interactive Line Charts** (using Recharts):
  - Soil Moisture over time
  - Soil pH trends
  - Nitrogen (N) history
  - Phosphorus (P) history
  - Potassium (K) history
  - Root Temperature trends
- **Time Range Selector** - View data from different periods
- **Export Data Options** - Download historical data (CSV format)
- **Icon-coded charts** - Visual identification with color-matched icons

### 6. **Alerts Management**
- **Unacknowledged Alerts List** - Active notifications requiring attention
- **Alert History** - Chronological record of past alerts
- **SMS Configuration** - Phone number and notification settings
- **Alert Filters** - Sort by severity, parameter, or date
- **Acknowledge Actions** - Mark alerts as read/resolved
- **Badge Counter** - Unacknowledged alert count in sidebar

### 7. **Settings**
- **Sensor Thresholds Configuration:**
  - Set min/max values for each parameter
  - Warning and Critical level customization
- **SMS Notification Settings:**
  - Enable/disable SMS alerts
  - Phone number configuration
  - Alert frequency settings
- **Display Preferences:**
  - Dark/Light mode toggle
  - Refresh interval settings
  - Chart display options
- **System Information:**
  - Connected sensor status
  - Last calibration date
  - Firmware version

### 8. **System Status**
- **IoT Connection Status** - Real-time connectivity indicator
- **Sensor Health Check** - Individual sensor operational status
- **Data Transmission Statistics** - Success rate and latency
- **System Uptime** - Time since last restart
- **Calibration Status** - Last calibration for each sensor
- **Network Information** - IP address and connection details

## 🛠️ Tech Stack

- **Frontend Framework:** React 18+ with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4.0
- **Charts:** Recharts
- **Icons:** Lucide React
- **UI Components:** Custom component library + shadcn/ui patterns
- **State Management:** React Context API
- **Architecture:** MVP (Model-View-Presenter)
  - **View:** `/src/pages/` and `/src/app/components/`
  - **Presenter:** `/src/context/SensorContext.tsx`
  - **Service:** Custom hooks in `/src/hooks/`

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher). Download [here](https://nodejs.org/en/download)
- npm or yarn package manager (automatically achieved after installing Node, ensuring the option to `"Add to PATH"` is checked during installation)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or download the repository**
   (simply click [here](https://github.com/elfinix/comms-khristoff-sibol-dashboard/archive/refs/heads/master.zip)) 

2. **Unzip the .zip file**.

3. **Open the unzipped file's folder in VS Code.**

5. **Open a terminal in VS Code. Then, install dependencies by typing**
   ```bash
   cd comms-khristoff-sibol-dashboard
   ```
   
   ```bash
   npm install
   ```

## 💻 Running the Application

### Local Development (Same Computer)

Run the development server. Type the following on the same terminal:

```bash
npm run dev
```

The application will be available at:
- **Local:** `http://localhost:5173`

**Troubleshooting:**
- If connection fails, try restarting the dev server
- Ensure your phone is not using mobile data
- Check if your router has AP Isolation enabled (disable it)
- Try accessing `http://YOUR_IP:5173` instead of `localhost:5173`

## 📁 Project Structure

```
sibol-monitoring/
├── src/
│   ├── app/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── ui/           # Base UI components (buttons, cards, etc.)
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── SensorCard.tsx
│   │   │   ├── SensorChart.tsx
│   │   │   ├── AlertItem.tsx
│   │   │   └── ...
│   │   └── App.tsx           # Main application component
│   ├── pages/                # Page components
│   │   ├── LandingPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── SoilAssessmentPage.tsx
│   │   ├── CropStressPage.tsx
│   │   ├── HistoryPage.tsx
│   │   ├── AlertsPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── SystemStatusPage.tsx
│   ├── context/              # React Context (Presenter layer)
│   │   └── SensorContext.tsx
│   ├── hooks/                # Custom React hooks (Service layer)
│   │   └── useSensorData.ts
│   ├── types/                # TypeScript type definitions
│   │   └── sensor.ts
│   ├── styles/               # Global styles
│   │   ├── fonts.css
│   │   └── theme.css
│   └── main.tsx              # Application entry point
├── public/                   # Static assets
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## 🔌 IoT Integration

Currently, the application uses **mock sensor data** for demonstration purposes. To integrate with real Arduino-based IoT sensors:

1. Set up your Arduino with sensors for:
   - Soil moisture sensor
   - pH sensor
   - NPK sensor
   - Temperature sensor

2. Create a backend API (Node.js/Express, Python/Flask, etc.) to:
   - Receive data from Arduino via serial/WiFi
   - Store data in a database
   - Provide REST API endpoints

3. Update the `useSensorData.ts` hook to:
   - Fetch real data from your API
   - Handle WebSocket connections for real-time updates
   - Implement error handling and retry logic

4. Configure SMS gateway integration for alerts:
   - Twilio, AWS SNS, or similar service
   - Add backend endpoint to send SMS notifications

## 🎯 Future Enhancements

- [ ] Real Arduino IoT sensor integration
- [ ] Backend API with database persistence
- [ ] User authentication and multi-user support
- [ ] Advanced analytics and machine learning predictions
- [ ] Email notifications
- [ ] Weather API integration
- [ ] Crop recommendation system
- [ ] Multi-language support
- [ ] Data export (PDF reports, Excel)

## 📝 License

This project is developed as part of an educational/research initiative for agricultural technology advancement.

## 👥 Target Users

- 🎓 **Students** - Learn IoT and agricultural technology
- 🌾 **Farmers** - Monitor crop health and optimize yields
- 🔬 **Researchers** - Collect and analyze agricultural data
- 🛠️ **Agricultural Technicians** - Provide data-driven recommendations

## 🤝 Contributing

This is an educational project. Contributions, suggestions, and feedback are welcome!

## 📞 Support

For questions or issues, please refer to the project documentation or contact the development person.

---

**Good luck with your project, guys!** 🌱
