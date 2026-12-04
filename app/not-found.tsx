import EndCard from "@/components/v3/EndCard";

export default function NotFound() {
  return (
    <div className="v3">
      <div className="page-in narrow">
        <EndCard
          as="h1"
          title="This page isn’t here"
          text="The testimony may have been taken down by its teller, or the link may be wrong."
          primary={{ href: "/", label: "Go to the feed" }}
          secondary={{ href: "/prayer-wall", label: "Open the prayer wall" }}
        />
      </div>
    </div>
  );
}
