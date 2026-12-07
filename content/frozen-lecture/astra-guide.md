# Reproduce the Astra skill-edit experiment

The recorded experiment used GPT-6.2 Astra in Codex. One editor received the failed development trace, the original instruction and a request for one replacement. Two new solver sessions received the same three cases and only their assigned skill. The editor and solvers were instructed to use no tools. The independent Python calculation scored their returned numbers. This is one matched replay with explicit instructions to follow each supplied skill.

## Score the recorded responses offline

Extract this kit and run `python astra_replay.py score`. The expected accelerations, in m/s² downhill, are 0.000, 5.267 and 0.000. The parent passed the sliding control. The candidate also passed the two static cases, including the exact equality boundary. These public teaching cases are available for reproduction. Use new private cases for subsequent evaluation.

## Make a new proposal in Codex

1. Run `python astra_replay.py prepare`. This writes only the development prompt to `trial/editor/prompt.txt`.
2. Open a fresh Codex session in an isolated directory containing just that prompt. Select GPT-6.2 Astra, use read-only mode, provide the prompt, and save the returned JSON as `proposal.json`. Keep the test cases and referee in the instructor workspace. The online step requires access to the model.
3. From the kit directory, run `python astra_replay.py pair --proposal proposal.json`. The parent and candidate directories now contain separate solver prompts and their corresponding skill files. Omitting the proposal argument uses the recorded edit.
4. Open each arm in a separate fresh session under identical model settings. Give each session only its own prompt and skill. Save the two JSON replies as `parent.json` and `candidate.json`.
5. In the evaluator workspace, run `python astra_replay.py score --parent parent.json --candidate candidate.json`. Record the model identifier, attempts, calls, latency and failures. Keep a successful candidate for larger blind trials.

In the CLI you can run the following PowerShell command from each isolated prompt directory. The model's JSON answer goes to `reply.json`.

```powershell
Get-Content -Raw prompt.txt | codex exec --skip-git-repo-check --sandbox read-only --model gpt-6.2-astra --output-last-message reply.json -
```

[Official Codex CLI reference](https://developers.openai.com/codex/cli/reference)

