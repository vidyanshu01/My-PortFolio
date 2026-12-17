import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";

const portfolioDataSrc = readFileSync(
  path.resolve(import.meta.dirname, "../src/data/portfolio.ts"),
  "utf8"
);

test("portfolio data includes all 5 required projects and flagship AgentX", () => {
  const requiredSlugs = [
    "agentx",
    "reviewiq",
    "cloudimage",
    "phishing-detection",
    "credit-risk-loan-decisioning",
  ];
  for (const slug of requiredSlugs) {
    assert.ok(
      portfolioDataSrc.includes(`slug: "${slug}"`),
      `Missing project slug: ${slug}`
    );
  }

  assert.ok(portfolioDataSrc.includes("isFlagship: true"));
  assert.ok(portfolioDataSrc.includes("Vidyanshu Kushawaha"));
  assert.ok(portfolioDataSrc.includes('phone: "+918948279632"'));
  assert.ok(portfolioDataSrc.includes('whatsappUrl: "https://wa.me/918948279632"'));
  assert.ok(portfolioDataSrc.includes("7.43 / 10"));
  assert.ok(portfolioDataSrc.includes("22,637"));
  assert.ok(portfolioDataSrc.includes("81.89%"));
});

test("portfolio data includes verified GitHub and live deployment URLs", () => {
  const verifiedUrls = [
    "https://github.com/vidyanshu01/ReviewIQ",
    "https://github.com/vidyanshu01/cloud-image-processor",
    "https://github.com/vidyanshu01/networksecurity",
    "https://github.com/vidyanshu01/Credit-Risk",
    "https://reviewiq-eyb6happbrhw4eoyzzngdtq.streamlit.app/",
    "https://cloud-image-processor-nine.vercel.app/login",
    "https://cloudimage-api-latest.onrender.com",
  ];

  for (const url of verifiedUrls) {
    assert.ok(
      portfolioDataSrc.includes(url),
      `Missing verified URL: ${url}`
    );
  }
});

test("skills data matches all 4 required categories", () => {
  for (const cat of [
    'title: "Programming"',
    'title: "AI & Machine Learning"',
    'title: "Backend Development"',
    'title: "Infrastructure & Tools"',
  ]) {
    assert.ok(portfolioDataSrc.includes(cat), `Missing skill category: ${cat}`);
  }
});
