export type ProjectVideo = {
  src: string
  /** 720p copy for phones. */
  srcSmall: string
  poster: string
  captions: string
  length: string
}

export type Project = {
  slug: string
  title: string
  eyebrow: string
  description: string
  problem: string
  engineering: string[]
  reliability?: string
  technologies: string[]
  github: string
  image: string
  imageAlt: string
  video?: ProjectVideo
  /** Public dashboard. When set, `image` is a chart and is shown whole. */
  dashboard?: string
  featured: boolean
}

export type Certification = {
  title: string
  issuer: string
  issuedAt?: string
  credentialId?: string
  recognition?: string
  verificationUrl?: string
  certificateUrl?: string
  skills: string[]
}

export type Contribution = {
  ecosystem: string
  pullRequest: string
  title?: string
  status: "Merged" | "Open" | "Closed — Not Merged" | "Merged collaborative contribution"
  url: string
}

export const profile = {
  email: "shriprasadpatil8@gmail.com",
  github: "https://github.com/Shriprasad-P",
  linkedin: "https://www.linkedin.com/in/shriprasadpatil2001",
  huggingFace: "https://huggingface.co/Shriprasad-P",
}

export const projects: Project[] = [
  {
    slug: "paperlens",
    title: "PaperLens",
    eyebrow: "AI Research Intelligence Platform",
    description: "Turn research papers into visual, evidence-grounded, verifiable explanations.",
    problem: "Dense research papers make it difficult to trace claims back to the source material while reading, comparing, and synthesizing work.",
    engineering: [
      "Separates ingestion, parsing, provenance, extraction, verification, and rendering into explicit stages.",
      "Combines lexical BM25 and optional semantic retrieval with hybrid reciprocal-rank fusion.",
      "Supports evidence registry artifacts, paper-aware chat, workspaces, comparison, citation graphs, and a bounded research agent.",
    ],
    reliability: "Claims remain explicitly unverified when evidence or model credentials are unavailable; evaluation reports are preliminary by design.",
    technologies: ["Next.js", "FastAPI", "Python", "RAG", "Agents", "PostgreSQL", "Docker", "Tauri"],
    github: "https://github.com/Shriprasad-P/Paper-Lens",
    image: "/abstract-memory-storage-visualization.jpg",
    imageAlt: "Abstract layered visualization representing a research evidence system",
    video: { src: "/demos/paperlens.mp4", srcSmall: "/demos/paperlens-720.mp4", poster: "/demos/paperlens.webp", captions: "/demos/paperlens.vtt", length: "30 seconds" },
    featured: true,
  },
  {
    slug: "agentdock",
    title: "CodeForge-AI (AgentDock)",
    eyebrow: "Secure AI Coding Agent Platform",
    description: "A secure coding-agent platform where AI agents work inside isolated sandboxes, validate changes, and open approval-gated GitHub pull requests.",
    problem: "AI coding workflows need a controlled path from repository access through edits, validation, and human-approved publication.",
    engineering: [
      "Runs a bounded inspect → edit → validate loop through constrained tools in ephemeral Docker sandboxes.",
      "Connects GitHub App installations and repository permissions to ownership-aware execution jobs.",
      "Streams authenticated run status, tool activity, and output through WebSockets with REST recovery.",
    ],
    reliability: "Uses Argon2id password hashing, hashed session tokens, rate limiting, signature-verified webhooks, bounded logs, cancellation, and approval-gated Git operations.",
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Docker", "WebSockets", "LLM Agents", "GitHub API"],
    github: "https://github.com/Shriprasad-P/CodeForge-AI",
    image: "/futuristic-data-dashboard-dark-minimal.jpg",
    imageAlt: "Abstract dark data dashboard visual representing a coding-agent control plane",
    video: { src: "/demos/agentdock.mp4", srcSmall: "/demos/agentdock-720.mp4", poster: "/demos/agentdock.webp", captions: "/demos/agentdock.vtt", length: "45 seconds" },
    featured: true,
  },
  {
    slug: "ai-agents-github",
    title: "AI Coding Agents on GitHub",
    eyebrow: "Big Data Analysis",
    description: "Measures how much code AI agents now submit on GitHub, and what happens to it, from 64 million public events.",
    problem: "AI agents open more pull requests every month, but the usual public source had lost most of its recent events, so the numbers could not be trusted.",
    engineering: [
      "Processes 64 million events (41 GB) with PySpark into a star schema of 4.6 million pull requests.",
      "Finds that five agents open about 1 in 6 new pull requests, up from 12% in September to 16% in late December 2026.",
      "Checks 5,000 sampled pull requests through the GitHub API: 94% of Claude Code's were merged, but 89% of those had no review.",
    ],
    reliability: "Shares are a minimum, because an agent on an ordinary branch name is not counted. 14% of the sample could not be checked. Spark ran on one machine, not a cluster.",
    technologies: ["PySpark", "Parquet", "Python", "GitHub GraphQL API", "Tableau", "pytest"],
    github: "https://github.com/Shriprasad-P/ai-agents-github",
    image: "/projects/ai-agents-merge-rates.png",
    imageAlt: "Bar charts by agent. Merged: Claude Code 94%, Codex 90%, everyone else 85%, Cursor 78%, Devin 76%, Copilot 70%. Merged with no review: from 89% for Claude Code to 50% for Copilot.",
    dashboard: "https://public.tableau.com/app/profile/shriprasad.patil/viz/AIcodingagentsonGitHub/AIagentsopen1in6newpullrequestsandmostgetmergedwithnoreview",
    featured: true,
  },
  {
    slug: "upi-payments-analysis",
    title: "UPI Payments Analysis",
    eyebrow: "Data Analysis",
    description: "Shows where a payments app should grow next, using 40.4 billion PhonePe payments across 36 states.",
    problem: "Growth is slowing, and signing up more merchants looks like the obvious fix. The data does not support it.",
    engineering: [
      "Models about 5,100 public files as a star schema and answers five questions in SQL with CTEs and window functions.",
      "Finds six states that together sit about 5 billion payments a quarter below the national usage rate.",
      "Shows that merchant cover does not explain usage: the correlation is -0.06 across 19 large states.",
    ],
    reliability: "Every district and category total matches its state total. The data covers PhonePe only, not all UPI, and counts registered users rather than active ones.",
    technologies: ["SQL", "Python", "Pandas", "Excel", "Tableau", "pytest"],
    github: "https://github.com/Shriprasad-P/upi-payments-analysis",
    image: "/projects/upi-usage-gap.png",
    imageAlt: "Bar chart of extra payments a quarter if usage rose to the national average: Uttar Pradesh 1,380 million, Tamil Nadu 1,109, Gujarat 773, West Bengal 605, Kerala 592, Punjab 512",
    dashboard: "https://public.tableau.com/app/profile/shriprasad.patil/viz/UPIusagegapbystatePhonePePulse/SixstatesholdmostofUPIsusagegaponPhonePe",
    featured: true,
  },
  {
    slug: "deepvisionsuit",
    title: "DeepVision Suite",
    eyebrow: "Computer Vision & Explainable AI",
    description: "A PyTorch image-classification system that pairs custom ResNet modeling with interpretable visual diagnostics.",
    problem: "Image classifiers are more useful when their predictions can be inspected, explained, tested, and served consistently.",
    engineering: [
      "Trains a custom residual network on Tiny ImageNet and exports models for ONNX-based inference.",
      "Includes Grad-CAM, feature-map, filter, and architecture visualizations alongside FastAPI serving and Docker packaging.",
    ],
    technologies: ["Python", "PyTorch", "ResNet", "Tiny ImageNet", "Grad-CAM", "FastAPI", "ONNX", "Docker"],
    github: "https://github.com/Shriprasad-P/DeepVisionSuit",
    image: "/abstract-neural-network-visualization-dark-theme.jpg",
    imageAlt: "Abstract neural-network visualization representing explainable computer vision",
    video: { src: "/demos/deepvision-suite.mp4", srcSmall: "/demos/deepvision-suite-720.mp4", poster: "/demos/deepvision-suite.webp", captions: "/demos/deepvision-suite.vtt", length: "43 seconds" },
    featured: true,
  },
  {
    slug: "interviewgenie",
    title: "InterviewGenie",
    eyebrow: "AI Voice Interview Practice",
    description: "Practice a job interview out loud with an AI interviewer, then get a scored report that shows what to improve.",
    problem: "Reading sample questions does not prepare you to answer out loud, and it is hard to judge your own answers.",
    engineering: [
      "Runs spoken interviews through ElevenLabs voice agents, using signed URLs so the API key stays on the server.",
      "Uses Gemini to write questions for the chosen role, level, and topics, and to score the transcript across five skills.",
      "Marks skills that score below 70, suggests study resources for them, and exports the report as a PDF.",
    ],
    reliability: "If Gemini fails or is too slow, the app returns a basic backup report and labels it as one. The demo video uses real app screens with sample interview data.",
    technologies: ["Next.js", "TypeScript", "ElevenLabs", "Gemini", "Firebase", "Clerk", "Tailwind CSS"],
    github: "https://github.com/Shriprasad-P/ai_mock_interview",
    image: "/demos/interviewgenie.webp",
    imageAlt: "Interview feedback report with an overall score and a score for each skill",
    video: { src: "/demos/interviewgenie.mp4", srcSmall: "/demos/interviewgenie-720.mp4", poster: "/demos/interviewgenie.webp", captions: "/demos/interviewgenie.vtt", length: "45 seconds" },
    featured: true,
  },
]

export const openTelemetry = {
  ecosystem: "OpenTelemetry Python",
  status: "3 Merged",
  summary: "OpenTelemetry is an open standard for collecting traces, metrics, and logs from software.",
  pullRequests: [
    { number: "PR #5654", repository: "opentelemetry-python", explanation: "Exporters that use gRPC ignore any path in the endpoint address, so a wrong address was easy to miss. The exporter now shows a warning when the address includes a path.", url: "https://github.com/open-telemetry/opentelemetry-python/pull/5654" },
    { number: "PR #5018", repository: "opentelemetry-python-contrib", explanation: "An ASGI test depended on timing, so it could fail on a slow machine. It now checks directly that the server span ends before the background task starts.", url: "https://github.com/open-telemetry/opentelemetry-python-contrib/pull/5018" },
    { number: "PR #4928", repository: "opentelemetry-python-contrib", explanation: "Botocore tests could fail when an old version of vcrpy ran with a newer aiohttp. Pinning a compatible vcrpy version fixed the test setup.", url: "https://github.com/open-telemetry/opentelemetry-python-contrib/pull/4928" },
  ],
}

export const mergedContributions: Contribution[] = [
  { ecosystem: "pytest", pullRequest: "PR #14845", title: "docs: endorse pytest-skip-slow plugin", status: "Merged", url: "https://github.com/pytest-dev/pytest/pull/14845" },
  { ecosystem: "Hiero Analytics", pullRequest: "PR #351", title: "feat: add fail-fast option to full pipeline run", status: "Merged", url: "https://github.com/hiero-hackers/analytics/pull/351" },
  { ecosystem: "CAMEL-AI", pullRequest: "PR #4265", title: "fix(mcp): preserve multiple tool result content blocks", status: "Merged", url: "https://github.com/camel-ai/camel/pull/4265" },
  { ecosystem: "Judgment Pack", pullRequest: "PR #38", title: "test: cover JSON Pointer escaping", status: "Merged", url: "https://github.com/Judgment-Pack/judgment-pack-spec/pull/38" },
]

export const activeContributions: Contribution[] = [
  { ecosystem: "n8n", pullRequest: "PR #35544", status: "Open", url: "https://github.com/n8n-io/n8n/pull/35544" },
  { ecosystem: "Poetry", pullRequest: "PR #11007", status: "Open", url: "https://github.com/python-poetry/poetry/pull/11007" },
]

export const collaborativeContribution: Contribution = {
  ecosystem: "Octo",
  pullRequest: "PR #1",
  title: "Add EO pipeline, Hugging Face app, and MLOps infrastructure",
  status: "Merged collaborative contribution",
  url: "https://github.com/githubbermoon/octo/pull/1",
}

export const priorContribution: Contribution = {
  ecosystem: "FastAPI",
  pullRequest: "PR #16147",
  title: "Proposed a regression-tested fix for ServerSentEvent response-model include/exclude behavior.",
  status: "Closed — Not Merged",
  url: "https://github.com/fastapi/fastapi/pull/16147",
}

export const aiLab = {
  title: "Feedback-Driven Image Pipeline",
  description: "A local feedback-driven image-generation experiment that enhances prompts, generates images, scores outputs with a vision critic, and performs a repair pass.",
  architecture: ["User prompt", "Qwen3-4B enhancement", "Bonsai 4B generation", "Vision critic", "Qwen3-4B repair"],
  technologies: ["Ollama", "Qwen3", "Hugging Face MLX", "Streamlit", "Local inference"],
  github: "https://github.com/Shriprasad-P/FeedbackDrivenImagePipeline",
}

export const recodResearch = {
  title: "ReCoD: A Lightweight Framework for Hallucination Detection in Large Language Models",
  summary: "Language models can give false answers that sound correct. ReCoD (Retrieval-Confidence Detector) checks how unsure a model seems, and looks up outside facts only when that doubt is high.",
  credit: "Shriprasad R Patil, first author",
  status: "Presented Research",
  technologies: ["Llama 2 7B", "GPT-2 Small", "BM25", "Knowledge Graph", "HaluEval"],
  sections: [
    { heading: "Problem", text: "Checking every answer against outside sources is slow and costly. Relying only on a model's own confidence is fast, but models can be confidently wrong." },
    { heading: "Approach", text: "A small critic model based on GPT-2 Small reads signals such as token probability, entropy, and agreement between repeated answers, then produces an uncertainty score." },
    { heading: "Retrieval only when needed", text: "If the score passes a threshold, BM25 searches a compact knowledge graph of 10,000 facts and keeps up to three pieces of evidence. Each one supports, contradicts, or is neutral to the answer." },
    { heading: "Decision", text: "A small neural network combines the uncertainty score with the evidence and labels the answer as hallucinated or not." },
    { heading: "Evaluation", text: "The design was studied on Llama 2 7B answers with a dataset built from HaluEval, against two baselines: token probability alone, and retrieval for every answer." },
    { heading: "Limits", text: "The study covers one main model and one dataset, so it still needs testing on other models and topics." },
  ],
}

export const memoryResearch = {
  title: "Testing Memory Repair in LLM Agents",
  summary: "When an AI agent fails a test, the model is not always the reason. This research studies a system that repairs damaged agent memory, and asks whether its own tests could accept a perfect answer.",
  status: "Research in Progress",
  technologies: ["Python", "LLM Evaluation", "Agent Memory", "Qwen2.5-7B", "MLX", "LongMemEval"],
  sections: [
    { heading: "Problem", text: "Long-running agents save notes, and those notes can become outdated, contradictory, or incomplete. Two pilot studies of 72 cases each failed, which made the model look at fault." },
    { heading: "Method", text: "A perfect repair was written for every case and sent through the same pipeline, with no model involved. If a perfect answer fails, the test is broken." },
    { heading: "Findings", text: "In one pilot, the token limit was too short for many perfect repairs. In the other, a single parser rule rejected 45 of 72. In many cases, the prompt also left out text the model needed." },
    { heading: "After the fixes", text: "With the rule, limit, and prompt corrected, the same model went from 0 to 7 correct repairs on 72 new cases. Most repairs still failed: in some cases the needed text was still missing, and in others the model chose the wrong fix." },
    { heading: "Takeaway", text: "Before blaming a model, check that a perfect answer can pass the test and that the model can see what it needs." },
  ],
}

export const certifications: Certification[] = [
  {
    title: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    issuedAt: "February 14, 2026",
    credentialId: "c3DQ-uScT",
    skills: ["Azure AI", "Machine Learning", "Computer Vision", "NLP", "Generative AI Fundamentals"],
  },
  {
    title: "MCP 1st Birthday Hackathon — Contributor",
    issuer: "Hugging Face / MCP-1st-Birthday",
    recognition: "GitNexus, team project",
    verificationUrl: "https://huggingface.co/spaces/MCP-1st-Birthday/GitNexus",
    certificateUrl: "https://huggingface.co/datasets/ysharma/mcp-birthday-hackathon-certificates/viewer/default/train?row=138",
    skills: ["Model Context Protocol", "Hugging Face Spaces", "MLOps", "Open Source"],
  },
]

export const technicalStack = [
  { label: "AI / ML", items: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "LLMs", "RAG", "AI Agents", "Computer Vision", "OpenCV"] },
  { label: "Data", items: ["SQL", "PySpark", "Pandas", "Tableau", "Excel", "Star Schema"] },
  { label: "Backend", items: ["FastAPI", "REST APIs", "WebSockets", "PostgreSQL", "Redis", "MySQL", "Firebase"] },
  { label: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js"] },
  { label: "Infrastructure", items: ["Docker", "Git", "GitHub", "Linux", "CI/CD"] },
]
