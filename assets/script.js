document.getElementById("year").textContent = new Date().getFullYear();

const STATUS_LABELS = {
  live: "Live",
  "in-progress": "In Progress",
  archived: "Archived"
};

function renderProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const statusBadge = project.status
    ? `<span class="badge badge-${project.status}">${STATUS_LABELS[project.status] ?? project.status}</span>`
    : "";

  const tags = (project.tags ?? [])
    .map(tag => `<span class="tag">${tag}</span>`)
    .join("");

  const links = [];
  if (project.repoUrl) {
    links.push(`<a class="btn btn-secondary btn-small" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Source</a>`);
  }
  if (project.liveUrl) {
    links.push(`<a class="btn btn-primary btn-small" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo</a>`);
  }

  card.innerHTML = `
    <div class="project-card-header">
      <h3>${project.name}</h3>
      ${statusBadge}
    </div>
    <p class="project-description">${project.description}</p>
    <div class="tag-row">${tags}</div>
    <div class="project-links">${links.join("")}</div>
  `;

  return card;
}

const grid = document.getElementById("project-grid");
PROJECTS.forEach(project => grid.appendChild(renderProjectCard(project)));
