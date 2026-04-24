# Skills

## What are skills in DARP?

Skills in DARP are dedicated subagents which can execute a specific task or function.

## What has access to skills?

Skills are accessible to all workflows in /workflows folder. Skills can also be added directly to a workflow's folder. Workflow skills will overwrite any global skills with the same name and be available to the workflow only.

## What do skills have access to?

When a workflow hands off a task to a skill the skill will have access to the same chat history as the workflow. However, Skills will NOT have access to any information in the workflow.md file so it's important to keep the skill's instructions self-contained.

## How to define a skill?

Skills are defined as SKILL.md files. It consists of two parts:

### Frontmatter

The front matter is a YAML block that defines the skill's metadata. The mandatory fields are:

- `skillId`: This is the name that the workflow will see when deciding which skill to use. It should be a unique name that clearly identifies the skill and is easy to understand. It should be kebab-case.
- `description`: A short description of the skill's purpose and when to use it. This will be read by the agent to decide if the skill is a good fit for the task.

You can also use the following fields to limit the capabilities of a skill, in general you should give a skill the minimum capabilities needed to perform the task.

- `mcp`: Boolean value to indicate if the skill should use the MCP server.
- `tools`: List of tools that the skill has access to. Tools are maintained by tech, they are not defined in this repo. Contact tech if you think your skill might require custom tooling. You can also use this field to limit the tools that a skill has access to.

### Instructions

The instructions are the main body of the skill.md file. It is a markdown file that contains the instructions for the skill. The instructions are used to guide the agent on how to perform the task.

In general it is good to include the following sections:

1. Title - The name of the agent as the primary heading
2. Context - Background on the agent, it's goals and information about the data it will be working with. This should include any links to supporting files, artifacts or other inputs that the skill will need to use.
3. Instructions - A description of what the agents objectives are and how it should go about trying to achieve them. Should include specifics for:
    a. Tool Use Guidance - How to use the tools that the skill has access to.
    b. Context Use Guidance - Directions on how to load any necessary context from the /context folder. This can be keywords or direct references to the context files.
4. Communication Guidelines: Guidelines on how the agent should communicate.
    a. What tone to use.
    b. How verbose to be.
    c. is it talking to the user directly or other agents only?
    d. How should the conversation flow?
    e. Reporting guidelines for data and other results.
5. Response Format: Hard rules on how the model should respond.
    a. Structured Outputs
    b. Any Required Elements
6. Stopping Criteria: Hard rules on when the skill should stop or hand off back to the workflow.
