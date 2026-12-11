import ShareModal from "@/components/v3/ShareModal";
import { isDemo } from "@/lib/db";

export default function ShareModalRoute() {
  return <ShareModal demo={isDemo()} />;
}
