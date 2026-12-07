import * as React from "react";

import { useLivePatients } from "@/components/data-display/patient-monitor/use-live-vitals";
import { alertPanelRenderer, withAlertFlags } from "@/layouts/intercept-live/alert-panel/alert-panel";
import { sampleAlertDetails, samplePatientConsults } from "@/layouts/intercept-live/alert-panel/sample-data/sample-alert-panel";
import { InterceptLive } from "@/layouts/intercept-live/intercept-live";
import { MonitoringPanel } from "@/layouts/intercept-live/monitoring/monitoring-panel";
import { sampleEscalationTargets } from "@/layouts/intercept-live/monitoring/sample-data/sample-monitoring";
import { worstOpenSeverity } from "@/layouts/intercept-live/monitoring/triage-queue";
import { samplePatientRecords } from "@/layouts/intercept-live/patient-details/sample-data/sample-patient-details";
import { useSampleLiveFeed } from "@/layouts/intercept-live/sample-data/use-sample-live-feed";
import { sampleHospitals, sampleShift, sampleShiftEndsAt, sampleTeam, sampleUser } from "@/layouts/intercept-live/sample-data/sample-workspace";
import { AlertToasts, useClosedResolutions } from "@/layouts/intercept-live/shared/alert-toasts";
import { withFlagDetails } from "@/layouts/intercept-live/shared/flag-details";
import { useAddressedAlerts } from "@/layouts/intercept-live/shared/live-feed";
import { PatientTonesProvider, usePatientToneStore } from "@/layouts/intercept-live/shared/patient-tones";
import { withSepsis } from "@/layouts/intercept-live/shared/sepsis-status";

/**
 * Intercept Live's Monitoring page on its own, for a portfolio: the app's Sidebar and header around it, with only
 * Monitoring working (the shell's other pages aren't in this build). The panel, its filters, the live feed, the alert
 * modal and the alert toasts work; cards and alerts don't open a patient's page. The data is the prototype's sample
 * live feed: vitals move, alerts fire, change and resolve on a loop.
 */
function MonitoringDemo() {
	const { patients: fed, alerts: feedAlerts, everyAlert, notices, caption, withScenarioRecords, withScenarioAlertDetails } =
		useSampleLiveFeed();
	const patients = useLivePatients(fed);
	const records = withScenarioRecords(samplePatientRecords);
	const alertDetails = withScenarioAlertDetails(
		sampleAlertDetails({ alerts: everyAlert, monitoringPatients: patients, records }),
	);
	const patientConsults = samplePatientConsults({ monitoringPatients: patients, records });

	// Alert actions apply here, so one taken in the alert modal shows on the cards and in the live feed.
	const { alerts, handleAlertAction } = useAddressedAlerts(feedAlerts);
	// Closing a Resolved toast resets that patient's card to no alert.
	const { closedResolutions, closeResolved } = useClosedResolutions();
	// One avatar color per patient, on the cards, the toasts and the alert modal.
	const toneStore = usePatientToneStore(patients);
	const flaggedPatients = React.useMemo(() => withFlagDetails(patients, records), [patients, records]);
	// Each open alert's flag first, and the sepsis status's flag before it.
	const monitoringCards = React.useMemo(
		() => withSepsis(withAlertFlags(flaggedPatients, alerts, alertDetails), records),
		[flaggedPatients, alerts, alertDetails, records],
	);

	return (
		<PatientTonesProvider value={toneStore}>
			<InterceptLive
				user={sampleUser}
				shift={sampleShift}
				shiftEndsAt={sampleShiftEndsAt}
				team={sampleTeam}
				// The Clinical workspace only: no workspace switcher in the account menu.
				workspaces={["Clinical"]}
				unreadMessages={0}
				alerts={alerts}
				navAlerts={{ Monitoring: worstOpenSeverity(alerts) }}
				defaultPage='Monitoring'
				renderAlert={alertPanelRenderer({
					details: alertDetails,
					consults: patientConsults,
					records,
					alerts,
					escalationTargets: sampleEscalationTargets,
					onAlertAction: handleAlertAction,
				})}
				pages={{
					Monitoring: (
						<MonitoringPanel
							records={records}
							hospitals={sampleHospitals}
							patients={monitoringCards}
							alerts={alerts}
							escalationTargets={sampleEscalationTargets}
							onAlertAction={handleAlertAction}
							liveFeed={caption}
							closedResolutions={closedResolutions}
						/>
					),
				}}
			>
				{/* The feed's alerts, so the clinician's own actions don't toast. */}
				<AlertToasts alerts={feedAlerts} patients={patients} onCloseResolved={closeResolved} notices={notices} />
			</InterceptLive>
		</PatientTonesProvider>
	);
}

export { MonitoringDemo };
