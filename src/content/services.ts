import {
  Activity,
  Bot,
  Braces,
  ClipboardCheck,
  Smartphone,
  TestTube2,
  type LucideIcon,
} from "lucide-react";

export type ServiceContent = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  outcomes: string[];
  capabilities: string[];
  deliverables: string[];
};

export const services: ServiceContent[] = [
  {
    title: "QA Strategy & Manual Testing",
    slug: "qa-strategy",
    summary: "Reduce release risk with practical test strategy, focused coverage and clear quality reporting.",
    description:
      "Build a testing approach around product risks, release priorities and the way your team already works.",
    icon: ClipboardCheck,
    outcomes: ["Clearer release decisions", "Risk-based test coverage", "Earlier defect discovery"],
    capabilities: ["Test planning", "Functional and exploratory testing", "Regression and UAT support", "Defect triage", "Quality gates"],
    deliverables: ["Test strategy", "Test plans and scenarios", "Execution reports", "Defect findings", "Release recommendations"],
  },
  {
    title: "Web Test Automation",
    slug: "web-automation",
    summary: "Create maintainable browser automation that supports fast, dependable releases.",
    description:
      "Use Selenium or Playwright to automate high-value web workflows with reusable architecture and useful reporting.",
    icon: TestTube2,
    outcomes: ["Repeatable regression coverage", "Faster release feedback", "Lower repetitive testing effort"],
    capabilities: ["Selenium with Java", "Playwright", "Page Object Model", "Cross-browser testing", "CI integration"],
    deliverables: ["Automation framework", "Automated regression suite", "Test reports", "CI setup guidance", "Maintenance plan"],
  },
  {
    title: "Mobile Application Testing",
    slug: "mobile-testing",
    summary: "Validate iOS and Android experiences across devices, workflows and operating systems.",
    description:
      "Combine functional, compatibility and Appium-based automation to find issues that affect real users.",
    icon: Smartphone,
    outcomes: ["Broader device confidence", "Smoother mobile workflows", "More consistent releases"],
    capabilities: ["iOS and Android testing", "Functional and regression testing", "Appium automation", "Device coverage planning", "Mobile API validation"],
    deliverables: ["Compatibility matrix", "Test scenarios", "Automated workflows", "Defect evidence", "Release assessment"],
  },
  {
    title: "API & Integration Testing",
    slug: "api-testing",
    summary: "Verify APIs, integrations and data workflows before failures reach users.",
    description:
      "Test critical endpoints and system interactions for expected behaviour, edge cases and integration consistency.",
    icon: Braces,
    outcomes: ["Safer integrations", "More reliable data flows", "Earlier contract defects"],
    capabilities: ["REST API testing", "Postman collections", "Authentication and authorisation", "Negative and boundary testing", "API automation"],
    deliverables: ["API test coverage", "Postman or automated suites", "Execution reports", "Defect evidence", "Recommendations"],
  },
  {
    title: "Performance & Load Testing",
    slug: "performance-testing",
    summary: "Understand how your application behaves under realistic demand and abnormal load.",
    description:
      "Plan and execute JMeter-based tests, then turn response, throughput and resource data into practical decisions.",
    icon: Activity,
    outcomes: ["Measured system capacity", "Identified bottlenecks", "Evidence for release decisions"],
    capabilities: ["Workload modelling", "Load and stress testing", "Spike and endurance testing", "JMeter scripts", "Resource analysis"],
    deliverables: ["Test plan", "JMeter scripts", "Performance report", "Metrics analysis", "Improvement recommendations"],
  },
  {
    title: "AI-Assisted QA",
    slug: "ai-assisted-qa",
    summary: "Evaluate useful AI-assisted testing workflows while keeping validation and accountability human-led.",
    description:
      "Explore carefully scoped AI support for test ideation, test data and maintenance without overstating its limitations.",
    icon: Bot,
    outcomes: ["Faster test ideation", "Evaluated AI workflows", "Responsible adoption decisions"],
    capabilities: ["Test case ideation", "Test data generation", "AI-assisted workflow evaluation", "MCP tool experiments", "Human review"],
    deliverables: ["Use-case assessment", "Experiment plan", "Reviewed scenarios", "Security considerations", "Adoption guidance"],
  },
];
