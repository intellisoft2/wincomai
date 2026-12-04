/* WincomAI site content — shared source. */
var WINCOM_PAGES = [
  {
    "n": 1,
    "slug": "gpu-accelerated-computing",
    "group": "infrastructure",
    "region": null,
    "title": "GPU-accelerated computing",
    "summary": "Vendor-neutral GPU infrastructure design for model training, inference and parallel computing.",
    "lead": "Turn model, throughput and time-to-train targets into a balanced GPU cluster — sized, powered, cooled and benchmarked before you commit capital.",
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
    ],
    "overview": "Accelerated computing is no longer a single server decision. Model size, precision, interconnect bandwidth, storage throughput and the facility's power and cooling envelope all constrain one another. WincomAI helps teams translate workload goals — tokens per second, time-to-train, concurrent users — into balanced GPU cluster architectures that can be procured, hosted and operated with confidence.",
    "considerations": [
      [
        "Workload profile",
        "Training, fine-tuning and inference stress compute, memory and network differently; size each separately."
      ],
      [
        "Accelerator memory",
        "Model parameters, context length and batch size determine the minimum GPU memory per node."
      ],
      [
        "Interconnect",
        "Multi-node training needs high-bandwidth, low-latency east-west fabric; inference often does not."
      ],
      [
        "Rack power",
        "Dense GPU servers commonly push racks from roughly 30 kW to beyond 100 kW, which drives cooling choices."
      ],
      [
        "Storage throughput",
        "Data loaders and checkpointing must keep accelerators busy; plan parallel or high-throughput object storage."
      ]
    ],
    "usecases": [
      [
        "Foundation & domain model training",
        "Multi-node clusters planned for sustained, distributed training runs with frequent checkpointing."
      ],
      [
        "Production inference",
        "Right-sized inference pools optimized for latency, throughput and cost per request."
      ],
      [
        "Fine-tuning & RAG",
        "Smaller, flexible clusters for adapting open models to enterprise data and retrieval pipelines."
      ],
      [
        "Accelerated analytics & simulation",
        "GPU-accelerated data processing, rendering and scientific workloads alongside AI."
      ]
    ],
    "phases": [
      "Profile models, datasets, utilization targets and growth expectations.",
      "Compare accelerator, node and fabric options with power and cost trade-offs.",
      "Benchmark representative workloads and confirm acceptance criteria.",
      "Phase procurement, staging, burn-in and handover to operations."
    ],
    "deliverables": [
      "Workload sizing model and assumptions register",
      "Cluster reference architecture (compute, fabric, storage)",
      "Power, cooling and rack-layout requirements",
      "Benchmark and acceptance test plan",
      "Phased procurement and deployment roadmap"
    ],
    "faqs": [
      [
        "How many GPUs do we actually need?",
        "It depends on model size, data volume, target training time or request throughput, and expected utilization. We build a sizing model from those inputs rather than starting from a hardware catalog."
      ],
      [
        "Should we separate training and inference?",
        "Often yes. Training favors tightly coupled clusters with fast interconnect; inference favors scalable pools tuned for latency and cost. Shared clusters can work with good scheduling."
      ],
      [
        "Can existing data center space host GPU servers?",
        "Sometimes, but GPU racks typically need far more power and cooling than legacy IT. We assess electrical and thermal headroom before recommending retrofit or new capacity."
      ],
      [
        "Do you sell specific GPU brands?",
        "Our planning guidance is vendor-neutral and based on your workload. Product selection follows requirements, availability and total cost."
      ],
      [
        "What should we prepare for a first conversation?",
        "Model types and sizes, expected training runs or request volumes, target timelines, any existing hardware, and where you would prefer to host."
      ]
    ],
    "decisions": [
      [
        "Scale-up or scale-out",
        "Compare model memory fit, collective communication and failure domains before choosing node topology.",
        "Representative training and inference benchmarks with measured utilization."
      ],
      [
        "Shared or dedicated training and inference",
        "Decide whether training and inference share one cluster or run in separate pools, based on utilization, latency targets and scheduling complexity.",
        "Utilization forecasts per workload and latency targets for serving."
      ]
    ],
    "delivery": {
      "title": "GPU cluster integration",
      "scope": "Accelerator selection, node configuration, fabric design, storage integration and workload acceptance.",
      "evidence": "Validated bill of materials, topology and benchmark acceptance criteria."
    }
  },
  {
    "n": 2,
    "slug": "data-center-engineering",
    "group": "infrastructure",
    "region": null,
    "title": "Data center engineering",
    "summary": "Facility planning, rack density, electrical distribution, cooling and network integration.",
    "lead": "Engineer facilities around high-density compute: utility capacity, electrical topology, cooling and commissioning planned as one system from day one.",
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
    ],
    "overview": "AI-ready facilities are engineered from the outside in: utility capacity and electrical topology set what is possible, cooling design sets how densely it can be used, and commissioning proves it works. WincomAI supports owners and developers through requirements, design review and readiness planning for facilities built around high-density compute.",
    "considerations": [
      [
        "Utility capacity",
        "Available grid capacity and interconnection timelines often set the project schedule."
      ],
      [
        "Electrical topology",
        "Redundancy level (for example N, N+1, 2N) balances resilience against capital cost."
      ],
      [
        "Cooling strategy",
        "Air, rear-door heat exchangers and direct-to-chip liquid suit different rack densities."
      ],
      [
        "Structural & space",
        "Floor loading, ceiling heights and liquid distribution routing affect hall layout."
      ],
      [
        "Commissioning",
        "Integrated systems testing should be planned from design, not added at the end."
      ]
    ],
    "usecases": [
      [
        "New AI-ready build",
        "Requirements and design review for purpose-built high-density halls."
      ],
      [
        "Retrofit & densification",
        "Assessing existing facilities for higher-density zones and liquid cooling."
      ],
      [
        "Due diligence",
        "Technical review of facilities or sites for investors and acquirers."
      ],
      [
        "Operational readiness",
        "Commissioning, documentation and handover planning for operations teams."
      ]
    ],
    "phases": [
      "Capture density targets, resilience goals, site constraints and schedule.",
      "Review electrical, mechanical and white-space design options.",
      "Validate through design reviews, risk registers and commissioning plans.",
      "Support phased construction, integrated testing and operational handover."
    ],
    "deliverables": [
      "Basis-of-design requirements",
      "Electrical and mechanical design review findings",
      "Density and cooling zoning plan",
      "Commissioning and integrated systems test plan",
      "Operational readiness checklist"
    ],
    "faqs": [
      [
        "Do you design facilities end to end?",
        "We provide requirements, technical review and planning support and work alongside licensed architects and engineers of record for stamped design and construction."
      ],
      [
        "What resilience level do AI workloads need?",
        "Training clusters can sometimes tolerate lower redundancy than customer-facing inference or enterprise systems. We match resilience to workload criticality."
      ],
      [
        "Can a facility support both air and liquid cooling?",
        "Yes. Hybrid halls with liquid-cooled high-density zones and air-cooled general IT are a common approach."
      ],
      [
        "How early should commissioning be planned?",
        "At design stage. Commissioning requirements shape equipment specifications, access and test points."
      ],
      [
        "What should we prepare for a first conversation?",
        "Site or facility details, target IT capacity and rack density, resilience expectations, schedule, and any existing design documents or surveys."
      ]
    ],
    "decisions": [
      [
        "Electrical and mechanical redundancy",
        "Compare maintenance scenarios, upstream utility constraints and cooling failure modes against availability objectives.",
        "Single-line diagrams, load schedules and commissioning acceptance criteria."
      ],
      [
        "Air, liquid or hybrid halls",
        "Choose cooling zones from the rack density roadmap rather than today's racks alone, so the hall does not need rebuilding at the next hardware generation.",
        "Density roadmap by phase and a thermal zoning plan."
      ]
    ],
    "delivery": {
      "title": "Data center design & construction coordination",
      "scope": "Site due diligence, utility interface, civil and structural coordination, electrical and mechanical design, construction sequencing and commissioning.",
      "evidence": "Basis of design, scope packages, procurement schedule and integrated test requirements."
    }
  },
  {
    "n": 3,
    "slug": "high-performance-computing",
    "group": "infrastructure",
    "region": null,
    "title": "High-performance computing",
    "summary": "Compute environments for scientific research, simulation and advanced analytics.",
    "lead": "Design clusters around how your applications actually scale — interconnect, parallel storage and scheduling matched to real workloads.",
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
    ],
    "overview": "HPC environments succeed when compute, interconnect, storage and scheduling are designed as one system. Simulation, modeling and data-intensive research place tight demands on latency and parallel I/O. WincomAI helps plan clusters that match application behavior, user communities and long-term growth.",
    "considerations": [
      [
        "Application scaling",
        "How codes scale across nodes determines the value of faster interconnect."
      ],
      [
        "CPU / GPU mix",
        "Many sites run mixed partitions for legacy CPU codes and GPU-accelerated workloads."
      ],
      [
        "Parallel file system",
        "Metadata performance and bandwidth matter as much as raw capacity."
      ],
      [
        "Scheduling & queues",
        "Fair-share policies, reservations and priorities shape user experience."
      ],
      [
        "Data lifecycle",
        "Scratch, project and archive tiers need clear retention rules."
      ]
    ],
    "usecases": [
      [
        "Engineering simulation",
        "CFD, FEA and multiphysics workloads with demanding parallel performance."
      ],
      [
        "Life sciences & genomics",
        "High-throughput pipelines combining CPU, GPU and large datasets."
      ],
      [
        "Climate & geoscience",
        "Large-scale modeling with significant storage and I/O needs."
      ],
      [
        "AI + HPC convergence",
        "Shared platforms supporting both traditional HPC and AI training."
      ]
    ],
    "phases": [
      "Survey applications, user groups and current bottlenecks.",
      "Design partitions, interconnect, storage tiers and scheduling policy.",
      "Benchmark key applications and validate scaling behavior.",
      "Plan migration, onboarding and staged capacity growth."
    ],
    "deliverables": [
      "Application and user requirements survey",
      "Cluster architecture with partition design",
      "Storage tiering and data lifecycle plan",
      "Benchmark suite and results template",
      "Migration and onboarding plan"
    ],
    "faqs": [
      [
        "Is GPU acceleration right for our codes?",
        "Only if the applications support it or can be ported. We review application readiness before recommending GPU partitions."
      ],
      [
        "Which job scheduler should we use?",
        "Choice depends on existing skills, workload mix and integrations. Common open-source and commercial options are evaluated against your policies."
      ],
      [
        "How do we size the parallel file system?",
        "From peak concurrent I/O, file counts and checkpoint behavior — not just total capacity."
      ],
      [
        "Can HPC run in the cloud instead?",
        "Bursting or hybrid models suit variable demand; steady, high-utilization workloads often favor dedicated capacity."
      ],
      [
        "What should we prepare for a first conversation?",
        "Your key applications, user groups, current cluster utilization and bottlenecks, storage volumes, and growth expectations."
      ]
    ],
    "decisions": [
      [
        "Fabric and scheduler",
        "Balance interconnect latency, job placement and storage contention for the expected workload mix.",
        "Scaling efficiency curves and representative queue turnaround measurements."
      ],
      [
        "CPU and GPU partition balance",
        "Size CPU and accelerator partitions from application readiness and queue demand, not hardware enthusiasm.",
        "Application porting status and historical queue statistics."
      ]
    ],
    "delivery": {
      "title": "HPC systems integration",
      "scope": "Compute partitions, parallel storage, scheduler integration and application performance validation.",
      "evidence": "System configuration and application acceptance plan."
    }
  },
  {
    "n": 4,
    "slug": "energy-cooling",
    "group": "infrastructure",
    "region": null,
    "title": "Energy & cooling",
    "summary": "Evaluate power efficiency, thermal management and liquid-cooling options for high-density workloads.",
    "lead": "Every watt delivered to a GPU must be supplied and removed as heat. Plan the power and cooling strategy that makes high-density compute affordable.",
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
    ],
    "overview": "Energy is now the defining constraint on AI infrastructure. Every watt delivered to a GPU must be supplied, conditioned and removed as heat. WincomAI helps organizations compare cooling approaches, model efficiency and plan power strategies that support high-density compute while managing cost and environmental impact.",
    "considerations": [
      [
        "Power usage effectiveness",
        "PUE compares total facility energy to IT energy; lower means less overhead."
      ],
      [
        "Rack density",
        "Above roughly 30–40 kW per rack, liquid cooling is typically evaluated."
      ],
      [
        "Climate & water",
        "Local climate and water availability influence economization and heat-rejection design."
      ],
      [
        "Heat reuse",
        "Higher liquid temperatures can make district heating or process reuse feasible."
      ],
      [
        "Energy sourcing",
        "Grid mix, renewable procurement and on-site generation affect cost and emissions."
      ]
    ],
    "usecases": [
      [
        "Liquid cooling adoption",
        "Evaluating direct-to-chip or immersion for new or retrofitted halls."
      ],
      [
        "Efficiency improvement",
        "Identifying overhead reductions in existing facilities."
      ],
      [
        "Sustainability reporting",
        "Establishing energy and efficiency metrics for disclosures and goals."
      ],
      [
        "Power strategy",
        "Comparing grid, renewable and on-site options for new capacity."
      ]
    ],
    "phases": [
      "Baseline current or projected loads, climate and energy costs.",
      "Model cooling options, PUE scenarios and energy sourcing strategies.",
      "Validate with thermal analysis, vendor input and risk review.",
      "Phase implementation with monitoring and efficiency targets."
    ],
    "deliverables": [
      "Energy and PUE baseline or projection",
      "Cooling options comparison",
      "Thermal zoning and density plan",
      "Energy sourcing assessment",
      "Efficiency KPI and monitoring framework"
    ],
    "faqs": [
      [
        "When does liquid cooling make sense?",
        "Generally when rack densities exceed what air can remove efficiently — often around 30–40 kW per rack — or when efficiency and heat-reuse goals justify it."
      ],
      [
        "What PUE is realistic?",
        "It varies with climate, design and utilization. Modern efficient facilities often target the low 1.1–1.3 range; legacy facilities are frequently higher."
      ],
      [
        "Does liquid cooling eliminate air cooling?",
        "Rarely. Most liquid-cooled racks still reject some heat to air, and supporting equipment remains air-cooled."
      ],
      [
        "Can you estimate energy cost?",
        "Yes — the capacity planner on our home page gives a first-order estimate, and an engagement refines it with real tariffs and load profiles."
      ],
      [
        "What should we prepare for a first conversation?",
        "Current or planned IT load, rack densities, site climate and water constraints, electricity tariffs, and any sustainability targets."
      ]
    ],
    "decisions": [
      [
        "Cooling topology",
        "Compare air, rear-door and direct-to-chip options against rack density, water quality and climate.",
        "Thermal model, coolant requirements and measured heat rejection under load."
      ],
      [
        "Efficiency target versus capital cost",
        "Agree a target PUE and heat-rejection approach that balances energy savings against the added capital and water use.",
        "Annual energy model by option, with capital and water impacts."
      ]
    ],
    "delivery": {
      "title": "Electrical & mechanical infrastructure",
      "scope": "Utility capacity, UPS architecture, backup generation, cooling distribution and thermal monitoring.",
      "evidence": "Power and cooling schedules, equipment requirements and test criteria."
    }
  },
  {
    "n": 5,
    "slug": "secure-infrastructure",
    "group": "infrastructure",
    "region": null,
    "title": "Secure infrastructure",
    "summary": "Design considerations for physical security, network segmentation, redundancy and resilience.",
    "lead": "Protect data, models and operations with layered physical, network, identity and data controls mapped to the obligations you must meet.",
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
    ],
    "overview": "Security for AI infrastructure spans physical sites, networks, identities, data and the models themselves. A single weak layer can expose valuable data and intellectual property. WincomAI plans layered controls aligned to your risk profile and the frameworks your organization must meet.",
    "considerations": [
      [
        "Physical security",
        "Perimeter, access control and monitoring appropriate to asset value and tenancy."
      ],
      [
        "Network segmentation",
        "Isolating management, storage, tenant and fabric networks limits blast radius."
      ],
      [
        "Identity & access",
        "Least privilege, strong authentication and privileged-access controls."
      ],
      [
        "Data protection",
        "Encryption in transit and at rest, key management and data classification."
      ],
      [
        "Resilience",
        "Backup, recovery and continuity objectives tested against realistic scenarios."
      ]
    ],
    "usecases": [
      [
        "Sensitive AI workloads",
        "Protecting proprietary models, training data and inference endpoints."
      ],
      [
        "Multi-tenant platforms",
        "Isolation between customers or business units sharing infrastructure."
      ],
      [
        "Regulated industries",
        "Mapping controls to sector and government frameworks."
      ],
      [
        "Security assessment",
        "Reviewing existing environments for gaps and prioritized remediation."
      ]
    ],
    "phases": [
      "Identify assets, threats, obligations and risk tolerance.",
      "Design layered physical, network, identity and data controls.",
      "Validate through control mapping, reviews and testing.",
      "Implement in phases with monitoring and continuous improvement."
    ],
    "deliverables": [
      "Threat and risk assessment",
      "Security architecture and segmentation design",
      "Control mapping to applicable frameworks",
      "Resilience and recovery plan",
      "Prioritized remediation roadmap"
    ],
    "faqs": [
      [
        "Which frameworks do you align to?",
        "Commonly referenced frameworks include NIST SP 800-53, ISO/IEC 27001 and sector-specific requirements. Alignment is mapped to your obligations; certification is performed by accredited bodies."
      ],
      [
        "How are AI models protected specifically?",
        "Through access controls on model weights and endpoints, segmentation, logging, and safeguards against data leakage and misuse."
      ],
      [
        "Is on-premises more secure than cloud?",
        "Not inherently. Security depends on controls and operations. The right choice depends on data sensitivity, obligations and in-house capability."
      ],
      [
        "Can you assess an existing environment?",
        "Yes. An assessment produces findings ranked by risk and a practical remediation sequence."
      ],
      [
        "What should we prepare for a first conversation?",
        "Data classifications, applicable frameworks or contracts, existing security architecture, and any recent assessment findings."
      ]
    ],
    "decisions": [
      [
        "Trust boundaries",
        "Define administrative access, tenant isolation, logging retention and incident escalation before selecting controls.",
        "Threat model, access matrix and recovery exercise results."
      ],
      [
        "Control depth by data class",
        "Apply the strongest controls where the data and models warrant them, rather than uniformly across every workload.",
        "Data classification register mapped to required controls."
      ]
    ],
    "delivery": {
      "title": "Security & resilience engineering",
      "scope": "Physical access zoning, network segmentation, monitoring and recovery requirements.",
      "evidence": "Security responsibility matrix and resilience verification plan."
    }
  },
  {
    "n": 6,
    "slug": "scalable-capacity",
    "group": "infrastructure",
    "region": null,
    "title": "Scalable capacity",
    "summary": "Modular planning to accommodate changing compute, storage and connectivity requirements.",
    "lead": "Grow in predictable blocks of power, cooling and compute as demand is proven — without stranding capital or stalling programs.",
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
    ],
    "overview": "AI demand rarely grows in a straight line. Building everything up front strands capital; building too little stalls programs. WincomAI helps plan modular capacity — power, cooling, compute and network — that can expand in predictable blocks as demand is proven.",
    "considerations": [
      [
        "Demand forecast",
        "Scenarios (base, high, low) are more useful than a single forecast."
      ],
      [
        "Expansion block size",
        "Standard blocks of power and racks simplify procurement and design."
      ],
      [
        "Lead times",
        "Utility upgrades and major equipment can take far longer than servers."
      ],
      [
        "Pre-installed infrastructure",
        "Some backbone (conduits, pipework, fabric spine) is cheaper to install early."
      ],
      [
        "Utilization triggers",
        "Clear thresholds decide when the next block is committed."
      ]
    ],
    "usecases": [
      [
        "Growing AI programs",
        "Enterprises moving from pilots to production at uncertain pace."
      ],
      [
        "Service providers",
        "GPU cloud or colocation providers adding customer capacity."
      ],
      [
        "Campus expansion",
        "Phased development of multi-hall or multi-building sites."
      ],
      [
        "Capacity audits",
        "Understanding stranded or headroom capacity in existing estates."
      ]
    ],
    "phases": [
      "Model demand scenarios and current headroom.",
      "Define modular blocks and day-one versus future infrastructure.",
      "Validate lead times, triggers and financial sensitivity.",
      "Execute block by block with utilization reviews."
    ],
    "deliverables": [
      "Demand scenario model",
      "Modular block design",
      "Lead-time and dependency schedule",
      "Expansion trigger framework",
      "Capacity dashboard requirements"
    ],
    "faqs": [
      [
        "How large should each expansion block be?",
        "Large enough to be efficient to build, small enough to fill in a reasonable time. Block size is set from demand scenarios and equipment increments."
      ],
      [
        "What should be built on day one?",
        "Items that are disruptive or expensive to add later — such as utility connections, main pipework routes and fabric spine — are often worth installing early."
      ],
      [
        "How do we avoid stranded capacity?",
        "By balancing power, cooling and space in each block and monitoring utilization against triggers."
      ],
      [
        "Can this work across multiple sites?",
        "Yes. The same block approach can standardize expansion across a portfolio."
      ],
      [
        "What should we prepare for a first conversation?",
        "Current capacity and utilization, demand forecasts or scenarios, budget cycles, and known lead times for utility or equipment."
      ]
    ],
    "decisions": [
      [
        "Expansion increments",
        "Compare modular blocks against utility lead times, demand forecasts and stranded capacity risk.",
        "Phased capacity plan with dependency and sensitivity analysis."
      ],
      [
        "What to pre-build on day one",
        "Decide which backbone items — utility connection, pipework routes, fabric spine — are cheaper to install early than to retrofit.",
        "Cost comparison of early versus deferred installation."
      ]
    ],
    "delivery": {
      "title": "Modular expansion",
      "scope": "Capacity blocks, reserved utility pathways, procurement dependencies and expansion sequencing.",
      "evidence": "Capacity roadmap and phased implementation schedule."
    }
  },
  {
    "n": 7,
    "slug": "enterprise-ai",
    "group": "solutions",
    "region": null,
    "title": "Enterprise AI",
    "summary": "Dedicated environments for enterprise model development, RAG and inference.",
    "lead": "Move AI from promising pilots to dependable business services, with the platform, data access and governance planned together.",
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
    ],
    "overview": "Enterprise AI succeeds when infrastructure, data and governance are planned together. Many organizations have promising pilots but struggle to run them reliably and securely at scale. WincomAI helps define the platform — compute, data access, model operations and controls — that moves AI from experiments into dependable business services.",
    "considerations": [
      [
        "Use-case portfolio",
        "Prioritize by value, feasibility and data readiness."
      ],
      [
        "Deployment model",
        "On-premises, private cloud, public cloud or hybrid, per workload."
      ],
      [
        "Data access",
        "Secure, governed connections to enterprise data for training and retrieval."
      ],
      [
        "Model operations",
        "Versioning, evaluation, monitoring and rollback for models in production."
      ],
      [
        "Governance",
        "Policies for acceptable use, privacy, risk and accountability."
      ]
    ],
    "usecases": [
      [
        "Knowledge assistants",
        "Retrieval-augmented assistants over internal documents and systems."
      ],
      [
        "Process automation",
        "AI-assisted document processing, classification and workflow."
      ],
      [
        "Customer experience",
        "Contact-center and self-service assistants with human oversight."
      ],
      [
        "Analytics & forecasting",
        "Machine learning models embedded in planning and operations."
      ]
    ],
    "phases": [
      "Prioritize use cases and assess data and platform readiness.",
      "Design the AI platform, data access and governance model.",
      "Validate with a production-grade pilot and evaluation criteria.",
      "Scale to additional use cases with shared platform services."
    ],
    "deliverables": [
      "Prioritized use-case portfolio",
      "AI platform reference architecture",
      "Data access and governance model",
      "Pilot evaluation framework",
      "Scale-out roadmap and operating model"
    ],
    "faqs": [
      [
        "Should we use hosted APIs or our own models?",
        "Both have a place. Hosted APIs speed adoption; self-hosted models give more control over data, cost at scale and customization."
      ],
      [
        "How do we keep sensitive data safe?",
        "Through data classification, access controls, private deployment options and governance over what data models can see."
      ],
      [
        "How long does a pilot take?",
        "It depends on scope and data readiness; a focused pilot with clear evaluation criteria is typically measured in weeks rather than months."
      ],
      [
        "Who owns AI governance?",
        "Usually a cross-functional group spanning IT, security, legal and the business. We help define roles and decision rights."
      ],
      [
        "What should we prepare for a first conversation?",
        "A shortlist of use cases, the data they would use, current AI tools or pilots, and who owns governance decisions."
      ]
    ],
    "decisions": [
      [
        "Model serving architecture",
        "Compare private deployment, retrieval integration and model routing against latency and confidentiality needs.",
        "Evaluation set, latency percentiles and documented data access controls."
      ],
      [
        "Hosted APIs or self-hosted models",
        "Choose per use case based on data sensitivity, customization needs and cost at expected volume.",
        "Use-case matrix with data classification and volume forecasts."
      ]
    ],
    "delivery": {
      "title": "Enterprise AI deployment",
      "scope": "Private AI environments, model serving, data integration and operational governance.",
      "evidence": "Deployment architecture and workload acceptance criteria."
    }
  },
  {
    "n": 8,
    "slug": "ai-cloud-gpu-services",
    "group": "solutions",
    "region": null,
    "title": "AI cloud & GPU services",
    "summary": "Explore dedicated clusters, private cloud and GPU-as-a-service deployment models.",
    "lead": "Reserved GPU performance without owning the hardware: dedicated and private cloud models with clear terms and responsibilities.",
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
    ],
    "overview": "Not every organization wants to own GPU hardware, and not every workload belongs in a public cloud. Dedicated and private GPU cloud models sit in between, offering reserved performance with managed operations. WincomAI helps define the service model, consumption terms and operating responsibilities that fit your workloads.",
    "considerations": [
      [
        "Dedicated vs shared",
        "Dedicated clusters give predictable performance; shared pools improve utilization."
      ],
      [
        "Commitment term",
        "Reserved capacity trades flexibility for price and availability."
      ],
      [
        "Responsibility split",
        "Clarify who manages hardware, OS, orchestration, security and support."
      ],
      [
        "Metering & billing",
        "Usage visibility per team or customer supports chargeback and planning."
      ],
      [
        "Data locality",
        "Where data and models reside affects latency, cost and compliance."
      ]
    ],
    "usecases": [
      [
        "Reserved training capacity",
        "Guaranteed clusters for defined training programs."
      ],
      [
        "Private inference cloud",
        "Managed inference capacity kept within a controlled environment."
      ],
      [
        "Burst capacity",
        "Supplementing on-premises clusters during peak demand."
      ],
      [
        "Internal GPU platform",
        "Offering GPU-as-a-service to business units with chargeback."
      ]
    ],
    "phases": [
      "Define workloads, consumption patterns and responsibility preferences.",
      "Design the service model, isolation and metering approach.",
      "Validate performance, SLAs and commercial terms.",
      "Onboard workloads and establish service reviews."
    ],
    "deliverables": [
      "Service model and responsibility matrix",
      "Capacity and commitment options",
      "Isolation and access design",
      "Metering and chargeback model",
      "Onboarding plan and service review cadence"
    ],
    "faqs": [
      [
        "How is this different from public cloud GPU instances?",
        "Dedicated or private models reserve capacity for you, often with more control over configuration, location and data handling."
      ],
      [
        "What commitments are typical?",
        "Terms vary by provider and capacity; longer commitments generally improve price and availability."
      ],
      [
        "Can we start small?",
        "Yes. Many engagements begin with a defined block of capacity and expand based on utilization."
      ],
      [
        "Who handles operations?",
        "That is defined explicitly in the responsibility matrix — from fully managed to customer-operated."
      ],
      [
        "What should we prepare for a first conversation?",
        "Workload types, expected GPU-hours, performance and data-location requirements, and preferred commitment length."
      ]
    ],
    "decisions": [
      [
        "Dedicated versus shared capacity",
        "Evaluate reservation terms, workload isolation and utilization assumptions before selecting a service model.",
        "Capacity forecast, service boundary and commercial assumptions."
      ],
      [
        "Commitment term and flexibility",
        "Balance price and guaranteed availability against the risk of committing to capacity that demand may not fill.",
        "Demand scenarios compared against commitment options."
      ]
    ],
    "delivery": {
      "title": "Dedicated GPU infrastructure",
      "scope": "Dedicated cluster requirements, hosting options, connectivity and operational responsibility.",
      "evidence": "Service scope, capacity requirements and acceptance plan."
    }
  },
  {
    "n": 9,
    "slug": "sovereign-ai",
    "group": "solutions",
    "region": null,
    "title": "Sovereign AI",
    "summary": "Infrastructure planning aligned with data residency and jurisdiction-specific requirements.",
    "lead": "Keep sensitive data, models and operations within the jurisdiction that governs them — with in-country hosting, key custody and controlled access.",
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
    ],
    "overview": "Sovereign AI keeps sensitive data, models and operations under national or organizational jurisdiction. For governments, regulated industries and strategic enterprises, where AI runs and who can access it are as important as performance. WincomAI helps plan in-country infrastructure, key custody and operating models that meet residency and control requirements.",
    "considerations": [
      [
        "Data residency",
        "Which data must remain in-country, and under which laws."
      ],
      [
        "Operational control",
        "Who can administer systems, and from which jurisdictions."
      ],
      [
        "Key custody",
        "Customer-held or in-country encryption keys for sensitive workloads."
      ],
      [
        "Supply chain",
        "Provenance and support arrangements for hardware and software."
      ],
      [
        "Local ecosystem",
        "Partnerships with local operators, universities and industry."
      ]
    ],
    "usecases": [
      [
        "National AI programs",
        "In-country compute for government and public research."
      ],
      [
        "Regulated industries",
        "Financial services, healthcare and energy data kept within jurisdiction."
      ],
      [
        "Language & culture models",
        "Local-language models trained and hosted in-region."
      ],
      [
        "Critical infrastructure",
        "AI for utilities and defense-adjacent sectors with strict control."
      ]
    ],
    "phases": [
      "Map legal, regulatory and policy requirements for data and operations.",
      "Design in-country infrastructure, key custody and access model.",
      "Validate controls with stakeholders and regulators.",
      "Stand up operations with local partners and audit processes."
    ],
    "deliverables": [
      "Residency and control requirements map",
      "In-country infrastructure architecture",
      "Key management and access model",
      "Operating and partnership model",
      "Audit and assurance plan"
    ],
    "faqs": [
      [
        "Is sovereign AI just about data location?",
        "No. It also covers who operates the systems, who holds encryption keys, and which jurisdictions can compel access."
      ],
      [
        "Which regulations apply?",
        "That depends on the country and sector — for example, the UAE has federal and free-zone data protection regimes. Requirements are mapped with your legal advisers."
      ],
      [
        "Can sovereign AI use global models?",
        "Often, if models are hosted and operated within the required boundaries and licensing permits it."
      ],
      [
        "Does WincomAI operate in the UAE?",
        "WincomAI has a regional presence in Dubai to support Middle East engagements."
      ],
      [
        "What should we prepare for a first conversation?",
        "The jurisdictions involved, data categories, regulator or policy requirements, and any existing in-country partners."
      ]
    ],
    "decisions": [
      [
        "Jurisdiction and key custody",
        "Map data flows, administrative access and key ownership to applicable jurisdictional requirements.",
        "Data-flow inventory and legal/compliance review of proposed controls."
      ],
      [
        "Who operates the platform",
        "Decide whether operations sit with an in-country partner, your own staff or a hybrid, and which jurisdictions may administer systems.",
        "Operating responsibility matrix approved by legal and security owners."
      ]
    ],
    "delivery": {
      "title": "Sovereign infrastructure",
      "scope": "Jurisdictional requirements, local hosting, access governance and operating boundaries.",
      "evidence": "Residency requirements and responsibility matrix."
    }
  },
  {
    "n": 10,
    "slug": "research-hpc",
    "group": "solutions",
    "region": null,
    "title": "Research & HPC",
    "summary": "Accelerated computing for universities, engineering and scientific discovery.",
    "lead": "Shared research computing that is fair, reproducible and sustainable to fund, serving both traditional HPC and modern AI.",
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
    ],
    "overview": "Research computing serves many users with very different needs on shared, finite resources. Universities and labs need platforms that are fair, reproducible, secure and sustainable to fund. WincomAI helps institutions plan shared HPC and AI environments that support both traditional research computing and modern AI.",
    "considerations": [
      [
        "User community",
        "Number of groups, skill levels and typical job sizes."
      ],
      [
        "Allocation policy",
        "Fair-share, condo models or project allocations."
      ],
      [
        "Funding model",
        "Grants, central funding and cost recovery for sustainability."
      ],
      [
        "Reproducibility",
        "Containers, environment management and data provenance."
      ],
      [
        "Research data",
        "Storage, sharing and compliance for sensitive research data."
      ]
    ],
    "usecases": [
      [
        "University research computing",
        "Shared clusters serving many departments."
      ],
      [
        "National & consortium facilities",
        "Multi-institution platforms with allocation processes."
      ],
      [
        "Lab AI platforms",
        "GPU resources for machine learning research groups."
      ],
      [
        "Secure research environments",
        "Controlled platforms for sensitive or restricted data."
      ]
    ],
    "phases": [
      "Engage research groups to capture workloads and priorities.",
      "Design shared architecture, allocation and funding model.",
      "Validate with pilot users and benchmark key codes.",
      "Launch with onboarding, training and usage reporting."
    ],
    "deliverables": [
      "Research community requirements report",
      "Shared platform architecture",
      "Allocation and governance policy",
      "Sustainability and cost-recovery model",
      "Onboarding and training plan"
    ],
    "faqs": [
      [
        "How do we balance AI and traditional HPC users?",
        "Separate partitions or queues with clear policies, and shared storage, usually work well."
      ],
      [
        "Can grant-funded hardware join a shared cluster?",
        "Yes — condo models let groups buy in while gaining access to the wider platform."
      ],
      [
        "How is reproducibility supported?",
        "Through containers, versioned software environments and documented data pipelines."
      ],
      [
        "What about sensitive research data?",
        "Dedicated secure enclaves with stricter access controls can sit alongside open research partitions."
      ],
      [
        "What should we prepare for a first conversation?",
        "Research groups and workloads, current shared resources, funding sources, and any sensitive-data requirements."
      ]
    ],
    "decisions": [
      [
        "Research reproducibility",
        "Balance shared cluster scheduling with repeatable environments and dataset lifecycle requirements.",
        "Reproducible benchmark runs and documented environment versions."
      ],
      [
        "Allocation and cost-recovery model",
        "Choose between fair-share, condo and project allocations, and how each is funded over the platform's life.",
        "Funding plan and allocation policy agreed by research leadership."
      ]
    ],
    "delivery": {
      "title": "Research infrastructure",
      "scope": "Shared research compute, allocation policies, storage and scientific application onboarding.",
      "evidence": "Research platform requirements and validation plan."
    }
  },
  {
    "n": 11,
    "slug": "hyperscale-development",
    "group": "solutions",
    "region": null,
    "title": "Hyperscale development",
    "summary": "Collaborative planning for large-scale AI infrastructure and phased capacity expansion.",
    "lead": "Long-horizon campus programs shaped by power, land, permitting and capital. Get feasibility and phasing right before decades are locked in.",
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
    ],
    "overview": "Large-scale data center campuses are long-horizon programs shaped by land, power, permitting, capital and demand. Decisions made at feasibility stage lock in decades of capability. WincomAI supports developers and investors with technical feasibility, phasing and partner coordination for large AI-ready campuses.",
    "considerations": [
      [
        "Power availability",
        "Grid capacity, substation needs and interconnection timelines."
      ],
      [
        "Land & zoning",
        "Parcel size, permitted use, setbacks and community considerations."
      ],
      [
        "Connectivity",
        "Fiber routes, diversity and proximity to network hubs."
      ],
      [
        "Water & environment",
        "Cooling water, environmental reviews and sustainability goals."
      ],
      [
        "Phasing & capital",
        "Building and financing in phases aligned to tenant demand."
      ]
    ],
    "usecases": [
      [
        "Greenfield campus",
        "Feasibility and master planning for new multi-building sites."
      ],
      [
        "Powered-land development",
        "Securing and preparing sites for future data center use."
      ],
      [
        "Investor due diligence",
        "Technical review of campus opportunities."
      ],
      [
        "Build-to-suit",
        "Planning dedicated capacity for an anchor tenant."
      ]
    ],
    "phases": [
      "Screen sites for power, land, fiber, water and permitting.",
      "Develop master plan, phasing and technical design.",
      "Validate with utility studies, risk analysis and partner input.",
      "Coordinate phased delivery with capital and construction partners."
    ],
    "deliverables": [
      "Site screening and feasibility assessment",
      "Campus master plan",
      "Utility and connectivity strategy",
      "Phasing and capital schedule",
      "Risk register and partner plan"
    ],
    "faqs": [
      [
        "What is the biggest constraint on new campuses?",
        "In many markets it is utility power — both available capacity and the time required for interconnection."
      ],
      [
        "How long does campus development take?",
        "Typically years, driven by power, permitting and construction; phasing allows earlier capacity."
      ],
      [
        "Do you invest in or own campuses?",
        "We provide technical and planning support and work with capital partners; ownership structures are project-specific."
      ],
      [
        "Can you help evaluate a site we already hold?",
        "Yes. A feasibility review identifies constraints, opportunities and next steps."
      ],
      [
        "What should we prepare for a first conversation?",
        "Candidate sites or regions, target campus capacity, utility discussions to date, and capital or partnership structure."
      ]
    ],
    "decisions": [
      [
        "Site readiness",
        "Compare power availability, land use, connectivity, water and permitting dependencies before committing capital.",
        "Site diligence checklist and risk-adjusted development schedule."
      ],
      [
        "Phase size and anchor demand",
        "Set the first phase from confirmed or credible demand, keeping utility, land and design options open for later phases.",
        "Demand evidence, utility timeline and phase-one capital plan."
      ]
    ],
    "delivery": {
      "title": "Hyperscale campus development",
      "scope": "Land and utility diligence, campus phasing, civil works, equipment procurement and commissioning coordination.",
      "evidence": "Development schedule, capital scope and delivery risk register."
    }
  },
  {
    "n": 12,
    "slug": "public-sector",
    "group": "solutions",
    "region": null,
    "title": "Public sector",
    "summary": "Discuss mission-specific computing needs, security requirements and deployment constraints.",
    "lead": "Secure, accountable infrastructure for mission workloads, planned to meet compliance obligations, acquisition rules and budget cycles.",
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
    ],
    "overview": "Government and public institutions need AI and digital infrastructure that is secure, accountable, resilient and procured transparently. Mission requirements, compliance obligations and budget cycles all shape what is achievable. WincomAI helps public-sector teams plan infrastructure for mission workloads within those constraints.",
    "considerations": [
      [
        "Security requirements",
        "Applicable frameworks and data classifications for the mission."
      ],
      [
        "Acquisition path",
        "Contract vehicles, timelines and evaluation criteria."
      ],
      [
        "Continuity",
        "Availability, disaster recovery and continuity of operations needs."
      ],
      [
        "Interoperability",
        "Integration with existing agency systems and data."
      ],
      [
        "Accountability",
        "Transparency, auditability and responsible AI policies."
      ]
    ],
    "usecases": [
      [
        "Mission AI workloads",
        "Analytics and AI capabilities supporting agency missions."
      ],
      [
        "Modernisation",
        "Moving legacy systems toward modern, scalable infrastructure."
      ],
      [
        "Secure enclaves",
        "Isolated environments for sensitive data and workloads."
      ],
      [
        "Continuity planning",
        "Resilient infrastructure and recovery capabilities."
      ]
    ],
    "phases": [
      "Define mission needs, data classification and obligations.",
      "Design compliant architecture and acquisition-ready requirements.",
      "Validate with security reviews and stakeholder sign-off.",
      "Support phased implementation and operations."
    ],
    "deliverables": [
      "Mission requirements and constraints summary",
      "Reference architecture mapped to applicable requirements",
      "Control mapping to applicable frameworks",
      "Acquisition-ready requirements input",
      "Implementation and continuity plan"
    ],
    "faqs": [
      [
        "Which compliance frameworks apply?",
        "Common examples include FedRAMP, FISMA/NIST SP 800-53 and CMMC, depending on the agency and data. Requirements are confirmed per program."
      ],
      [
        "Can you support procurement?",
        "We can help develop technical requirements and responses; contracting follows the applicable acquisition rules."
      ],
      [
        "Do you work with state and local government?",
        "Yes, as well as education and other public institutions."
      ],
      [
        "How is responsible AI addressed?",
        "Through governance, transparency, human oversight and testing aligned to applicable policy."
      ],
      [
        "What should we prepare for a first conversation?",
        "Mission requirements, data classification, applicable frameworks, acquisition path and target timelines."
      ]
    ],
    "decisions": [
      [
        "Mission assurance",
        "Translate agency requirements into a control baseline and acquisition-ready scope without assuming authorization.",
        "Requirements traceability matrix and evidence collection plan."
      ],
      [
        "Build, buy or service",
        "Compare agency-owned infrastructure, managed services and authorized cloud options against mission, security and budget constraints.",
        "Options analysis aligned to acquisition and security requirements."
      ]
    ],
    "delivery": {
      "title": "Public sector infrastructure",
      "scope": "Mission requirements, acquisition support, security control mapping and continuity planning.",
      "evidence": "Requirements traceability and acceptance evidence plan."
    }
  },
  {
    "n": 13,
    "slug": "fairfax-virginia",
    "group": "about",
    "region": "NORTH AMERICA",
    "title": "Fairfax, Virginia",
    "summary": "Washington, D.C. metropolitan area · Headquarters",
    "lead": "Headquartered in Fairfax, Virginia, in one of the world's largest data center regions and minutes from Washington, D.C.",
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
    "short": "Fairfax, VA",
    "overview": "WincomAI's headquarters in Fairfax, Virginia places the team in one of the world's most significant data center regions and close to Washington, D.C. That proximity supports engagements with federal agencies, enterprises and infrastructure partners across North America.",
    "considerations": [
      [
        "Regional market",
        "Northern Virginia hosts a very large concentration of data center capacity."
      ],
      [
        "Power & land",
        "Demand has made utility capacity and suitable sites key constraints."
      ],
      [
        "Connectivity",
        "Dense fiber and interconnection ecosystem in the region."
      ],
      [
        "Public-sector proximity",
        "Close to federal agencies and their partners."
      ],
      [
        "Talent",
        "Deep regional pool of infrastructure and technology professionals."
      ]
    ],
    "usecases": [
      [
        "Federal engagements",
        "Supporting agencies and primes in the Washington, D.C. area."
      ],
      [
        "Enterprise AI programs",
        "North American organizations planning AI infrastructure."
      ],
      [
        "Site and partner introductions",
        "Working with regional developers and operators."
      ],
      [
        "In-person workshops",
        "Discovery and design sessions at or near client sites."
      ]
    ],
    "phases": [
      "Initial consultation with the Fairfax team.",
      "Workshops to define requirements and options.",
      "Validation with partners and stakeholders.",
      "Ongoing delivery and support across North America."
    ],
    "deliverables": [
      "Engagement kickoff and discovery workshop",
      "Requirements and options summary",
      "Partner and site introductions where appropriate",
      "Planning roadmap",
      "Ongoing advisory support"
    ],
    "faqs": [
      [
        "Where is the Fairfax office?",
        "WincomAI is headquartered in Fairfax, Virginia. Contact us to arrange a meeting."
      ],
      [
        "Do you only work in Virginia?",
        "No — the Fairfax team supports clients across North America."
      ],
      [
        "Can we meet in person?",
        "Yes. Workshops can be held in the Washington, D.C. area or at your site."
      ],
      [
        "How do we start?",
        "Use the contact form or call +1 (888) 487-7801 to schedule an initial consultation."
      ],
      [
        "What should we prepare for a first conversation?",
        "A short description of your project, timeline and preferred meeting location; we will propose an agenda for the first session."
      ]
    ],
    "decisions": [
      [
        "North American engagement",
        "Confirm project location, utility territory, local permitting and delivery responsibilities during discovery.",
        "Regional feasibility brief and named project dependencies."
      ],
      [
        "Local, remote or hybrid engagement",
        "Agree which workshops and reviews happen in person in the Washington, D.C. area and which run remotely.",
        "Engagement plan with meeting cadence and decision owners."
      ]
    ],
    "delivery": {
      "title": "North American project engagement",
      "scope": "Coordinate project requirements, site evaluation and delivery partner discussions from Fairfax.",
      "evidence": "Regional engagement scope and project action plan."
    }
  },
  {
    "n": 14,
    "slug": "dubai-uae",
    "group": "about",
    "region": "MIDDLE EAST",
    "title": "Dubai, UAE",
    "summary": "Regional presence · International collaboration",
    "lead": "A regional presence in Dubai supporting AI and data center programs across the UAE and the wider Middle East.",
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
    "short": "Dubai, UAE",
    "overview": "WincomAI's Dubai presence supports organizations across the UAE and wider Middle East, where national AI strategies and digital transformation are driving demand for advanced infrastructure. The regional team helps clients plan AI and data center capacity that respects local requirements and builds strong local partnerships.",
    "considerations": [
      [
        "National strategies",
        "Regional AI and digital agendas shape priorities and funding."
      ],
      [
        "Data regulation",
        "Federal and free-zone data protection regimes may apply."
      ],
      [
        "Climate",
        "High ambient temperatures make cooling efficiency especially important."
      ],
      [
        "Partnerships",
        "Local partners, operators and government stakeholders are key."
      ],
      [
        "Regional reach",
        "Dubai serves as a hub for wider Middle East engagements."
      ]
    ],
    "usecases": [
      [
        "Sovereign & government AI",
        "In-region infrastructure for public-sector programs."
      ],
      [
        "Enterprise AI",
        "Regional enterprises adopting AI at scale."
      ],
      [
        "Data center development",
        "Planning capacity suited to the regional climate."
      ],
      [
        "Partnerships",
        "Connecting technology, energy and capital partners."
      ]
    ],
    "phases": [
      "Initial consultation with the Dubai team.",
      "Map regional requirements, partners and options.",
      "Validate with local stakeholders and advisers.",
      "Support delivery and ongoing regional engagement."
    ],
    "deliverables": [
      "Regional discovery workshop",
      "Requirements and regulatory considerations summary",
      "Climate-appropriate infrastructure options",
      "Partner engagement plan",
      "Planning roadmap"
    ],
    "faqs": [
      [
        "Which countries does the Dubai team cover?",
        "The UAE and the wider Middle East region. Contact us to discuss a specific country."
      ],
      [
        "How does climate affect infrastructure design?",
        "High ambient temperatures reduce free-cooling opportunities and make efficient, often liquid-based, cooling more important."
      ],
      [
        "Can you support sovereign AI in the region?",
        "Yes — see our Sovereign AI capability for how residency and control requirements are planned."
      ],
      [
        "How do we contact the Dubai team?",
        "Use the contact form and select your region, or call +1 (888) 487-7801."
      ],
      [
        "What should we prepare for a first conversation?",
        "Your country and sector, project scope, timeline, and any local partners or regulatory considerations already identified."
      ]
    ],
    "decisions": [
      [
        "Middle East engagement",
        "Evaluate climate, utility availability, data residency and local delivery requirements for each proposed site.",
        "Regional constraints register and partner due-diligence checklist."
      ],
      [
        "Regional partner model",
        "Decide which local operators, advisers and stakeholders take part, and at which stage of the program.",
        "Partner map with roles and engagement timing."
      ]
    ],
    "delivery": {
      "title": "Middle East project engagement",
      "scope": "Coordinate regional requirements, climate-specific engineering and local delivery partner discussions.",
      "evidence": "Regional constraints and delivery responsibility plan."
    }
  },
  {
    "n": 15,
    "slug": "data-center-development",
    "group": "infrastructure",
    "region": null,
    "title": "Data center development & construction",
    "summary": "Develop a coordinated delivery plan from site control and utility engagement through construction and commissioning.",
    "lead": "Develop a coordinated delivery plan from site control and utility engagement through construction and commissioning. Align scope, responsibilities and acceptance requirements before commitments are made.",
    "focus": [
      {
        "t": "Site and utility readiness",
        "d": "Review land constraints, utility commitments, fiber access and environmental dependencies."
      },
      {
        "t": "Design and permitting",
        "d": "Coordinate design responsibilities, permit submissions and independent engineering review."
      },
      {
        "t": "Construction coordination",
        "d": "Establish procurement dependencies, construction sequencing, quality inspections and change control."
      },
      {
        "t": "Commissioning and handover",
        "d": "Define integrated systems tests, as-built records and operational handover criteria."
      }
    ],
    "related": [
      "hyperscale-development",
      "energy-cooling",
      "gpu-accelerated-computing"
    ],
    "tags": [
      "Site and utility readiness",
      "Design and permitting",
      "Construction coordination"
    ],
    "overview": "Develop a coordinated delivery plan from site control and utility engagement through construction and commissioning. Review land constraints, utility commitments, fiber access and environmental dependencies. Coordinate design responsibilities, permit submissions and independent engineering review. Establish procurement dependencies, construction sequencing, quality inspections and change control. Define integrated systems tests, as-built records and operational handover criteria.",
    "considerations": [
      [
        "Site and utility readiness",
        "Review land constraints, utility commitments, fiber access and environmental dependencies."
      ],
      [
        "Design and permitting",
        "Coordinate design responsibilities, permit submissions and independent engineering review."
      ],
      [
        "Construction coordination",
        "Establish procurement dependencies, construction sequencing, quality inspections and change control."
      ],
      [
        "Commissioning and handover",
        "Define integrated systems tests, as-built records and operational handover criteria."
      ],
      [
        "Delivery responsibilities",
        "Confirm qualified delivery partners, commercial scope and applicable local requirements."
      ]
    ],
    "usecases": [
      [
        "Site and utility readiness",
        "Review land constraints, utility commitments, fiber access and environmental dependencies."
      ],
      [
        "Design and permitting",
        "Coordinate design responsibilities, permit submissions and independent engineering review."
      ],
      [
        "Construction coordination",
        "Establish procurement dependencies, construction sequencing, quality inspections and change control."
      ],
      [
        "Commissioning and handover",
        "Define integrated systems tests, as-built records and operational handover criteria."
      ]
    ],
    "phases": [
      "Review land constraints, utility commitments, fiber access and environmental dependencies.",
      "Coordinate design responsibilities, permit submissions and independent engineering review.",
      "Establish procurement dependencies, construction sequencing, quality inspections and change control.",
      "Define integrated systems tests, as-built records and operational handover criteria."
    ],
    "deliverables": [
      "Site and utility readiness requirements and review record",
      "Design and permitting requirements and review record",
      "Construction coordination requirements and review record",
      "Commissioning and handover requirements and review record",
      "Agreed responsibility and acceptance matrix"
    ],
    "faqs": [
      [
        "How is site and utility readiness addressed?",
        "Review land constraints, utility commitments, fiber access and environmental dependencies."
      ],
      [
        "How is design and permitting addressed?",
        "Coordinate design responsibilities, permit submissions and independent engineering review."
      ],
      [
        "How is construction coordination addressed?",
        "Establish procurement dependencies, construction sequencing, quality inspections and change control."
      ],
      [
        "How is commissioning and handover addressed?",
        "Define integrated systems tests, as-built records and operational handover criteria."
      ],
      [
        "Can services be tailored to an existing facility?",
        "Yes, subject to assessment, agreed scope and qualified delivery resources."
      ]
    ],
    "decisions": [
      [
        "Site and utility readiness",
        "Review land constraints, utility commitments, fiber access and environmental dependencies.",
        "Documented requirements and stakeholder review."
      ],
      [
        "Commissioning and handover",
        "Define integrated systems tests, as-built records and operational handover criteria.",
        "Agreed acceptance criteria and review records."
      ]
    ],
    "delivery": {
      "title": "Data center development & construction",
      "scope": "Review land constraints, utility commitments, fiber access and environmental dependencies. Coordinate design responsibilities, permit submissions and independent engineering review. Establish procurement dependencies, construction sequencing, quality inspections and change control. Define integrated systems tests, as-built records and operational handover criteria.",
      "evidence": "Requirements register, responsibility matrix and acceptance documentation."
    }
  },
  {
    "n": 16,
    "slug": "equipment-procurement",
    "group": "infrastructure",
    "region": null,
    "title": "Critical equipment procurement",
    "summary": "Translate facility and compute requirements into equipment packages, supplier evaluations and delivery schedules.",
    "lead": "Translate facility and compute requirements into equipment packages, supplier evaluations and delivery schedules. Align scope, responsibilities and acceptance requirements before commitments are made.",
    "focus": [
      {
        "t": "Equipment specifications",
        "d": "Define electrical, thermal and compute requirements, interfaces and acceptance criteria."
      },
      {
        "t": "Supplier evaluation",
        "d": "Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms."
      },
      {
        "t": "Logistics and lead times",
        "d": "Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections."
      },
      {
        "t": "Factory and site acceptance",
        "d": "Agree factory and site tests, documentation requirements and nonconformance resolution."
      }
    ],
    "related": [
      "data-center-engineering",
      "energy-cooling",
      "gpu-accelerated-computing"
    ],
    "tags": [
      "Equipment specifications",
      "Supplier evaluation",
      "Logistics and lead times"
    ],
    "overview": "Translate facility and compute requirements into equipment packages, supplier evaluations and delivery schedules. Define electrical, thermal and compute requirements, interfaces and acceptance criteria. Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms. Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections. Agree factory and site tests, documentation requirements and nonconformance resolution.",
    "considerations": [
      [
        "Equipment specifications",
        "Define electrical, thermal and compute requirements, interfaces and acceptance criteria."
      ],
      [
        "Supplier evaluation",
        "Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms."
      ],
      [
        "Logistics and lead times",
        "Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections."
      ],
      [
        "Factory and site acceptance",
        "Agree factory and site tests, documentation requirements and nonconformance resolution."
      ],
      [
        "Delivery responsibilities",
        "Confirm qualified delivery partners, commercial scope and applicable local requirements."
      ]
    ],
    "usecases": [
      [
        "Equipment specifications",
        "Define electrical, thermal and compute requirements, interfaces and acceptance criteria."
      ],
      [
        "Supplier evaluation",
        "Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms."
      ],
      [
        "Logistics and lead times",
        "Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections."
      ],
      [
        "Factory and site acceptance",
        "Agree factory and site tests, documentation requirements and nonconformance resolution."
      ]
    ],
    "phases": [
      "Define electrical, thermal and compute requirements, interfaces and acceptance criteria.",
      "Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms.",
      "Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections.",
      "Agree factory and site tests, documentation requirements and nonconformance resolution."
    ],
    "deliverables": [
      "Equipment specifications requirements and review record",
      "Supplier evaluation requirements and review record",
      "Logistics and lead times requirements and review record",
      "Factory and site acceptance requirements and review record",
      "Agreed responsibility and acceptance matrix"
    ],
    "faqs": [
      [
        "How is equipment specifications addressed?",
        "Define electrical, thermal and compute requirements, interfaces and acceptance criteria."
      ],
      [
        "How is supplier evaluation addressed?",
        "Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms."
      ],
      [
        "How is logistics and lead times addressed?",
        "Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections."
      ],
      [
        "How is factory and site acceptance addressed?",
        "Agree factory and site tests, documentation requirements and nonconformance resolution."
      ],
      [
        "Can services be tailored to an existing facility?",
        "Yes, subject to assessment, agreed scope and qualified delivery resources."
      ]
    ],
    "decisions": [
      [
        "Equipment specifications",
        "Define electrical, thermal and compute requirements, interfaces and acceptance criteria.",
        "Documented requirements and stakeholder review."
      ],
      [
        "Factory and site acceptance",
        "Agree factory and site tests, documentation requirements and nonconformance resolution.",
        "Agreed acceptance criteria and review records."
      ]
    ],
    "delivery": {
      "title": "Critical equipment procurement",
      "scope": "Define electrical, thermal and compute requirements, interfaces and acceptance criteria. Compare qualified suppliers on technical compliance, warranty, service coverage and commercial terms. Track manufacturing slots, transport constraints, delivery dependencies and receiving inspections. Agree factory and site tests, documentation requirements and nonconformance resolution.",
      "evidence": "Requirements register, responsibility matrix and acceptance documentation."
    }
  },
  {
    "n": 17,
    "slug": "operations-maintenance",
    "group": "infrastructure",
    "region": null,
    "title": "Operations & maintenance",
    "summary": "Prepare critical facilities for reliable operations through maintenance planning, monitoring and documented response procedures.",
    "lead": "Prepare critical facilities for reliable operations through maintenance planning, monitoring and documented response procedures. Align scope, responsibilities and acceptance requirements before commitments are made.",
    "focus": [
      {
        "t": "Preventive maintenance",
        "d": "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions."
      },
      {
        "t": "Monitoring and escalation",
        "d": "Define alarm ownership, escalation procedures and incident documentation."
      },
      {
        "t": "Spares and lifecycle planning",
        "d": "Identify critical spares, replacement lead times and refresh dependencies."
      },
      {
        "t": "Operational readiness",
        "d": "Prepare operating procedures, training, handover records and periodic readiness reviews."
      }
    ],
    "related": [
      "energy-cooling",
      "gpu-accelerated-computing",
      "data-center-engineering"
    ],
    "tags": [
      "Preventive maintenance",
      "Monitoring and escalation",
      "Spares and lifecycle planning"
    ],
    "overview": "Prepare critical facilities for reliable operations through maintenance planning, monitoring and documented response procedures. Build asset registers and maintenance schedules based on manufacturer guidance and site conditions. Define alarm ownership, escalation procedures and incident documentation. Identify critical spares, replacement lead times and refresh dependencies. Prepare operating procedures, training, handover records and periodic readiness reviews.",
    "considerations": [
      [
        "Preventive maintenance",
        "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions."
      ],
      [
        "Monitoring and escalation",
        "Define alarm ownership, escalation procedures and incident documentation."
      ],
      [
        "Spares and lifecycle planning",
        "Identify critical spares, replacement lead times and refresh dependencies."
      ],
      [
        "Operational readiness",
        "Prepare operating procedures, training, handover records and periodic readiness reviews."
      ],
      [
        "Delivery responsibilities",
        "Confirm qualified delivery partners, commercial scope and applicable local requirements."
      ]
    ],
    "usecases": [
      [
        "Preventive maintenance",
        "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions."
      ],
      [
        "Monitoring and escalation",
        "Define alarm ownership, escalation procedures and incident documentation."
      ],
      [
        "Spares and lifecycle planning",
        "Identify critical spares, replacement lead times and refresh dependencies."
      ],
      [
        "Operational readiness",
        "Prepare operating procedures, training, handover records and periodic readiness reviews."
      ]
    ],
    "phases": [
      "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions.",
      "Define alarm ownership, escalation procedures and incident documentation.",
      "Identify critical spares, replacement lead times and refresh dependencies.",
      "Prepare operating procedures, training, handover records and periodic readiness reviews."
    ],
    "deliverables": [
      "Preventive maintenance requirements and review record",
      "Monitoring and escalation requirements and review record",
      "Spares and lifecycle planning requirements and review record",
      "Operational readiness requirements and review record",
      "Agreed responsibility and acceptance matrix"
    ],
    "faqs": [
      [
        "How is preventive maintenance addressed?",
        "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions."
      ],
      [
        "How is monitoring and escalation addressed?",
        "Define alarm ownership, escalation procedures and incident documentation."
      ],
      [
        "How is spares and lifecycle planning addressed?",
        "Identify critical spares, replacement lead times and refresh dependencies."
      ],
      [
        "How is operational readiness addressed?",
        "Prepare operating procedures, training, handover records and periodic readiness reviews."
      ],
      [
        "Can services be tailored to an existing facility?",
        "Yes, subject to assessment, agreed scope and qualified delivery resources."
      ]
    ],
    "decisions": [
      [
        "Preventive maintenance",
        "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions.",
        "Documented requirements and stakeholder review."
      ],
      [
        "Operational readiness",
        "Prepare operating procedures, training, handover records and periodic readiness reviews.",
        "Agreed acceptance criteria and review records."
      ]
    ],
    "delivery": {
      "title": "Operations & maintenance",
      "scope": "Build asset registers and maintenance schedules based on manufacturer guidance and site conditions. Define alarm ownership, escalation procedures and incident documentation. Identify critical spares, replacement lead times and refresh dependencies. Prepare operating procedures, training, handover records and periodic readiness reviews.",
      "evidence": "Requirements register, responsibility matrix and acceptance documentation."
    }
  },
  {
    "n": 18,
    "slug": "gpu-technology-center",
    "group": "infrastructure",
    "region": null,
    "title": "GPU Technology Center",
    "summary": "Compare accelerator platforms and plan GPU clusters, rack-scale systems, network, storage and facility requirements.",
    "lead": "From accelerator selection to rack-scale AI factories: configure compute, network, storage, power and cooling in one engineering workspace.",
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
      "gpu-accelerated-computing",
      "energy-cooling",
      "equipment-procurement"
    ],
    "tags": [
      "Training",
      "Inference",
      "Multi-GPU fabric"
    ],
    "overview": "The GPU Technology Center brings accelerator selection, workload memory sizing, rack density, fabric planning and facility economics together. Compare reference hardware configurations, then build an indicative infrastructure assessment with explicit assumptions. Final equipment selection and engineering design require OEM validation and workload testing.",
    "considerations": [
      [
        "Workload profile",
        "Training, fine-tuning and inference stress compute, memory and network differently; size each separately."
      ],
      [
        "Accelerator memory",
        "Model parameters, context length and batch size determine the minimum GPU memory per node."
      ],
      [
        "Interconnect",
        "Multi-node training needs high-bandwidth, low-latency east-west fabric; inference often does not."
      ],
      [
        "Rack power",
        "Dense GPU servers commonly push racks from roughly 30 kW to beyond 100 kW, which drives cooling choices."
      ],
      [
        "Storage throughput",
        "Data loaders and checkpointing must keep accelerators busy; plan parallel or high-throughput object storage."
      ]
    ],
    "usecases": [
      [
        "Foundation & domain model training",
        "Multi-node clusters planned for sustained, distributed training runs with frequent checkpointing."
      ],
      [
        "Production inference",
        "Right-sized inference pools optimized for latency, throughput and cost per request."
      ],
      [
        "Fine-tuning & RAG",
        "Smaller, flexible clusters for adapting open models to enterprise data and retrieval pipelines."
      ],
      [
        "Accelerated analytics & simulation",
        "GPU-accelerated data processing, rendering and scientific workloads alongside AI."
      ]
    ],
    "phases": [
      "Profile models, datasets, utilization targets and growth expectations.",
      "Compare accelerator, node and fabric options with power and cost trade-offs.",
      "Benchmark representative workloads and confirm acceptance criteria.",
      "Phase procurement, staging, burn-in and handover to operations."
    ],
    "deliverables": [
      "Workload sizing model and assumptions register",
      "Cluster reference architecture (compute, fabric, storage)",
      "Power, cooling and rack-layout requirements",
      "Benchmark and acceptance test plan",
      "Phased procurement and deployment roadmap"
    ],
    "faqs": [
      [
        "How many GPUs do we actually need?",
        "It depends on model size, data volume, target training time or request throughput, and expected utilization. We build a sizing model from those inputs rather than starting from a hardware catalog."
      ],
      [
        "Should we separate training and inference?",
        "Often yes. Training favors tightly coupled clusters with fast interconnect; inference favors scalable pools tuned for latency and cost. Shared clusters can work with good scheduling."
      ],
      [
        "Can existing data center space host GPU servers?",
        "Sometimes, but GPU racks typically need far more power and cooling than legacy IT. We assess electrical and thermal headroom before recommending retrofit or new capacity."
      ],
      [
        "Do you sell specific GPU brands?",
        "Our planning guidance is vendor-neutral and based on your workload. Product selection follows requirements, availability and total cost."
      ],
      [
        "What should we prepare for a first conversation?",
        "Model types and sizes, expected training runs or request volumes, target timelines, any existing hardware, and where you would prefer to host."
      ]
    ],
    "decisions": [
      [
        "Scale-up or scale-out",
        "Compare model memory fit, collective communication and failure domains before choosing node topology.",
        "Representative training and inference benchmarks with measured utilization."
      ],
      [
        "Shared or dedicated training and inference",
        "Decide whether training and inference share one cluster or run in separate pools, based on utilization, latency targets and scheduling complexity.",
        "Utilization forecasts per workload and latency targets for serving."
      ]
    ],
    "delivery": {
      "title": "GPU cluster integration",
      "scope": "Accelerator selection, node configuration, fabric design, storage integration and workload acceptance.",
      "evidence": "Validated bill of materials, topology and benchmark acceptance criteria."
    },
    "short": "GPU Technology Center"
  }
];
if (typeof module !== 'undefined') module.exports = WINCOM_PAGES;
