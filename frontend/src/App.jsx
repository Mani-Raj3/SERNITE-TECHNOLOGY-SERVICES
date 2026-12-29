import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

import Home from "./pages/public/Home";
import ComingSoon from "./pages/public/ComingSoon";

const About = lazy(() => import("./pages/public/About"));
const Services = lazy(() => import("./pages/public/Services"));
const WebDevelopment = lazy(() => import("./pages/public/services/WebDevelopment"));
const SoftwareDevelopment = lazy(() => import("./pages/public/services/SoftwareDevelopment"));
const MobileAppDevelopment = lazy(() => import("./pages/public/services/MobileAppDevelopment"));
const AndroidDevelopment = lazy(() => import("./pages/public/services/AndroidDevelopment"));
const IOSDevelopment = lazy(() => import("./pages/public/services/IOSDevelopment"));
const CloudComputing = lazy(() => import("./pages/public/services/CloudComputing"));
const AIMachineLearning = lazy(() => import("./pages/public/services/AIMachineLearning"));
const UIUXDesign = lazy(() => import("./pages/public/services/UIUXDesign"));
const Ecommerce = lazy(() => import("./pages/public/services/Ecommerce"));
const CRMERP = lazy(() => import("./pages/public/services/CRMERP"));
const TechnologyOverview = lazy(() => import("./pages/public/technologies/TechnologyOverview"));
const TechnologyDetail = lazy(() => import("./pages/public/technologies/TechnologyDetail"));
const Portfolio = lazy(() => import("./pages/public/portfolio/Portfolio"));
const CaseStudy = lazy(() => import("./pages/public/portfolio/CaseStudy"));
const Blog = lazy(() => import("./pages/public/blog/Blog"));
const BlogDetail = lazy(() => import("./pages/public/blog/BlogDetail"));
const Industries = lazy(() => import("./pages/public/industries/Industries"));
const Careers = lazy(() => import("./pages/public/careers/Careers"));
const Contact = lazy(() => import("./pages/public/contact/Contact"));
const RequestQuote = lazy(() => import("./pages/public/requestQuote/RequestQuote"));
const FAQs = lazy(() => import("./pages/public/faqs/FAQs"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));

function App() {
  return (
    <Suspense
      fallback={
        <div className="page-loader" role="status" aria-live="polite">
          <span className="page-loader-spinner" aria-hidden="true" />
          Loading page...
        </div>
      }
    >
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

          {/* Fallback for unknown routes */}
          <Route path="*" element={<ComingSoon />} />

        </Route>

        {/* Authentication Layout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

      </Routes>
    </Suspense>
  );
}

export default App;
