// The rules. No page code in here, so the tests can run without a browser.

export const CHECKS = [
  { id: "tests", label: "Automated tests passed", required: true },
  { id: "review", label: "Code reviewed by someone else", required: true },
  { id: "security", label: "Security scan has no open criticals", required: true },
  { id: "rollback", label: "Rollback plan written down", required: true },
  { id: "comms", label: "Stakeholders told about the release", required: false },
  { id: "monitoring", label: "Dashboards and alerts checked", required: false },
];

// doneIds: ids of the checks that are complete.
// Returns { status: "no-go" | "caution" | "go", blockers, warnings }
export function evaluate(doneIds, checks = CHECKS) {
  const done = new Set(doneIds);
  const open = checks.filter((check) => !done.has(check.id));
  const blockers = open.filter((check) => check.required);
  const warnings = open.filter((check) => !check.required);

  let status = "go";
  if (blockers.length > 0) status = "no-go";
  else if (warnings.length > 0) status = "caution";

  return { status, blockers, warnings };
}
