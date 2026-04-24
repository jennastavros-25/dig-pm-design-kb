---
type: context
id: clickup-document-creation-preferences
name: "ClickUp Document Creation Preferences"
version: "1.0"
description: "How documents should be created in ClickUp: location, formatting, naming. Load before generating any new ClickUp doc."
---

# Document creation preferences — ClickUp

How I want documentation created when I ask for a new document (launch doc, PRD summary, status report, meeting notes, etc.).

## Where documents live

- **Do not save created documents under `context/`** (including `context/product-manager/`). Documents I ask to have "created" should live in **ClickUp**, not in the repo context.

## Target location in ClickUp

- **Space:** Product (Product Space section)
- **Folder:** Use the relevant folder under Product (e.g. under **Being Built** for in-progress products). If no folder exists for the topic (e.g. "Trends Dashboard"), tell me to create a new folder/list under **Being Built** and add the doc there.

## How to deliver when there’s no ClickUp MCP

You can’t create folders or docs in ClickUp from here. Instead:

1. Output the full document content in your response (markdown).
2. Give clear instructions, e.g.:  
   *"Add this to ClickUp: Product Space → [Being Built or other folder] → [folder name if needed, e.g. Trends Dashboard] → create new Doc and paste the content."*

## Exception

If I **explicitly ask to save a file locally** (e.g. "save this in the repo" or "write to `docs/`"), then save to the path I asked for. The above applies when I say "create a document" and mean for it to live in ClickUp.

---

*This file is the canonical preferences for how you write me documentation. The same behavior is enforced in Cursor via `.cursor/rules/document-creation-clickup.mdc`.*
