import Container from "@/components/ui/Container";
import FeedbackReportButton from "@/components/common/FeedbackReportButton";

export default function DashboardLayout({ children }) {
  return (
    <>
      <Container className="py-[var(--ws-spacing-48)]">{children}</Container>
      <FeedbackReportButton />
    </>
  );
}
