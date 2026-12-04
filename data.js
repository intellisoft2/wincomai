/* WincomAI site content — single source of truth for Apps Script and GitHub Pages builds. */
var WINCOM_PAGES = [
 {
  "n": 1,
  "slug": "gpu-accelerated-computing",
  "group": "infrastructure",
  "region": null,
  "title": "GPU-accelerated computing",
  "summary": "NVIDIA GPU-based infrastructure design for model training, inference and parallel computing.",
  "lead": "NVIDIA GPU-based infrastructure design for model training, inference and parallel computing.",
  "focus": [
   {
    "t": "GPU architecture",
    "d": "Select accelerators based on model size, precision, memory bandwidth and software compatibility. Evaluate multi-GPU communication and host CPU balance."
   },
   {
    "t": "Training and inference",
    "d": "Estimate training throughput, inference concurrency, latency and memory requirements using representative workloads."
   },
   {
    "t": "Cluster integration",
    "d": "Plan GPU nodes, high-speed fabric, storage throughput, scheduling and observability."
   },
   {
    "t": "Sizing inputs",
    "d": "Model parameters, token volumes, batch sizes, target latency and growth assumptions."
   }
  ],
  "related": [
   "high-performance-computing",
   "energy-cooling",
   "ai-cloud-gpu-services"
  ],
  "tags": [
   "Training",
   "Inference",
   "Multi-GPU fabric"
  ]
 },
 {
  "n": 2,
  "slug": "data-center-engineering",
  "group": "infrastructure",
  "region": null,
  "title": "Data center engineering",
  "summary": "Facility planning, rack density, electrical distribution, cooling and network integration.",
  "lead": "Facility planning, rack density, electrical distribution, cooling and network integration.",
  "focus": [
   {
    "t": "Facility strategy",
    "d": "Assess site utility availability, connectivity, space, permitting and expansion constraints."
   },
   {
    "t": "Electrical architecture",
    "d": "Evaluate distribution, UPS, backup power, rack power density and maintainability."
   },
   {
    "t": "Mechanical systems",
    "d": "Compare air and liquid cooling, heat rejection, water requirements and monitoring."
   },
   {
    "t": "Delivery planning",
    "d": "Define design milestones, commissioning criteria, acceptance tests and operational handover."
   }
  ],
  "related": [
   "energy-cooling",
   "scalable-capacity",
   "hyperscale-development"
  ],
  "tags": [
   "Electrical",
   "Mechanical",
   "Commissioning"
  ]
 },
 {
  "n": 3,
  "slug": "high-performance-computing",
  "group": "infrastructure",
  "region": null,
  "title": "High-performance computing",
  "summary": "Compute environments for scientific research, simulation and advanced analytics.",
  "lead": "Compute environments for scientific research, simulation and advanced analytics.",
  "focus": [
   {
    "t": "Workload profiling",
    "d": "Characterize parallelism, memory access, simulation duration and data movement."
   },
   {
    "t": "Compute fabric",
    "d": "Evaluate node topology, low-latency interconnects and parallel storage."
   },
   {
    "t": "Scheduling",
    "d": "Plan queues, fair-share policies, job isolation and resource utilization reporting."
   },
   {
    "t": "Validation",
    "d": "Benchmark representative scientific and engineering workloads before final sizing."
   }
  ],
  "related": [
   "gpu-accelerated-computing",
   "research-hpc",
   "energy-cooling"
  ],
  "tags": [
   "Simulation",
   "Low-latency interconnect",
   "Parallel storage"
  ]
 },
 {
  "n": 4,
  "slug": "energy-cooling",
  "group": "infrastructure",
  "region": null,
  "title": "Energy & cooling",
  "summary": "Evaluate power efficiency, thermal management and liquid-cooling options for high-density workloads.",
  "lead": "Evaluate power efficiency, thermal management and liquid-cooling options for high-density workloads.",
  "focus": [
   {
    "t": "Power modeling",
    "d": "Estimate IT load, facility overhead, utilization and peak demand."
   },
   {
    "t": "Thermal design",
    "d": "Compare containment, direct-to-chip liquid cooling and other approaches based on rack density."
   },
   {
    "t": "Efficiency measurement",
    "d": "Define PUE measurement boundaries and track energy and water consumption."
   },
   {
    "t": "Resilience",
    "d": "Evaluate cooling redundancy, maintenance access and failure scenarios."
   }
  ],
  "related": [
   "data-center-engineering",
   "gpu-accelerated-computing",
   "scalable-capacity"
  ],
  "tags": [
   "PUE",
   "Direct-to-chip",
   "Thermal design"
  ]
 },
 {
  "n": 5,
  "slug": "secure-infrastructure",
  "group": "infrastructure",
  "region": null,
  "title": "Secure infrastructure",
  "summary": "Design considerations for physical security, network segmentation, redundancy and resilience.",
  "lead": "Design considerations for physical security, network segmentation, redundancy and resilience.",
  "focus": [
   {
    "t": "Physical protection",
    "d": "Plan controlled access, visitor management and environmental monitoring."
   },
   {
    "t": "Network isolation",
    "d": "Define segmentation, identity boundaries and management-plane protection."
   },
   {
    "t": "Operational resilience",
    "d": "Evaluate redundancy, backup, recovery and incident response requirements."
   },
   {
    "t": "Governance",
    "d": "Map project-specific controls to applicable contractual and regulatory obligations; certification requires separate verification."
   }
  ],
  "related": [
   "sovereign-ai",
   "public-sector",
   "enterprise-ai"
  ],
  "tags": [
   "Segmentation",
   "Physical security",
   "Resilience"
  ]
 },
 {
  "n": 6,
  "slug": "scalable-capacity",
  "group": "infrastructure",
  "region": null,
  "title": "Scalable capacity",
  "summary": "Modular planning to accommodate changing compute, storage and connectivity requirements.",
  "lead": "Modular planning to accommodate changing compute, storage and connectivity requirements.",
  "focus": [
   {
    "t": "Modular design",
    "d": "Plan repeatable compute blocks and phased facility expansion."
   },
   {
    "t": "Capacity forecasting",
    "d": "Model GPU, storage, network and power demand across growth scenarios."
   },
   {
    "t": "Integration",
    "d": "Define interoperable interfaces and lifecycle management for hardware and software."
   },
   {
    "t": "Expansion gates",
    "d": "Review utility, cooling and connectivity readiness before adding capacity."
   }
  ],
  "related": [
   "hyperscale-development",
   "data-center-engineering",
   "ai-cloud-gpu-services"
  ],
  "tags": [
   "Modular blocks",
   "Forecasting",
   "Phased growth"
  ]
 },
 {
  "n": 7,
  "slug": "enterprise-ai",
  "group": "solutions",
  "region": null,
  "title": "Enterprise AI",
  "summary": "Dedicated environments for enterprise model development, RAG and inference.",
  "lead": "Dedicated environments for enterprise model development, RAG and inference.",
  "focus": [
   {
    "t": "Private model environments",
    "d": "Evaluate dedicated compute for model development, fine-tuning and inference."
   },
   {
    "t": "Retrieval augmented generation",
    "d": "Plan data ingestion, vector retrieval, access controls and model serving."
   },
   {
    "t": "Operational controls",
    "d": "Define monitoring, evaluation, model governance and workload isolation."
   },
   {
    "t": "Deployment roadmap",
    "d": "Start with representative pilots and scale against measurable business outcomes."
   }
  ],
  "related": [
   "ai-cloud-gpu-services",
   "secure-infrastructure",
   "sovereign-ai"
  ],
  "tags": [
   "RAG",
   "Fine-tuning",
   "Model governance"
  ]
 },
 {
  "n": 8,
  "slug": "ai-cloud-gpu-services",
  "group": "solutions",
  "region": null,
  "title": "AI cloud & GPU services",
  "summary": "Explore dedicated clusters, private cloud and GPU-as-a-service deployment models.",
  "lead": "Explore dedicated clusters, private cloud and GPU-as-a-service deployment models.",
  "focus": [
   {
    "t": "Deployment models",
    "d": "Compare dedicated clusters, private cloud and potential GPU-as-a-service models."
   },
   {
    "t": "Resource management",
    "d": "Evaluate scheduling, quotas, tenant isolation and usage metering."
   },
   {
    "t": "Service design",
    "d": "Define support, availability objectives and capacity reservation requirements."
   },
   {
    "t": "Commercial planning",
    "d": "Discuss demand, deployment region and operating model; availability and pricing require confirmation."
   }
  ],
  "related": [
   "gpu-accelerated-computing",
   "enterprise-ai",
   "scalable-capacity"
  ],
  "tags": [
   "Dedicated clusters",
   "Private cloud",
   "Metering"
  ]
 },
 {
  "n": 9,
  "slug": "sovereign-ai",
  "group": "solutions",
  "region": null,
  "title": "Sovereign AI",
  "summary": "Infrastructure planning aligned with data residency and jurisdiction-specific requirements.",
  "lead": "Infrastructure planning aligned with data residency and jurisdiction-specific requirements.",
  "focus": [
   {
    "t": "Data residency",
    "d": "Identify applicable jurisdictional requirements for data storage and processing."
   },
   {
    "t": "Access governance",
    "d": "Plan identity, privileged access, encryption and key custody."
   },
   {
    "t": "Deployment boundaries",
    "d": "Evaluate local hosting, network isolation and operational control."
   },
   {
    "t": "Assurance",
    "d": "Document requirements and evidence expectations; legal and compliance validation remains project-specific."
   }
  ],
  "related": [
   "secure-infrastructure",
   "public-sector",
   "dubai-uae"
  ],
  "tags": [
   "Data residency",
   "Key custody",
   "Local hosting"
  ]
 },
 {
  "n": 10,
  "slug": "research-hpc",
  "group": "solutions",
  "region": null,
  "title": "Research & HPC",
  "summary": "Accelerated computing for universities, engineering and scientific discovery.",
  "lead": "Accelerated computing for universities, engineering and scientific discovery.",
  "focus": [
   {
    "t": "Research workloads",
    "d": "Support planning for simulation, computational science and data-intensive discovery."
   },
   {
    "t": "Shared resources",
    "d": "Evaluate multi-user scheduling, allocation policies and reproducible environments."
   },
   {
    "t": "Data lifecycle",
    "d": "Plan research storage, transfer, archival and access management."
   },
   {
    "t": "Benchmarking",
    "d": "Use representative datasets and applications to establish performance requirements."
   }
  ],
  "related": [
   "high-performance-computing",
   "gpu-accelerated-computing",
   "public-sector"
  ],
  "tags": [
   "Universities",
   "Shared scheduling",
   "Reproducibility"
  ]
 },
 {
  "n": 11,
  "slug": "hyperscale-development",
  "group": "solutions",
  "region": null,
  "title": "Hyperscale development",
  "summary": "Collaborative planning for large-scale AI infrastructure and phased capacity expansion.",
  "lead": "Collaborative planning for large-scale AI infrastructure and phased capacity expansion.",
  "focus": [
   {
    "t": "Site feasibility",
    "d": "Evaluate land, utility capacity, fiber connectivity and environmental constraints."
   },
   {
    "t": "Phased delivery",
    "d": "Plan modular capacity blocks, procurement dependencies and commissioning stages."
   },
   {
    "t": "Partner ecosystem",
    "d": "Coordinate discussions with developers, utilities, equipment providers and capital partners."
   },
   {
    "t": "Investment readiness",
    "d": "Develop project assumptions, risk registers and feasibility milestones; no committed capacity is implied."
   }
  ],
  "related": [
   "scalable-capacity",
   "energy-cooling",
   "data-center-engineering"
  ],
  "tags": [
   "Site feasibility",
   "Utility capacity",
   "Capital partners"
  ]
 },
 {
  "n": 12,
  "slug": "public-sector",
  "group": "solutions",
  "region": null,
  "title": "Public sector",
  "summary": "Discuss mission-specific computing needs, security requirements and deployment constraints.",
  "lead": "Discuss mission-specific computing needs, security requirements and deployment constraints.",
  "focus": [
   {
    "t": "Mission requirements",
    "d": "Identify workload criticality, availability, data classification and procurement constraints."
   },
   {
    "t": "Architecture planning",
    "d": "Evaluate dedicated environments, network boundaries and continuity requirements."
   },
   {
    "t": "Compliance alignment",
    "d": "Map applicable agency controls and evidence requirements without assuming existing authorizations."
   },
   {
    "t": "Acquisition support",
    "d": "Define technical requirements, acceptance criteria and lifecycle support expectations."
   }
  ],
  "related": [
   "secure-infrastructure",
   "sovereign-ai",
   "fairfax-virginia"
  ],
  "tags": [
   "Mission workloads",
   "Continuity",
   "Acquisition"
  ]
 },
 {
  "n": 13,
  "slug": "fairfax-virginia",
  "group": "about",
  "region": "NORTH AMERICA",
  "title": "Fairfax, Virginia",
  "summary": "Washington, D.C. metropolitan area · Headquarters",
  "lead": "Washington, D.C. metropolitan area · Headquarters",
  "focus": [
   {
    "t": "Regional focus",
    "d": "Washington, D.C. metropolitan area and North American opportunities."
   },
   {
    "t": "Engagement",
    "d": "Discuss enterprise, public sector and research infrastructure requirements."
   },
   {
    "t": "Collaboration",
    "d": "Explore technology, energy and development partnerships."
   },
   {
    "t": "Contact",
    "d": "Call +1 (888) 487-7801 or use the project inquiry workflow."
   }
  ],
  "related": [
   "public-sector",
   "hyperscale-development",
   "dubai-uae"
  ],
  "tags": [
   "Headquarters",
   "Washington, D.C. metro",
   "North America"
  ],
  "short": "Fairfax, VA"
 },
 {
  "n": 14,
  "slug": "dubai-uae",
  "group": "about",
  "region": "MIDDLE EAST",
  "title": "Dubai, UAE",
  "summary": "Regional presence · International collaboration",
  "lead": "Regional presence · International collaboration",
  "focus": [
   {
    "t": "Regional focus",
    "d": "Middle East and international infrastructure opportunities."
   },
   {
    "t": "Engagement",
    "d": "Discuss AI compute, regional hosting and infrastructure development requirements."
   },
   {
    "t": "Collaboration",
    "d": "Explore local delivery, energy and technology partnerships."
   },
   {
    "t": "Contact",
    "d": "Use the corporate inquiry workflow to discuss regional requirements."
   }
  ],
  "related": [
   "sovereign-ai",
   "hyperscale-development",
   "fairfax-virginia"
  ],
  "tags": [
   "Middle East",
   "Regional hosting",
   "Partnerships"
  ],
  "short": "Dubai, UAE"
 }
];
if (typeof module !== 'undefined') module.exports = WINCOM_PAGES;
