import type { Metadata } from "next";
import { SubmitFormClient } from "./SubmitFormClient";

export const metadata: Metadata = {
  title: "Submit a Report",
  description: "Submit a healthcare grievance, incident, or complaint",
};

export default function SubmitPage() {
  return <SubmitFormClient />;
}
