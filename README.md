# GumDrop

An interactive AI-powered creation experience from the Accenture 1MW Maker's Lab. Visitors choose a digital project, answer a few questions from Claude, and watch their creation come together on screen. After previewing the finished project, they receive an NFC tag programmed inside the dispenser with a link to their creation. Tapping the tag on a compatible phone opens the published project.

| Component | Purpose |
| --- | --- |
| Visitor interface | Category selection, AI questions, build progress, timer, and preview |
| Backend | Claude on AWS Bedrock, project generation, validation, and publishing |
| Project hosting | Unique public web links for completed projects |
| NFC dispenser | Internal NFC writer and mechanism to program and release tags |

> **Project structure:** Folder paths and repository layout are TBD until implementation is finalized.

## GumDrop app

The visitor-facing app runs on a monitor and guides visitors through a timed build. Supported single-page projects include websites, games, apps, digital cards or invitations, interactive stories, art or animations, and scripted chatbot characters.

### Run it

**TBD:** Add the actual repository path, install command, start command, and local URL once the application is set up.

### Environment

GumDrop uses **Claude through AWS Bedrock**, following the AI service approach described in the project brief. A separate Claude API key is not needed. The backend will securely handle AWS access and AI requests.

**TBD:** Document the confirmed environment variable names, required services, and configuration steps. Do not commit credentials or expose them in browser code or published projects.

### Visitor flow

1. **Pick a project:** Select a category; the build timer starts.
2. **Answer questions:** Claude asks three or four short questions about the project's subject, audience, style, and optional feature.
3. **Watch it build:** Progress messages reflect the visitor's choices as the project is generated.
4. **See the finish time:** The timer stops when the build is complete.
5. **Preview:** Interact with the creation on the monitor.
6. **Get the tag:** GumDrop publishes the project, writes its URL to an NFC tag inside the dispenser, verifies the write, and releases the tag.
7. **Tap to open:** The visitor taps the tag with a compatible phone to open the project.

### AI and project publishing

Claude uses the visitor's answers to generate a functional, personalized single-page experience. Each completed project is published to a unique URL so it can be accessed outside the demo. The hosting, storage, and publishing implementation are **TBD**.

For **chatbot characters**, Claude generates a personality, likely questions and answers, and fallback lines during the build. These are embedded in the published page; the initial version does not call Claude from a visitor's phone. A live backend-powered chatbot is a possible later enhancement.

### NFC dispenser

The **NFC writer is inside the dispenser**. The project itself does not live on the tag; the tag stores the published project's URL.

1. Publish the finished project and obtain its unique URL.
2. Send the URL to the dispenser controller.
3. Write the URL onto the tag using the internal NFC writer.
4. Verify the written URL before release.
5. Dispense the programmed tag for the visitor to tap.

**Hardware TBD:** Confirm the NFC writer module (such as PN532), compatible tags, controller interface, and dispenser mechanism. Failed writes must not be presented as successfully programmed tags.

### Display

A touch-friendly browser interface on the demo monitor. Visitors select a category, answer questions, follow build progress, view their finish time, and preview the project before receiving the tag.

## Pre-demo checklist

1. **Verify the interface:** The welcome screen, project categories, and question flow work on the monitor.
2. **Verify AI generation:** Claude on AWS Bedrock produces projects that reflect visitor answers.
3. **Verify the timer and preview:** Completion time displays and the generated project is interactive.
4. **Verify publishing:** Each completed project has a working, unique URL accessible on a phone.
5. **Verify NFC programming:** The internal writer writes and verifies the correct URL before dispensing.
6. **Verify dispensing and tapping:** The dispenser releases one programmed tag and a compatible phone opens the correct project.

## Known risks / gotchas

- **Generation time and reliability:** AI builds may take longer than expected or fail; show clear progress and recovery messages.
- **Generated content safety:** Validate and isolate generated pages before previewing or publishing them.
- **Hosting availability:** NFC tags store URLs, not projects; published pages must remain accessible.
- **NFC hardware:** Writing, verification, and dispensing must be coordinated so visitors do not receive incorrectly programmed tags.
- **Mobile compatibility:** Test published projects and NFC links on compatible phones.
- **Credential exposure:** Keep AWS access server-side; never embed secrets in public project code.

## Future enhancements

- **Fastest Builder Today:** A leaderboard for the quickest completed builds.
- **Live chatbot mode:** A secure backend that calls Claude for ongoing conversations.

---

*Confidential — Internal Use Only — Accenture Maker's Lab, 1MW*
