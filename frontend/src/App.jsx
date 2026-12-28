import React from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import WebDevelopment from "./pages/public/services/WebDevelopment";
import SoftwareDevelopment from "./pages/public/services/SoftwareDevelopment";
import MobileAppDevelopment from "./pages/public/services/MobileAppDevelopment";
import AndroidDevelopment from "./pages/public/services/AndroidDevelopment";
import IOSDevelopment from "./pages/public/services/IOSDevelopment";
import CloudComputing from "./pages/public/services/CloudComputing";
import AIMachineLearning from "./pages/public/services/AIMachineLearning";
import UIUXDesign from "./pages/public/services/UIUXDesign";
import Ecommerce from "./pages/public/services/Ecommerce";
import CRMERP from "./pages/public/services/CRMERP";
import TechnologyOverview from "./pages/public/technologies/TechnologyOverview";
import TechnologyDetail from "./pages/public/technologies/TechnologyDetail";
import Portfolio from "./pages/public/portfolio/Portfolio";
import CaseStudy from "./pages/public/portfolio/CaseStudy";
import ComingSoon from "./pages/public/ComingSoon";

function App() {
  return (
    <Routes>

      {/* Public Website Layout */}
      <Route element={<MainLayout />}>

        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* About Us */}
        <Route path="/about" element={<About />} />

        {/* Services Overview */}
        <Route path="/services" element={<Services />} />

        {/* Service Detail Pages */}
        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/software-development" element={<SoftwareDevelopment />} />
        <Route path="/services/mobile-app-development" element={<MobileAppDevelopment />} />
        <Route path="/services/android-development" element={<AndroidDevelopment />} />
        <Route path="/services/ios-development" element={<IOSDevelopment />} />
        <Route path="/services/cloud-computing" element={<CloudComputing />} />
        <Route path="/services/ai-ml" element={<AIMachineLearning />} />
        <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
        <Route path="/services/ecommerce" element={<Ecommerce />} />
        <Route path="/services/crm-erp" element={<CRMERP />} />

        {/* Technology Pages */}
        <Route path="/technologies" element={<TechnologyOverview />} />
        <Route path="/technologies/mern-stack" element={<TechnologyDetail slug="mern-stack" />} />
        <Route path="/technologies/react" element={<TechnologyDetail slug="react" />} />
        <Route path="/technologies/nodejs-express" element={<TechnologyDetail slug="nodejs-express" />} />
        <Route path="/technologies/mongodb" element={<TechnologyDetail slug="mongodb" />} />
        <Route path="/technologies/python-java" element={<TechnologyDetail slug="python-java" />} />
        <Route path="/technologies/aws-cloud" element={<TechnologyDetail slug="aws-cloud" />} />

        {/* Portfolio & Case Studies */}
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/projects" element={<Portfolio />} />
        <Route path="/portfolio/saas-analytics-platform" element={<CaseStudy slug="saas-analytics-platform" />} />
        <Route path="/portfolio/multi-vendor-marketplace" element={<CaseStudy slug="multi-vendor-marketplace" />} />
        <Route path="/portfolio/enterprise-crm-erp" element={<CaseStudy slug="enterprise-crm-erp" />} />
        <Route path="/portfolio/telehealth-mobile-app" element={<CaseStudy slug="telehealth-mobile-app" />} />
        <Route path="/portfolio/cloud-devops-modernization" element={<CaseStudy slug="cloud-devops-modernization" />} />
        <Route path="/portfolio/ai-knowledge-assistant" element={<CaseStudy slug="ai-knowledge-assistant" />} />

        {/* Temporary routes for pages we haven't built yet */}
        <Route path="*" element={<ComingSoon />} />

      </Route>

    </Routes>
  );
}

export default App;
