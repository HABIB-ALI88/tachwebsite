import logoImg from "@assets/Tech Solution Logo Showcase.png";
import backgroundImg from "@assets/webpage background.png";
import heroWorkspaceImg from "@assets/Modern Tech Workspace with Connected Devices.png";
import dashboardImg from "@assets/Modern Productivity Dashboard Interface.png";
import mobileAppImg from "@assets/Modern Mobile App Development Scene.png";
import cloudServerImg from "@assets/Cloud Infrastructure Server Network.png";
import marketingDashboardImg from "@assets/3D Digital Marketing Analytics Dashboard.png";
import techSupportImg from "@assets/Friendly 24_7 Tech Support.png";
import founderPortraitImg from "@assets/founder-habibur-rahman.jpg";

export const siteAssets = {
  logo: logoImg,
  background: backgroundImg,
  hero: heroWorkspaceImg,
  founderPortrait: founderPortraitImg,
  services: {
    website: heroWorkspaceImg,
    webApp: dashboardImg,
    mobileApp: mobileAppImg,
    customSoftware: dashboardImg,
    cloudHosting: cloudServerImg,
    digitalMarketing: marketingDashboardImg,
    maintenanceSupport: techSupportImg,
  },
  about: techSupportImg,
} as const;
