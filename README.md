# Vanguard Engineering Works — Industrial & Precision Engineering UI (Anduril-Style)

Built with **React 19 + Vite + Tailwind CSS v4 + Three.js + Lenis Smooth Scroll**, featuring **real HD looping industrial engineering videos and verified high-resolution engineering photography**.

## Highlights

- **Exact Anduril Visual Design System**: `#010101` deep black canvas, `#DFF140` acid-lime accents, `#8E9291` industrial mid-gray section, `#F1F0EA` warm editorial sand case studies, `#505544` tactical olive technical papers, 12-column responsive grid, and Lenis inertial smooth scrolling.
- **Real Engineering Videos & High-Res Photos** (`public/media/`):
  - Full-bleed looping HD welding & fabrication hero video with live pause/play control and plant telemetry HUD
  - Wide 3:1 flagship facility video banner (`Mega-Bay Plant 02`)
  - 7-card asymmetric engineering divisions bento showcase (`5-Axis CNC Machining`, `Heavy Welding & Platework`, `ForgeOS Digital Twin`, `Robotic Automation`, `Structural Steel & Bridges`, `Turbine & Power Works`, `Marine & Process Piping`)
  - Heavy Facilities curtain-wipe showcase (`Plant-01 Precision` & `Plant-02 Heavy Bay`) with real looping factory floor & heavy bay videos
  - Real engineering photography across Case Studies and Technical Papers
- **Interactive Three.js 3D Engineering CAD Studio**:
  - Orbit 360° around procedural 3D assemblies (`Multi-Stage Turbine Rotor`, `6-Axis Industrial Robot Arm`, `Structural Bridge Truss Span`, `ASME Pressure Vessel`, and `ForgeOS Digital Twin Globe`)
  - Switch between **Metallic CAD**, **FEA Wireframe**, and **Laser Metrology** modes, and click subsystem callouts (`01`–`03`)

## Quick Customization

Edit [`src/config/siteConfig.js`](./src/config/siteConfig.js) to customize company branding, contact RFQ emails, certifications, division media, technical specifications, case studies, and facilities.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
