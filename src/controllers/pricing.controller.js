// GET /api/pricing/plans
const getPlans = (req, res) => {
  const plans = [
    {
      id: "core",
      badge: "Starter",
      name: "CORE",
      price: 49,
      currency: "USD",
      period: "month",
      description: "Perfect for small teams getting started with AI-powered performance optimization.",
      features: [
        "Up to 10M requests/month",
        "5 integrations",
        "Real-time monitoring",
        "Email support",
        "2 team members",
        "Basic analytics dashboard",
      ],
      highlighted: false,
      cta: "Get Started",
    },
    {
      id: "pro",
      badge: "Most Popular",
      name: "APEX PRO",
      price: 199,
      currency: "USD",
      period: "month",
      description: "For engineering teams that demand maximum performance and 99.99% reliability.",
      features: [
        "Unlimited requests",
        "200+ integrations",
        "AI optimization engine",
        "24/7 priority support",
        "20 team members",
        "Custom dashboards",
        "Edge deployment (150 PoPs)",
        "Advanced anomaly detection",
      ],
      highlighted: true,
      cta: "Launch Platform",
    },
    {
      id: "ultra",
      badge: "Enterprise",
      name: "ULTRA",
      price: null,
      currency: "USD",
      period: "custom",
      description: "Mission-critical infrastructure for organizations that cannot afford downtime.",
      features: [
        "Unlimited everything",
        "Dedicated infrastructure",
        "Custom SLA guarantee",
        "White-glove onboarding",
        "Unlimited team members",
        "Custom AI models",
        "On-premise deployment option",
        "Dedicated account manager",
      ],
      highlighted: false,
      cta: "Contact Sales",
    },
  ];

  res.json({ success: true, data: plans });
};

// GET /api/pricing/plans/:id
const getPlanById = (req, res) => {
  const validIds = ["core", "pro", "ultra"];
  const { id } = req.params;

  if (!validIds.includes(id)) {
    return res.status(404).json({ success: false, message: "Plan not found." });
  }

  // In a real app, fetch from DB
  res.json({ success: true, data: { id, message: `Details for ${id} plan returned.` } });
};

// POST /api/pricing/checkout  (mock — integrate Stripe in production)
const checkout = (req, res) => {
  const { planId, email } = req.body;

  if (!planId || !email) {
    return res.status(400).json({ success: false, message: "planId and email are required." });
  }

  const validPlans = ["core", "pro", "ultra"];
  if (!validPlans.includes(planId)) {
    return res.status(400).json({ success: false, message: "Invalid plan." });
  }

  // In production: create a Stripe checkout session here
  res.json({
    success: true,
    message: "Checkout session created (mock).",
    data: {
      sessionId: `cs_mock_${Date.now()}`,
      planId,
      email,
      redirectUrl: `http://localhost:3000/checkout/success?plan=${planId}`,
    },
  });
};

module.exports = { getPlans, getPlanById, checkout };
