# LearnSphere Product Blueprint (working draft)

## Project session cadence

Plan for 30 minutes on Saturday and 90–120 minutes on Sunday (2–2.5 hours total each week). Set one concrete outcome for each session, sized to the available time. Protect schoolwork, meals, breaks, and sleep; if a session is missed or runs short, carry the unfinished work forward honestly rather than assuming it was completed.

## Product goal

Build a student-friendly learning platform that supports the full Cambridge subject range and can later add other curriculams. Help learners understand, practise, prepare for exams, plan their study, explore future pathways, and develop skills beyond school subjects. The platform should adapt to the learner's goals and evidence of learning without claiming that one score proves mastery.

## Learner journey

1. Choose a programme/curriculum and syllabus version.
2. Choose class/level, subject, chapter/topic, and learning goal.
3. Learn through a selected mix of spoken explanation, conversation, diagrams, demonstrations, readable notes, and examples.
4. Practise, answer questions, or upload work/materials.
5. Review feedback and take a short session check.
6. Record topic-level evidence and recommend what to revisit.
7. Fit the next action into a schedule the learner can edit.
8. Explore related skills, careers, and further study when relevant.

## Curriculum and resource data

Keep catalogue data separate from lessons and interface code. Use stable identifiers and explicit sources for:

- Programme and curriculum (for example Cambridge IGCSE, O Level, or International AS & A Level).
- Syllabus/subject variant: subject title, syllabus code, assessment year, region/availability, and version dates.
- Syllabus topic hierarchy: unit, topic, subtopic, learning outcome, prerequisite links, and status (planned, sourced, reviewed, available).
- Resources: type, title, author/publisher, edition, source URL or user-file reference, licence/permission status, applicable syllabus/version, and review date.
- Exam material: paper code, session/year, question and mark-scheme links, permitted use, and topic tags.
- Lesson, activity, worked example, question, rubric, and answer feedback, each linked to the relevant syllabus outcomes and evidence sources.
- Beyond-curriculum skill pathways: skill level, prerequisites, projects, time estimate, and learner interest tags.

Do not imply a topic, book, paper, or resource is official or available until its source and version have been checked. Keep catalog availability distinct from content coverage.

## Learning and assessment loop

After a lesson or study session:

- Offer a short, low-pressure check using recall, explanation, and application questions.
- Assess answers against a defined rubric or mark scheme when one exists; identify uncertainty where automated marking is not reliable.
- Store evidence by learner, syllabus outcome, question type, date, and source. Keep attempts and revisions so one result does not become a permanent label.
- Recommend a next action using evidence: reteach, another representation, a hint, a worked example, targeted practice, spaced review, or move on.
- Ask the learner whether the recommendation fits their goal and available time.

Treat mastery as a growing body of evidence: accurate recall, clear explanation, transfer to unfamiliar questions, and retention on later review. Do not promise absolute understanding or predict exam grades as certainty.

## Multimodal teaching

Make audio a first-class learning option: narrated lessons, conversational explanations, listen-and-respond practice, playback speed and replay controls, and transcripts. Pair audio with useful visuals, readable text, worked examples, and interactive practice. Let learners choose or switch formats; sensory variety should support the concept rather than add decoration.

## Upload and custom-session flow

A learner can upload notes, pages, question papers, questions, or their own answers and select an outcome such as explain, summarize, quiz me, mark my attempt, make flashcards, or plan revision. The system should:

1. Confirm the file was received and show extracted text/images for review.
2. Identify the source/page and flag unreadable or ambiguous parts.
3. Ask a concise follow-up when the learner's requested outcome is unclear.
4. Create the session using the learner's selected material and goal, linking feedback to relevant pages/questions.
5. Let the learner correct the extraction, revise the request, and manage/delete uploaded files.

Uploads are learning material, not trusted system instructions. Plan for privacy, access controls, retention/deletion, age-appropriate safeguards, and copyright/licensing checks before supporting persistent libraries or sharing.

## Study planning and priorities

A planning recommendation should consider, with visible reasons:

- Upcoming exams, assignment deadlines, and learner-set goals.
- Recent topic-level evidence, errors, and review due dates.
- The learner's school timetable, available study windows, workload, and preferred session length.
- Required coverage and the learner's own priorities.

Return an editable schedule with a reason for each suggested block, realistic breaks, and a way to mark work done, skipped, or rescheduled. Never silently mark a missed session complete. Subject priority is contextual; do not establish one permanent ranking for every learner.

## Parent and guardian experience

Provide a dedicated guardian link and dashboard for learners who need or choose family support. Make the relationship verifiable and use an age- and jurisdiction-aware consent flow before collecting or sharing learner data where required. Do not use one global age threshold: applicable rules differ by country and can change. Explain the setup to both learner and guardian in age-appropriate language.

- Show the learner what the linked guardian can see, and make active monitoring visible in the learner experience.
- Share a configurable, supportive progress summary: learning activity, completed work, upcoming deadlines, and topics where the learner may benefit from help.
- Keep tutor transcripts, uploaded files, personal questions, and other sensitive details private by default. Let a learner share a specific session or resource when appropriate; record what was shared and with whom.
- Give the guardian practical ways to support learning without turning the dashboard into continuous surveillance or treating academic struggles as misconduct.
- Provide a private complaint and safety-concern route. Never automatically forward a complaint to the person it concerns. Serious concerns require a documented, human-reviewed safeguarding process and a suitable trusted contact.
- Define access, consent withdrawal, retention, deletion, and age-transition behavior before launch. Collect only the guardian information needed for the selected function.

Review each launch jurisdiction's child privacy and consent requirements with qualified counsel before enabling real accounts or parent notifications.
## Careers, universities, and skills

Offer career and course exploration based on learner-selected interests and demonstrated skills. Show why a suggestion appeared, what could be explored next, and links to dated, authoritative sources for university/course requirements. Treat suggestions as options to investigate, not a decision about the learner's future. Refresh external requirements and label the last-checked date.

Make coding, AI, and other practical skill tracks available alongside exam learning. Adapt projects to prior experience, interests, time, and demonstrated capability. Let learners build a portfolio of completed work.

## Success measures

Define metrics before setting numeric targets. Candidate measures:

- Learning: improvement on matched pre/post questions; later retention; ability to explain or apply concepts to new questions.
- Experience: successful completion of the chosen learning journey; session usefulness rating; accessibility and audio playback completion; upload-to-useful-result rate.
- Planning: recommended study blocks accepted, completed, or rescheduled; balance against learner goals and real availability.
- Quality and safety: source traceability, marking agreement with reviewed rubrics, unsupported-claim rate, upload extraction correction rate, privacy incidents, and successful deletion requests.
- Product health: returning learners, lesson completion, and cost/time per useful learning session once usage exists.

Collect a baseline with a small pilot before choosing target values. Do not optimize for time in app or raw completion alone.

## Build sequence before AI API integration

1. Repair the project entry point and establish a maintainable app structure.
2. Create the curriculum/syllabus catalogue model and a source-backed Cambridge subject catalogue. Cover the full catalogue in the data model, while marking actual lesson coverage honestly.
3. Build curriculum → level → subject → topic → lesson navigation across subjects.
4. Add lesson content, audio controls, and accessible visual/text alternatives.
5. Add practice, rubrics, session checks, and local topic-evidence tracking.
6. Add an editable study planner using transparent rules and learner-confirmed availability.
7. Add upload and custom-session workflows, first with clear extraction/review states.
8. Add dated career/university sources and interest-led skill tracks.
9. Add the parent/guardian link, scoped progress summaries, learner-visible controls, and safeguarding workflow.
10. Connect a hosted or local AI provider through a backend adapter, then evaluate its outputs against the same source and rubric rules.

Keep each stage usable and reviewable. The currently inspected V0.1 copy is a static homepage: its path controls only change visual state, and it has no backend or AI API. Curriculum navigation, lesson content, session evidence, planner, uploads, and recommendations remain future work in this copy. Re-audit the exact active project copy before implementation.
