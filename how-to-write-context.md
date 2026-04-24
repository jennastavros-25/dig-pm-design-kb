# Context

## What is context in DARP?

Context in DARP is a collection of files that any agent can load or search through in order to perform a task.

## How is context accessed?

Context can be accessed by any agent using any on of the following tools:

- `concept_search`: Find relevant knowledge about X.
- `list_knowledgebase_paths`: To show files that exist under a KB path
- `read_knowledgebase_artifact`: To read an exact KB file

## How to write context?

Context should usually be written with a specific workflow or skill in mind. The skill should include instructions on what context files are important and when it should load that context. The context can then be used to provide additional information to the skill or workflow.

Context can also be used to reuse specific pieces of information across multiple skills or workflows. For example the definition of an Idea Screen and it's reporting metrics will be important for any skill or workflow that needs to work with Idea Screens. It's better to store this in one place so it can be reused by multiple skills or workflows.

## When should something be context vs a skill or workflow?

The skill / workflow should contain the information that is always required for a task. The context should be used to add instruction or guidance for cases that can potentially but not always arise when the skill / workflow is used.

For example the create-pptx.md skill will always require general information about how to create PowerPoint presentations using the tools available to it. However it won't always need to know about all the different types of reports it could make. Passing every possible type of PowerPoint presentation would overwhelm the skill so it's better to keep this information available in /context so it can be loaded only when it suits the use case.
