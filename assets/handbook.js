(() => {
  const STORAGE_KEY = "asdale-welcome-handbook-v1";
  const fields = Array.from(document.querySelectorAll("[data-field]"));
  const status = document.getElementById("save-status");
  const printButton = document.getElementById("print-button");
  const resetButton = document.getElementById("reset-button");
  const sampleContent = new Map(
    fields.map((field) => [field.dataset.field, field.innerHTML]),
  );
  let saveTimer = null;

  const announce = (message) => {
    if (status) {
      status.textContent = message;
    }
  };

  const collect = () => {
    const data = {};
    for (const field of fields) {
      data[field.dataset.field] = field.innerText.replace(/\u00a0/g, " ");
    }
    return data;
  };

  const save = () => {
    window.clearTimeout(saveTimer);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(collect()));
      announce("Saved on this device.");
    } catch (error) {
      announce("Could not save in this browser. Print a copy before closing.");
    }
  };

  const queueSave = () => {
    window.clearTimeout(saveTimer);
    announce("Saving...");
    saveTimer = window.setTimeout(save, 450);
  };

  const readSaved = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
      return null;
    }
  };

  const loadSaved = () => {
    const saved = readSaved();
    if (!saved) {
      announce("Sample handbook ready.");
      return;
    }

    let restored = 0;
    for (const field of fields) {
      const value = saved[field.dataset.field];
      if (typeof value === "string") {
        field.textContent = value;
        restored += 1;
      }
    }

    announce(
      restored > 0
        ? "Loaded your saved handbook from this device."
        : "Sample handbook ready.",
    );
  };

  const insertPlainText = (text) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      return;
    }

    selection.deleteFromDocument();
    const range = selection.getRangeAt(0);
    const node = document.createTextNode(text);
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  for (const field of fields) {
    field.addEventListener("input", queueSave);
    field.addEventListener("blur", save);
    field.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        field.blur();
      }
    });
    field.addEventListener("paste", (event) => {
      if (!event.clipboardData) {
        return;
      }
      const text = event.clipboardData.getData("text/plain");
      event.preventDefault();
      insertPlainText(text);
      queueSave();
    });
  }

  if (printButton) {
    printButton.addEventListener("click", () => {
      save();
      window.print();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      const shouldReset = window.confirm(
        "Replace this handbook with the sample content? Your saved edits on this device will be removed.",
      );
      if (!shouldReset) {
        return;
      }

      for (const field of fields) {
        field.innerHTML = sampleContent.get(field.dataset.field) ?? "";
      }

      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        announce("Sample restored, but this browser blocked clearing the saved copy.");
        return;
      }

      announce("Sample content restored.");
    });
  }

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      save();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      save();
    }
  });

  loadSaved();
})();
