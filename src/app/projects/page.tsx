"use client";

import { useEffect } from "react";

// The old /projects route was a template leftover. Everything lives on the
// home page now, so send anyone who lands here to the projects section.
export default function ProjectsRedirectPage() {
  useEffect(() => {
    window.location.replace("/#projects");
  }, []);

  return null;
}
