import { redirect } from "next/navigation";

// The welcome now opens as a card over the feed (Figma 169:2520).
export default function Welcome() {
  redirect("/stories?welcome=1");
}
