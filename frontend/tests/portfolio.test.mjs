import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import path from "node:path";

const portfolioDataSrc = readFileSync(
  path.resolve(import.meta.dirname, "../src/data/portfolio.ts"),
  "utf8"
);

test("portfolio data includes all 5 required projects and verified details", () => {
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

  assert.ok(portfolioDataSrc.includes("Vidyanshu Kushawaha"));
  assert.ok(portfolioDataSrc.includes("7.43 / 10"));
  assert.ok(portfolioDataSrc.includes("22,637"));
  assert.ok(portfolioDataSrc.includes("81.89%"));
  assert.ok(
    portfolioDataSrc.includes("https://cloud-image-processor-nine.vercel.app/login")
  );
  assert.ok(
    portfolioDataSrc.includes("https://cloudimage-api-latest.onrender.com")
  );
});

test("portfolio data uses no fabricated GitHub repository URLs", () => {
  const repoMatches = portfolioDataSrc.match(/githubUrl:\s*"[^"]+"/g);
  assert.equal(repoMatches, null, "Expected githubUrl to remain null placeholder until verified");
});

test("skills data matches all 4 required categories", () => {
  for (const cat of [
    'title: "Programming"',
    'title: "AI & Machine Learning"',
    'title: "Backend Development"',
    'title: "AI Infrastructure & Tools"',
  ]) {
    assert.ok(portfolioDataSrc.includes(cat), `Missing skill category: ${cat}`);
  }
});
