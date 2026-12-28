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
import Blog from "./pages/public/blog/Blog";
import BlogDetail from "./pages/public/blog/BlogDetail";
import Industries from "./pages/public/industries/Industries";
import Careers from "./pages/public/careers/Careers";
import Contact from "./pages/public/contact/Contact";
import RequestQuote from "./pages/public/requestQuote/RequestQuote";
import FAQs from "./pages/public/faqs/FAQs";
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

        {/* Blog */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/choosing-the-right-stack-for-a-modern-web-app" element={<BlogDetail slug="choosing-the-right-stack-for-a-modern-web-app" />} />
        <Route path="/blog/react-component-architecture-that-scales" element={<BlogDetail slug="react-component-architecture-that-scales" />} />
        <Route path="/blog/building-secure-nodejs-express-apis" element={<BlogDetail slug="building-secure-nodejs-express-apis" />} />
        <Route path="/blog/mongodb-data-modeling-lessons-for-growing-apps" element={<BlogDetail slug="mongodb-data-modeling-lessons-for-growing-apps" />} />
        <Route path="/blog/a-practical-guide-to-aws-deployment-for-small-teams" element={<BlogDetail slug="a-practical-guide-to-aws-deployment-for-small-teams" />} />
        <Route path="/blog/practical-ai-features-that-improve-business-workflows" element={<BlogDetail slug="practical-ai-features-that-improve-business-workflows" />} />
        <Route path="/blog/accessibility-checks-every-frontend-team-should-make" element={<BlogDetail slug="accessibility-checks-every-frontend-team-should-make" />} />
        <Route path="/blog/why-mern-remains-a-practical-choice-for-saas" element={<BlogDetail slug="why-mern-remains-a-practical-choice-for-saas" />} />

        {/* Industries */}
        <Route path="/industries" element={<Industries />} />

        {/* Careers */}
        <Route path="/careers" element={<Careers />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Request a Quote */}
        <Route path="/request-quote" element={<RequestQuote />} />

        {/* FAQs */}
        <Route path="/faqs" element={<FAQs />} />

        {/* Temporary routes for pages we haven't built yet */}
        <Route path="*" element={<ComingSoon />} />

      </Route>

    </Routes>
  );
}

export default App;
