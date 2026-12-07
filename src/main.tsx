import { createRoot } from "react-dom/client";

import "@/styles/globals.css";

import { MonitoringDemo } from "@/app/monitoring-demo";

createRoot(document.getElementById("root")!).render(
	// No StrictMode, as in the Storybook the page was built in: the live feed's timers and the toasts run once.
	<MonitoringDemo />,
);
