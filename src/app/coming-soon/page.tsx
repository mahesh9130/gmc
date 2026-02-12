import type { Metadata } from "next";
import ComingSoon from "../components/coming-soon";

export const metadata: Metadata = {
  title: "Coming Soon | Gut Mind Connect",
  description: "Stay tuned for the launch of Gut Mind Connect!",
};

export default function ComingSoonPage() {
  return (
    <>
      <ComingSoon />
    </>
  );
}
