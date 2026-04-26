const workflowData = {
  "jira-ticket-summarization": {
    name: "Jira Ticket Summarization",
    badge: "High Value",
    kpis: {
      weeklyUsage: "1,240 runs/week",
      activeUsers: "86 users",
      timeSaved: "11.5 hrs/week",
      valueScore: "91 / 100"
    },
    rolloutPlan: {
      targetTeam: "Support Operations + CSM Escalation Desk",
      triggerMoment: "Before daily escalation standup and weekly service review",
      enablementMotion: "30-minute enablement session + Jira summary template rollout",
      adoptionGoal: "80% of escalated tickets use standardized AI summaries in 45 days",
      successMetric: "25% faster first-response on escalated customer issues",
      expansionOpportunity: "$150K ARR protected via faster resolution for strategic accounts"
    },
    contextDoc: {
      goal: "Standardize triage summaries so customer-facing teams reduce response friction and protect renewal confidence.",
      whenToUse: "Use for Sev-1/Sev-2 tickets, renewal-risk escalations, and high-visibility customer incidents.",
      aiInstructions:
        "Generate a 5-part summary: issue, customer impact, blocker, owner action, and next checkpoint. Keep output under 120 words.",
      bestPractices: [
        "Always include SLA status and impacted account tier.",
        "Flag unresolved blockers that could impact renewal timelines.",
        "Use direct action language so owners can execute immediately."
      ],
      expectedOutput:
        "A concise escalation brief that is reusable in Jira, Slack, and weekly CSM account updates."
    }
  },
  "confluence-knowledge-search": {
    name: "Confluence Knowledge Search",
    badge: "Scaling",
    kpis: {
      weeklyUsage: "980 runs/week",
      activeUsers: "74 users",
      timeSaved: "9.2 hrs/week",
      valueScore: "86 / 100"
    },
    rolloutPlan: {
      targetTeam: "Customer Success + Enablement",
      triggerMoment: "Prior to customer calls, QBR prep, and success plan follow-ups",
      enablementMotion: "Playbook integration + prompt library embedded in CSM workflow",
      adoptionGoal: "70% of CSM prep workflows use source-backed AI lookup in 30 days",
      successMetric: "35% reduction in prep time for strategic customer meetings",
      expansionOpportunity: "$110K ARR upside from improved high-value feature activation"
    },
    contextDoc: {
      goal: "Create a repeatable knowledge retrieval workflow that improves recommendation quality and feature adoption.",
      whenToUse: "Use whenever CSMs need authoritative product/process guidance during customer-facing prep.",
      aiInstructions:
        "Search approved Confluence spaces, return top evidence, and produce a response with cited sources and feature activation recommendations.",
      bestPractices: [
        "Prefer recently updated, customer-facing documentation.",
        "Include page references for trust and auditability.",
        "Separate confirmed guidance from assumptions."
      ],
      expectedOutput:
        "A source-cited guidance brief with recommended next best actions and relevant feature usage opportunities."
    }
  },
  "sprint-planning-assistant": {
    name: "Sprint Planning Assistant",
    badge: "Emerging",
    kpis: {
      weeklyUsage: "610 runs/week",
      activeUsers: "49 users",
      timeSaved: "7.8 hrs/week",
      valueScore: "80 / 100"
    },
    rolloutPlan: {
      targetTeam: "Product + Engineering Leadership",
      triggerMoment: "Sprint planning and roadmap prioritization checkpoints",
      enablementMotion: "Pilot in 2 squads + weekly planning review cadence",
      adoptionGoal: "50% of sprint plans include AI-prioritized scope recommendations in 60 days",
      successMetric: "20% faster delivery of adoption-driving roadmap items",
      expansionOpportunity: "$220K ARR pipeline influenced by accelerated feature delivery"
    },
    contextDoc: {
      goal: "Standardize sprint prioritization around customer outcomes to increase adoption and expansion readiness.",
      whenToUse: "Use at sprint kickoff and roadmap tradeoff sessions for customer-facing initiatives.",
      aiInstructions:
        "Analyze backlog items and return prioritized scope, delivery risk, customer impact, and sequencing guidance.",
      bestPractices: [
        "Ground recommendations in historical velocity and team capacity.",
        "Call out dependencies that threaten strategic account commitments.",
        "Include one conservative and one growth-oriented scope option."
      ],
      expectedOutput:
        "A sprint planning brief with clear priority rationale tied to adoption outcomes and expansion ARR potential."
    }
  }
};

const kpiData = [
  {
    title: "Search-to-Action Rate",
    status: "Strong",
    statusClass: "status-good",
    metric: "64%",
    description: "Searches that convert into guided workflow execution and product adoption."
  },
  {
    title: "Workflow Acceleration",
    status: "Rising",
    statusClass: "status-warn",
    metric: "2.3x",
    description: "Speed gain when teams use standardized AI workflow playbooks."
  },
  {
    title: "Cross-Product Adoption",
    status: "Healthy",
    statusClass: "status-good",
    metric: "47%",
    description: "Accounts using multiple workflows, signaling stronger retention and expansion potential."
  }
];

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function renderKpis() {
  const kpiCardsContainer = document.getElementById("kpi-cards");
  kpiCardsContainer.innerHTML = kpiData
    .map(
      (kpi) => `
      <article class="card kpi-card">
        <div class="card-topline">
          <h3>${kpi.title}</h3>
          <span class="status ${kpi.statusClass}">${kpi.status}</span>
        </div>
        <p class="metric">${kpi.metric}</p>
        <p class="muted">${kpi.description}</p>
      </article>
    `
    )
    .join("");
}

function renderWorkflowCards(accountName) {
  const workflowListContainer = document.getElementById("workflow-list");
  workflowListContainer.innerHTML = Object.entries(workflowData)
    .map(
      ([key, workflow]) => `
      <article class="card workflow-card" data-workflow="${key}" tabindex="0" role="button" aria-label="${workflow.name}">
        <div class="card-topline">
          <h3>${workflow.name}</h3>
          <span class="status status-neutral">${workflow.badge}</span>
        </div>
        <dl class="detail-list">
          <div><dt>Weekly Usage</dt><dd>${workflow.kpis.weeklyUsage}</dd></div>
          <div><dt>Active Users</dt><dd>${workflow.kpis.activeUsers}</dd></div>
          <div><dt>Estimated Time Saved</dt><dd>${workflow.kpis.timeSaved}</dd></div>
          <div><dt>Value Score</dt><dd>${workflow.kpis.valueScore}</dd></div>
        </dl>
      </article>
    `
    )
    .join("");

  const cards = workflowListContainer.querySelectorAll(".workflow-card");
  cards.forEach((card) => {
    const selectCard = () => {
      const workflowKey = card.dataset.workflow;
      const params = new URLSearchParams({
        account: accountName,
        workflow: workflowKey
      });
      window.location.href = `workflow.html?${params.toString()}`;
    };
    card.addEventListener("click", selectCard);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectCard();
      }
    });
  });
}

function renderRolloutPlan(workflowKey) {
  const rolloutPlanList = document.getElementById("rollout-plan-list");
  const { rolloutPlan } = workflowData[workflowKey];
  rolloutPlanList.innerHTML = `
    <li><strong>Target Team:</strong> ${rolloutPlan.targetTeam}</li>
    <li><strong>Trigger Moment:</strong> ${rolloutPlan.triggerMoment}</li>
    <li><strong>Enablement Motion:</strong> ${rolloutPlan.enablementMotion}</li>
    <li><strong>Adoption Goal:</strong> ${rolloutPlan.adoptionGoal}</li>
    <li><strong>Success Metric:</strong> ${rolloutPlan.successMetric}</li>
    <li><strong>Expansion Opportunity:</strong> ${rolloutPlan.expansionOpportunity}</li>
  `;
}

function renderContextDoc(workflowKey) {
  const contextDocContainer = document.getElementById("context-doc-content");
  const { name, contextDoc } = workflowData[workflowKey];
  contextDocContainer.innerHTML = `
    <h3>${name}</h3>
    <section class="doc-section">
      <h4>Workflow Name</h4>
      <p>${name}</p>
    </section>
    <section class="doc-section">
      <h4>Goal</h4>
      <p>${contextDoc.goal}</p>
    </section>
    <section class="doc-section">
      <h4>When to Use</h4>
      <p>${contextDoc.whenToUse}</p>
    </section>
    <section class="doc-section">
      <h4>AI Instructions</h4>
      <p>${contextDoc.aiInstructions}</p>
    </section>
    <section class="doc-section">
      <h4>Best Practices</h4>
      <ul>${contextDoc.bestPractices.map((item) => `<li>${item}</li>`).join("")}</ul>
    </section>
    <section class="doc-section">
      <h4>Expected Output</h4>
      <p>${contextDoc.expectedOutput}</p>
    </section>
  `;
}

function addPdfSection(doc, options) {
  const { label, text, yPos, pageWidth, margin, bodyFontSize, lineHeight } = options;
  let cursorY = yPos;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(label, margin, cursorY);
  cursorY += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(bodyFontSize);
  const wrappedLines = doc.splitTextToSize(text, pageWidth - margin * 2);
  doc.text(wrappedLines, margin, cursorY);
  cursorY += wrappedLines.length * lineHeight + 5;

  return cursorY;
}

function downloadContextDocPdf(accountName, workflowKey) {
  if (!workflowKey || !workflowData[workflowKey]) {
    return;
  }

  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert("PDF library failed to load. Please refresh and try again.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const workflow = workflowData[workflowKey];
  const { contextDoc } = workflow;

  const pageHeight = pdf.internal.pageSize.getHeight();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 16;
  const bodyFontSize = 11;
  const lineHeight = 5;
  let y = 18;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(16);
  pdf.text("Rovo AI Workflow Context Doc", margin, y);
  y += 10;

  y = addPdfSection(pdf, {
    label: "Account Name",
    text: accountName,
    yPos: y,
    pageWidth,
    margin,
    bodyFontSize,
    lineHeight
  });

  y = addPdfSection(pdf, {
    label: "Workflow Name",
    text: workflow.name,
    yPos: y,
    pageWidth,
    margin,
    bodyFontSize,
    lineHeight
  });

  const sections = [
    { label: "Goal", text: contextDoc.goal },
    { label: "When to Use", text: contextDoc.whenToUse },
    { label: "AI Instructions", text: contextDoc.aiInstructions },
    {
      label: "Best Practices",
      text: contextDoc.bestPractices.map((item) => `- ${item}`).join("\n")
    },
    { label: "Expected Output", text: contextDoc.expectedOutput }
  ];

  sections.forEach((section) => {
    if (y > pageHeight - 28) {
      pdf.addPage();
      y = 18;
    }
    y = addPdfSection(pdf, {
      label: section.label,
      text: section.text,
      yPos: y,
      pageWidth,
      margin,
      bodyFontSize,
      lineHeight
    });
  });

  const accountSlug = accountName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const workflowSlug = workflow.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  pdf.save(`rovo-context-doc-${accountSlug}-${workflowSlug}.pdf`);
}

function initSearchPage() {
  const accountForm = document.getElementById("account-form");
  if (!accountForm) return;
  const accountNameInput = document.getElementById("account-name");
  const landingMessage = document.getElementById("landing-message");

  accountForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const accountName = accountNameInput.value.trim();
    if (!accountName) {
      landingMessage.textContent = "Enter an account name to analyze.";
      return;
    }
    const params = new URLSearchParams({ account: accountName });
    window.location.href = `dashboard.html?${params.toString()}`;
  });
}

function initDashboardPage() {
  const dashboardAccountName = document.getElementById("dashboard-account-name");
  if (!dashboardAccountName) return;
  const newSearchBtn = document.getElementById("new-search-btn");
  const accountName = getQueryParam("account");

  if (!accountName) {
    window.location.href = "index.html";
    return;
  }

  dashboardAccountName.textContent = accountName;
  renderKpis();
  renderWorkflowCards(accountName);
  newSearchBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

function initWorkflowPage() {
  const workflowAccountName = document.getElementById("workflow-account-name");
  if (!workflowAccountName) return;

  const workflowNameEl = document.getElementById("workflow-name");
  const backToDashboardBtn = document.getElementById("back-to-dashboard-btn");
  const newSearchBtn = document.getElementById("new-search-btn");
  const downloadContextPdfBtn = document.getElementById("download-context-pdf-btn");

  const accountName = getQueryParam("account");
  const workflowKey = getQueryParam("workflow");
  const workflow = workflowData[workflowKey];

  if (!accountName || !workflowKey || !workflow) {
    window.location.href = "index.html";
    return;
  }

  workflowAccountName.textContent = accountName;
  workflowNameEl.textContent = workflow.name;
  renderRolloutPlan(workflowKey);
  renderContextDoc(workflowKey);

  backToDashboardBtn.addEventListener("click", () => {
    const params = new URLSearchParams({ account: accountName });
    window.location.href = `dashboard.html?${params.toString()}`;
  });

  newSearchBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });

  downloadContextPdfBtn.addEventListener("click", () => {
    downloadContextDocPdf(accountName, workflowKey);
  });
}

initSearchPage();
initDashboardPage();
initWorkflowPage();
