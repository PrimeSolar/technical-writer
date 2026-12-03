/**
 * The Dynamically Created Project Tooltips the Personal Website
 *
 * The script allows to:
 * ✓ Create tooltips with project descriptions for the personal website.
 * ✓ Apply a logic for opening and closing a tooltip with a description for each project on the personal website.
 * This enables dynamic project tooltip rendering without duplicating HTML,
 * implementing reusability, ensuring single-source-of-truth, and improving maintainability.
 *
 * Copyright © Vladislav Kazantsev
 * All rights reserved.
 * This code is the intellectual property of Vladislav Kazantsev.
 * You are welcome to clone the related repository and use the code for exploratory purposes.
 * However, unauthorized reproduction, modification, or redistribution of this code (including cloning of related repository or altering it for activities beyond exploratory use) is strictly prohibited.
 * Code snippets may be shared only when the original author is explicitly credited and a direct link to the original source of the code is provided alongside the code snippet.
 * Sharing the link to the file is permitted, except when directed toward retrieval purposes.
 * Any form of interaction with this file is strictly prohibited when facilitated by the code, except when such interaction is for discussion or exchange purposes with others.
 * This copyright notice applies globally.
 * For inquiries about collaboration, usage outside exploratory purposes, or permissions, please contact: hypervisor7@pm.me
 */

/** The dynamically created tooltips with project descriptions for the personal website. */

const projectImages = document.querySelectorAll(".project-image");
for (const projectImage of projectImages) {
  const projectCard = projectImage.closest(".project-card");
  projectCard.setAttribute("data-tooltip", projectImage.alt);
  const description = document.createElement("div");
  description.classList.add("project-description");
  const p = document.createElement("p");
  p.textContent = "> Open Description";
  description?.appendChild(p);
  projectCard?.appendChild(description);
  /** The logic for opening and closing a tooltip with a description for each project. */
  description.addEventListener("click", function () {
    if (!projectCard.classList.contains("project-description-enabled")) {
      for (let x of document.querySelectorAll(".project-card")) {
        if (x.classList.contains("project-description-enabled")) {
          x.classList.toggle("project-description-enabled");
          x.querySelector(".project-description p").textContent =
            "> Open Description";
        }
      }
      projectCard.classList.toggle("project-description-enabled");
      p.textContent = "> Close Description";
    } else {
      projectCard.classList.toggle("project-description-enabled");
      p.textContent = "> Open Description";
    }
  });
}
