# Security policy

## Reporting a vulnerability

Please report privately. Open the repository's **Security** tab and choose **Report a
vulnerability**. If that button is not shown, open an issue that asks for a private contact and
leave the details out of it.

Include what you did, what happened, and the commit you tested.

## Scope

In scope: the code in this repository, including the CLI, the GitHub Action, the MCP server, the
API, the workers and the web app. A crafted tool definition that gets a poisoned tool dismissed,
leaks a secret, or makes Sieve execute or fetch something it should not is in scope.

Out of scope: vulnerabilities in third-party scanners or in MCP servers that Sieve reads about.
Known and accepted risks are listed in [THREAT_MODEL.md](THREAT_MODEL.md).

## What to expect

This is a personal project. There is no response-time or fix-time guarantee and no bounty.
