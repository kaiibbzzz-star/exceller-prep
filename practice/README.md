# Five Exceller practice tests

From the folder containing the Markdown guide, run one command.

```sh
npm --prefix exceller-prep start
```

Inside `exceller-prep`, use `npm start`. Open [the dashboard](http://127.0.0.1:4177/) in Chrome on this Mac, then choose **Mock tests**. Stop a foreground server with Control-C. Use one tab and the same browser profile and address for saved progress.

The new runner uses Node 22 or newer and the macOS Command Line Tools installation at `/Library/Developer/CommandLineTools`. It has no npm runtime dependencies. The server listens on 127.0.0.1 only. The original React workspaces have their own setup.

## Standalone English communication

Open [English](http://127.0.0.1:4177/#english) for five independent 30-minute tests. Each has its own reading passages, listening announcement and repeat sentence, grammar and vocabulary items, two picture comparisons, speaking prompts, email and project update. Use the panel on the right or below the questions to jump between parts.

The English score is out of 25, based on two conclusions, ten reading questions, three listening questions and ten language questions. Speaking and writing have a separate feedback report. The English page keeps its own history and weak topics. These attempts never change the stages 2–5 reports or progress. Only one timed section can be active at a time.

### Speaking and writing feedback

- Choose **Record & time** and grant the browser microphone access. Select **Finish speaking**, wait for **Your transcript** and correct recognition errors. You can also use **Start timer** and type what you said. Timing alone gives no language feedback.
- The browser sends audio to the local server on this Mac. [Apple Speech](https://developer.apple.com/documentation/speech/speechanalyzer) uses installed English speech recognition, preferring Indian English. The app keeps audio in memory for playback until submission or reload. Wait for transcription to finish before refreshing. Transcripts, written responses and feedback persist in this browser’s site data.
- **Submit English** saves the attempt. The review fills in automatically. Reopen an attempt from **English history** to continue any unfinished feedback. If an evaluation failed, choose **Retry unfinished feedback**.
- Read-aloud and sentence repetition use the word edits required to match the target, ignoring case and punctuation. The result is 100 times one minus edits divided by target length, rounded and floored at zero. The first eight differences are shown. A word match measures transcription agreement only.
- [Apple Intelligence](https://developer.apple.com/documentation/foundationmodels/systemlanguagemodel) reviews the topic response, both picture comparisons, email and project update locally. Each gets 0–3 practice ratings for task coverage, organisation and language, plus an observation and a next step. The model receives the task and text, plus short descriptions of the pictures when relevant. It can make mistakes. It does not assess pronunciation, accent or voice quality. The optional words-per-minute estimate uses the unedited transcript and elapsed recording time, including pauses.
- English feedback never calls an external AI provider. The 25 MCQs and main mock scores are independent of these estimates. If speech recognition fails, type a transcript. If Apple Intelligence is unavailable, the original practice guidance remains.

## Main mocks for stages 2–5

| Section | Time | Practice format |
|---|---:|---|
| Technical | 45 min | 20 AI literacy and 20 technical questions |
| Motion | 6 min | Slide blocks by one cell to free the exit on the right |
| Grid | 6 min | Memorise dots, check vertical symmetry and recall in order |
| Logical reasoning | 25 min | 10 single-answer questions |
| Behaviour | 5 min | Five unscored reflections |
| Debugging | 20 min | Fix one C++17 program and run sample and hidden tests |
| AI-assisted coding | 45 min | Solve one C++17 task, test it and review four prompt ratings |

Each main mock allows 152 minutes of active work. The short behavioural exercise and the reasoning count are practice choices. The five sets have disjoint technical and reasoning questions. Some use the same problem-solving pattern with different inputs. Each mock uses its own debugging and coding task. The dashboard also offers independent practice, including a fresh random 20 + 20 technical draw.

The timer keeps running through reloads. A closed page finishes an expired session when reopened. **Submit** ends a section immediately. Review the feedback, then move to the next section or return via **Mock tests** later. Retakes keep earlier results in **History**. Clearing site data removes saved attempts, code and conversations.

## Feedback

- Unanswered MCQs count as missed. Motion compares optimal and actual move counts. Undo and reset let you revise your path. Grid gives one point per symmetry decision and one per correctly placed dot.
- Code scores count passed cases. **Run code** shows two samples and the hidden pass count. **Submit** runs the latest code again and reveals a reference solution. Case data stays on disk outside the public directory.
- Mock percentages average the six scored section percentages equally. Behaviour is unscored. Prompt feedback is a separate keyword-based practice rubric. Each of four areas receives 0–3 based on the saved user prompts. The weak list flags topics below 80% and counts a complete prompt category as a hit. These are local practice rules.
- [AI-assisted coding](http://127.0.0.1:4177/index.html#ai) uses [Apple Intelligence on this Mac](https://developer.apple.com/documentation/foundationmodels/systemlanguagemodel) by default when available. No API key is needed. The server compiles a small Swift helper with the installed Command Line Tools on first use. The first check may take a moment.
- Select a task and type a question in **AI assistant**. **Send** provides the task, examples, a short tutor hint, your code and recent messages to the on-device model. Long code and histories may be shortened. Only the local judge runs tests. Review suggestions and use **Run code** to verify them. Prompt feedback remains a local keyword rubric.
- If the Mac model is unavailable, use **Check again** in the assistant after it becomes ready. For manual help, choose **Use copy-paste** or use the automatic copy-paste mode when the model is unavailable. Type a prompt and select **Save & copy prompt**. Paste into an assistant you choose and bring its response back through **Add reply**. Copy reviewed code into the editor yourself. Only saved prompts count.
- If `OPENAI_API_KEY` is set in the server environment at startup, explicitly choose **Use OpenAI** to enable cloud chat. Apple errors never forward requests to OpenAI. In OpenAI mode, **Send** uses the [OpenAI chat endpoint](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create). The optional `OPENAI_MODEL` overrides the default model. Sending includes the task, examples, conversation and current editor text. API charges may apply. Keep credentials out of source files, prompts and the editor.
- Run only trusted code. The app compiles locally in temporary directories using macOS sandbox profiles, runtime deadlines and output limits. This is a personal practice runner. It has no dedicated VM or hard memory quota. Keep it on loopback.

## Checks

From `exceller-prep/practice`, run `node tests/banks.mjs`, `node tests/chat.mjs` and `node tests/judge.mjs debug ai`. The judge suite compiles each starter and reference solution. The chat test uses a local stub. With the server running and Playwright and Chrome available, `node tests/browser.cjs` exercises all five mocks in a disposable profile, accelerating time for the first mock. Playwright is a test tool only.

See [the audit and source log](AUDIT.md) for coverage, alternate formats and source limitations.

Run `node tests/english.cjs` with the same browser setup to verify all five English sets, saved drafts, separate histories, local clip playback and recording with a simulated microphone stream.

On a supported Mac, run `node tests/apple.cjs` with Chrome, Playwright and the server running to check the live on-device tutor. This uses a temporary browser profile.

With the server running, `node tests/english-model.mjs` exercises Apple Speech and Apple Intelligence with practice audio and sample answers. `node tests/english-feedback.cjs` checks the browser recording path, scoring and history in Chrome using an existing practice audio clip as simulated input.
