import Link from "next/link";
import PluginVideo from "./plugin-video";
import { Button } from "@/components/ui/button";

export default function CodexMcp() {
  return (
    <section
      id="codex"
      aria-labelledby="agents-title"
      className="agent-section"
    >
      <div className="page-width chapter-heading">
        <div>
          <p className="section-label">Burette for agents</p>
          <h2 id="agents-title">
            Your agent can
            <br />
            work here too.
          </h2>
        </div>
        <div>
          <p>
            Ask Burette Cloud to open a public PDB entry or compare docking
            poses in Codex. With the desktop plugin, open a local Story and
            play a trajectory one frame at a time.
          </p>
          <Button asChild variant="outline" className="pill-button">
            <Link
              href="/docs/plugin"
              data-analytics-event="Docs Link"
              data-analytics-location="codex"
              data-analytics-target="plugin-guide"
            >
              Set up the plugin <span aria-hidden="true">↗</span>
            </Link>
          </Button>
        </div>
      </div>
      <PluginVideo
        light="/assets/burette-plugins-demo-light.mp4"
        dark="/assets/burette-plugins-demo.mp4"
        lightPoster="/assets/burette-plugins-demo-light-poster.jpg"
        darkPoster="/assets/burette-plugins-demo-poster.jpg"
        caption="Inline 2D/3D molecular editor and PDB 1HTB preview in Burette Cloud, followed by the local Burette Codex workspace opening 1STP.pdb with Scene Tree, Info, and PDB source."
      />
    </section>
  );
}
