fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Unable to load repositories (${response.status})`);
    }
    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    const status = document.querySelector("#status");

    if (!Array.isArray(events)) {
      throw new Error("Repository data has an unexpected format");
    }

    if (
      events.some(
        (event) =>
          !event ||
          typeof event.name !== "string" ||
          typeof event.starred !== "string"
      )
    ) {
      throw new Error("Repository data contains an invalid entry");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    if (events.length === 0) {
      status.textContent = "No starred repositories found.";
      status.setAttribute("role", "status");
    } else {
      status.hidden = true;
    }
  })
  .catch((error) => {
    const status = document.querySelector("#status");
    status.textContent = "Unable to load the starred repositories.";
    status.setAttribute("role", "alert");
    status.setAttribute("aria-live", "assertive");
    console.error(error);
  });
