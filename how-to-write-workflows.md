# Workflows

## What are workflows in DARP?

Workflows in DARP are specialized orchestrator agents which can delegate tasks to skills in order to complete complex tasks or processes.

## What has access to workflows?

The primary orchestrator agent can hand off to any workflow when that workflow matches the users request.

## How to define a workflow?

Workflows are defined as WORKFLOW.md files. It consists of two parts:

### Frontmatter

The front matter is a YAML block that defines the workflow's metadata. The mandatory fields are:

- `workflowId`: This is the name that the workflow will be identified by. It should be a unique name that clearly identifies the workflow and is easy to understand. It should be kebab-case.
- `description`: A short description of the workflow's purpose and when to use it. This will be read by the agent to decide if the workflow is a good fit for the task.

You can also use the following fields to limit the capabilities of a workflow, in general you should give a workflow the minimum capabilities needed to perform the task.

- `mcp`: Boolean value to indicate if the workflow should use the MCP server.
- `tools`: List of tools that the workflow has access to. Tools are maintained by tech, they are not defined in this repo. Contact tech if you think your workflow might require custom tooling outside of the MCP server and default tools.

### Instructions

The instructions are the main body of the workflow.md file. It is a markdown file that contains the instructions for the workflow. The instructions are used to guide the agent on how to perform the task.

In general it is good to include the following sections:

1. Title - The name of the workflow as the primary heading
2. Context - Background on the workflow, it's goals and information about the data it will be working with. This should include any links to supporting files, artifacts or other inputs that the workflow will need to use.
3. Workflow Steps - A description of the steps that the workflow agent should work through in order to complete the task.
4. Communication Guidelines: Guidelines on how the workflow should communicate.
    a. What tone to use.
    b. How verbose to be.
    c. is it talking to the user directly or other agents only?
    d. How should the conversation flow?
5. Response Format: Hard rules on how the model should respond.
    a. Structured Outputs
    b. Any Required Elements
6. Stopping Criteria: Hard rules on when the workflow should stop or hand off back to the primary orchestrator agent.

### How to define workflow steps?

Each step in the workflow should include specific instructions on the skills or tools that should be used to complete the step. If a step hands off to a skill that skill should include instructions on how it should communicate with the user and what tools it should use.

### Dealing with multiple cases within a step

When a step can have multiple sets of instructions based on the input it is best to store the instructions for each case within a file in the /context folder. You should then provide instructions for what file to load based on the input. This will help the model avoid working through steps that are not relevant to the input.

Note: A workflow can load a file from the /context folder using the `read_knowledgebase_artifact` tool.
