const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max, d = 2) => parseFloat((Math.random() * (max - min) + min).toFixed(d));

// GET /api/dashboard/overview  (protected)
const getOverview = (req, res) => {
  res.json({
    success: true,
    data: {
      user: req.user.name,
      plan: req.user.plan,
      overview: {
        totalRequests: randomInt(1_200_000, 9_800_000),
        successRate: `${randomFloat(99.94, 99.99, 2)}%`,
        avgLatency: `${randomFloat(0.08, 0.15, 2)}ms`,
        activeRegions: randomInt(3, 6),
        alertsToday: randomInt(0, 3),
        deploymentsThisWeek: randomInt(2, 12),
      },
    },
  });
};

// GET /api/dashboard/activity  (protected)
const getActivity = (req, res) => {
  const activities = [
    { type: "deploy",  message: "Deployment to US-East completed",   time: "2 mins ago",  status: "success" },
    { type: "alert",   message: "Latency spike detected in AP-South", time: "18 mins ago", status: "warning" },
    { type: "deploy",  message: "Auto-scaling triggered in EU-West",  time: "1 hour ago",  status: "info"    },
    { type: "metric",  message: "Performance boost reached +47%",     time: "3 hours ago", status: "success" },
    { type: "update",  message: "AI model retrained with new data",   time: "5 hours ago", status: "info"    },
    { type: "alert",   message: "Error rate normalized to 0.001%",    time: "8 hours ago", status: "success" },
  ];

  res.json({ success: true, data: activities });
};

// GET /api/dashboard/regions  (protected)
const getRegions = (req, res) => {
  const regions = [
    { name: "US East",   code: "us-east-1", latency: `${randomFloat(0.07, 0.1, 2)}ms`,  load: randomInt(65, 90),  status: "healthy" },
    { name: "EU West",   code: "eu-west-1", latency: `${randomFloat(0.1, 0.14, 2)}ms`,  load: randomInt(50, 75),  status: "healthy" },
    { name: "AP South",  code: "ap-south-1",latency: `${randomFloat(0.12, 0.17, 2)}ms`, load: randomInt(40, 70),  status: "healthy" },
    { name: "US West",   code: "us-west-2", latency: `${randomFloat(0.08, 0.12, 2)}ms`, load: randomInt(55, 80),  status: "healthy" },
    { name: "SA East",   code: "sa-east-1", latency: `${randomFloat(0.18, 0.25, 2)}ms`, load: randomInt(30, 55),  status: "healthy" },
  ];

  res.json({ success: true, data: regions });
};

module.exports = { getOverview, getActivity, getRegions };
