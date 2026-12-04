import { useState } from "react";
import { Lightbulb, MessageSquarePlus, Send } from "lucide-react";
import { useLocation } from "react-router-dom";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Textarea from "@/components/ui/Textarea";
import { useAuth } from "@/context/AuthContext";
import supabase from "@/lib/supabaseClient";

const EMPTY_REPORT = {
  reportType: "issue",
  title: "",
  description: "",
  reproductionSteps: "",
  expectedBehavior: "",
};

export default function FeedbackReportButton() {
  const { profile, user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [report, setReport] = useState(EMPTY_REPORT);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const pagePath = `${location.pathname}${location.hash}`;

  function closeModal() {
    if (isSubmitting) return;
    setIsOpen(false);
    setReport(EMPTY_REPORT);
    setError("");
    setSubmitted(false);
  }

  async function submitReport(event) {
    event.preventDefault();
    setError("");

    if (!user?.id) {
      setError("Your session is unavailable. Sign in again before submitting feedback.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error: insertError } = await supabase.from("feedback_reports").insert({
        created_by: user.id,
        organization_id: profile?.organization_id || null,
        report_type: report.reportType,
        title: report.title.trim(),
        description: report.description.trim(),
        reproduction_steps: report.reproductionSteps.trim() || null,
        expected_behavior: report.expectedBehavior.trim() || null,
        page_path: pagePath,
      });

      if (insertError) throw insertError;
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError.message || "Could not submit your report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <Button
        aria-label="Report an issue or suggest an improvement"
        className="fixed bottom-5 right-5 z-40 rounded-full px-4 py-3 shadow-lg"
        onClick={() => {
          setError("");
          setIsOpen(true);
        }}
      >
        <MessageSquarePlus aria-hidden="true" className="size-4" />
        <span>Report</span>
      </Button>

      <Modal
        className="max-h-[90vh] max-w-2xl overflow-y-auto"
        isOpen={isOpen}
        onClose={closeModal}
        title={submitted ? "Report submitted" : "Report an issue or idea"}
      >
        {submitted ? (
          <div className="space-y-4">
            <p className="text-sm text-textSecondary">
              Thanks for the feedback. It has been saved for the product team.
            </p>
            <Button onClick={closeModal}>Done</Button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={submitReport}>
            <p className="text-sm text-textSecondary">
              Tell us what happened or what would make the application better. The current page is
              included automatically.
            </p>
            <p className="text-xs text-textSecondary">
              Do not include passwords, API keys, or sensitive candidate information.
            </p>

            <label className="block text-sm font-medium text-textPrimary">
              Report type
              <select
                className="mt-1 min-h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                onChange={(event) =>
                  setReport((current) => ({ ...current, reportType: event.target.value }))
                }
                value={report.reportType}
              >
                <option value="issue">Issue / bug</option>
                <option value="improvement">Improvement idea</option>
              </select>
            </label>

            <label className="block text-sm font-medium text-textPrimary">
              Short title
              <input
                className="mt-1 min-h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                maxLength={160}
                minLength={4}
                onChange={(event) =>
                  setReport((current) => ({ ...current, title: event.target.value }))
                }
                required
                value={report.title}
              />
            </label>

            <Textarea
              label="Description"
              maxLength={5000}
              minLength={10}
              onChange={(event) =>
                setReport((current) => ({ ...current, description: event.target.value }))
              }
              placeholder="Describe the issue or improvement in enough detail for someone else to understand it."
              required
              value={report.description}
            />

            <Textarea
              description="Include steps another person can follow to reproduce the issue."
              label="Steps to reproduce (optional)"
              maxLength={5000}
              onChange={(event) =>
                setReport((current) => ({ ...current, reproductionSteps: event.target.value }))
              }
              value={report.reproductionSteps}
            />

            <Textarea
              label="Expected result (optional)"
              maxLength={2000}
              onChange={(event) =>
                setReport((current) => ({ ...current, expectedBehavior: event.target.value }))
              }
              value={report.expectedBehavior}
            />

            <div className="rounded-md bg-surface px-3 py-2 text-xs text-textSecondary">
              <span className="inline-flex items-center gap-1 font-medium text-textPrimary">
                <Lightbulb aria-hidden="true" className="size-3.5" />
                Current page
              </span>
              <p className="mt-1 break-all">{pagePath}</p>
            </div>

            {error && (
              <p className="text-sm text-error" role="alert">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-2">
              <Button disabled={isSubmitting} onClick={closeModal} variant="outline">
                Cancel
              </Button>
              <Button isLoading={isSubmitting} loadingLabel="Submitting…" type="submit">
                <Send aria-hidden="true" className="size-4" />
                Submit report
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
