import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "accessdesk",
    name: "AccessDesk",
    oneLine:
      "Access governance for a company that has to prove who approved what: request, two-stage approval, expiry, and a hash-chained audit log.",
    repo: "https://github.com/AlyEl-Halawany/AccessDesk",
    stack: [
      "C# on .NET 10",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "SQL Server 2022",
      "Redis 7",
      "React, Vite, TypeScript",
      "nginx",
      "Docker Compose",
      "GitHub Actions",
    ],
    status: "written",
    what: [
      "An employee asks for access to an application at a specific level for a specific number of days. Their manager approves, then the application's owner approves. If either refuses, or nobody answers, the request dies. If both approve, the grant exists with an expiry date attached, and it stops working on that date without anyone having to remember it.",
      "That workflow is the visible half. The half that matters more is the record: every decision lands in an append-only audit log where each row carries a SHA-256 hash of the row before it, so a verification endpoint can report the first place the chain breaks. The product is a governance record with a workflow attached, not a workflow with a log attached, and that ordering explains most of the design.",
      "Around the core there are four more pieces: a second factor and a session list you can kill from either side, separation-of-duties rules that refuse or flag a request when one person would hold two entitlements that must stay apart, access review campaigns where a reviewer confirms or revokes each grant they are responsible for, and a background worker that pushes the resulting changes into downstream systems over SCIM.",
    ],
    how: [
      {
        label: "Four projects, one direction of dependency",
        text: "Domain holds the workflow entities, the transition rules and the repository contracts. Application holds the use cases, validators and outbox contracts. Infrastructure implements persistence, Identity, token services, email, shared state and background work. The API is the composition root and owns HTTP, authentication, authorization, middleware and endpoints. Dependencies point inward, so the workflow rules can be tested without a database.",
      },
      {
        label: "The request lifecycle is enforced in the domain",
        text: "A request is submitted with an application, a level, a number of days and a justification. Manager approval moves it to owner approval, and only then to approved. The transition methods on the entity reject any decision that arrives out of order, so a controller cannot accidentally approve something that was never submitted. Separation-of-duties rules run at submission: a blocking rule refuses the request before a row exists, an advisory rule saves it as flagged for a security administrator.",
      },
      {
        label: "Concurrency is handled by the database, not by locks",
        text: "The request row carries a SQL Server rowversion. Two approvers acting at the same moment produce one commit and one HTTP 409 with no partial state, because the second write fails the version check rather than silently overwriting the first.",
      },
      {
        label: "Every side effect goes through the outbox",
        text: "When a state change raises domain events, those events are written to an outbox table in the same transaction as the state change itself. A background processor claims rows with a lease, delivers them with retries and backoff, dead-letters after five attempts, and records a receipt. Nothing is dispatched from memory after a commit, so a notification cannot be lost between the commit and the delivery.",
      },
      {
        label: "The audit chain is sealed under a lease held to commit",
        text: "Each audit row is chained to the previous one by a SHA-256 hash and appended inside the same transaction as the governance change. To keep the chain linear when two API instances write at once, the writer takes a lease on shared state in Redis and holds it until the transaction commits. A read-only endpoint walks the chain and reports the first broken link.",
      },
      {
        label: "Sessions and revocation are read on every request",
        text: "The API issues short-lived JWT access tokens and rotates hashed refresh tokens. Every authenticated request reads the user's minimum valid token version and the session's verdict from Redis in one round trip, falling back to SQL Server on a miss, and refuses the token if the state cannot be checked at all.",
      },
      {
        label: "Provisioning reads back every write",
        text: "A provisioning target binds one application to one SCIM 2.0 endpoint and access group. Lifecycle changes become plans that travel over the same outbox: create the user, deactivate, add or remove group membership. After each call the worker reads back what the target now holds and links the identity. A reconciler compares intended state against actual state and reports drift, and it never writes, because silently correcting would destroy the evidence of how the two systems disagree.",
      },
      {
        label: "Risk scoring is reproducible from recorded inputs",
        text: "Five weighted inputs produce a score out of 100 and a band, and the scorer returns every factor with the value it read and the points it contributed. The controller reads the candidates, the held grants, the rules and the session dates, then scores in memory, so the same inputs always produce the same number.",
      },
      {
        label: "Reviews treat silence as a decision",
        text: "An access review campaign carries its scope and its closure reason. It can be closed with items outstanding, where the non-response policy turns silence into a revocation of the underlying grant, and reopened without losing a decision that was already made. Bulk decisions authorize every item before writing any of them.",
      },
    ],
    choices: [
      {
        choice: "One linear audit chain, serialized by a lease, sealed inside the transaction",
        why: "A governance change and its audit row commit together or not at all, so there is no state that exists without its record. That is the whole point of the product.",
        cost: "Governance writes are serialized across the deployment for the length of a transaction, and a process that is alive but stuck blocks every other writer until it is killed. There is no fencing token, so nothing breaks that deadlock automatically.",
      },
      {
        choice: "Redis for the state that has to agree across instances, with SQL as the backstop",
        why: "Revocation, single-session sign-out and replay containment take effect on the next request on every instance, instead of whenever a cache happens to expire.",
        cost: "Sign-in now depends on Redis: the login and refresh rate limits fail closed, so a store outage is a sign-in outage even though the passwords and the database are fine.",
      },
      {
        choice: "A replayed refresh token revokes the account, not just the token family",
        why: "Revoking only the family leaves the attacker's other sessions alive, which is exactly the case the detection exists for.",
        cost: "A client with a clock skew or a double submit can sign a user out of everything. The mitigation is a grace window that defaults to zero.",
      },
      {
        choice: "Optimistic concurrency on the request row instead of locks",
        why: "Two approvers acting at once produce one commit and one 409 with no partial state, and no lock is held while a person thinks.",
        cost: "The guarantee depends on the database provider honoring the row version, so it is proven against SQL Server and silently not proven by a test run without one.",
      },
      {
        choice: "The outbox is the only path to a side effect",
        why: "A notification or a provisioning call cannot be lost between commit and delivery, and a failing target delays the work instead of dropping it.",
        cost: "Delivery capacity is the web tier's spare time: 20 messages per 5 second poll per instance, about 345,600 a day, shared with request handling.",
      },
      {
        choice: "Authorization is resource-aware and lives in one catalog",
        why: "The real question is whether this principal may do this to this row, not whether the role matches. A role check cannot answer that.",
        cost: "A new route without a catalog entry fails closed, which is the correct failure and an annoying one for whoever added the route.",
      },
      {
        choice: "The reconciler reports drift and never writes",
        why: "A target that answers 200 and applies nothing is recorded as it reported and shows up as drift. Auto-correcting would erase the evidence.",
        cost: "An extra round trip per write, and a divergence that needs a person to resolve it.",
      },
    ],
    numbers: [
      {
        label: "Architecture decision records",
        value: "16",
        note: "Each one records a decision, the alternatives and what it costs.",
      },
      {
        label: "Outbox delivery ceiling",
        value: "345,600 a day",
        note: "20 messages per 5 second poll per instance, shared with request handling.",
      },
      {
        label: "Audit chain lease timeout",
        value: "10 seconds, then 503",
        note: "The first thing that breaks under 10x write load.",
      },
      {
        label: "Risk score",
        value: "5 weighted inputs, out of 100",
        note: "Every factor returned with the input it read and the points it added.",
      },
      {
        label: "Stack versions",
        value: ".NET 10, SQL Server 2022, Redis 7, Node 22",
        note: "Redis is optional for one instance and required for two.",
      },
    ],
    sayItOutLoud:
      "AccessDesk is an access governance platform: people request access to an application for a set number of days, a manager approves, then the application owner approves, the grant expires on its own, and every decision is written to an audit log where each row is hashed into the one before it. It is a .NET 10 API with EF Core on SQL Server, Redis for the state that has to agree across instances, and a React client. The interesting part is not the workflow, it is the guarantees: the audit row commits in the same transaction as the change, side effects only leave through an outbox, and revocation is visible to every instance on the next request. I know where it is weak too: a database administrator can rewrite the chain, the refresh token sits in localStorage, and the chain lease has no fencing token.",
    questions: [
      {
        q: "Why is the audit log hash-chained instead of just an append-only table?",
        answer:
          "An append-only table stops ordinary users from editing rows, but it does not stop anyone with write access to the database from changing a row and leaving no trace. Chaining each row to the hash of the previous one means a change to any row breaks every hash after it, and a verification pass finds the first broken link. It is a tamper-evident record, not a tamper-proof one, and I say that plainly: a database administrator can rewrite the whole chain from the first row. Closing that gap needs an external append-only sink, which I did not build.",
        testing:
          "Whether you know the difference between tamper-evident and tamper-proof, and whether you will overclaim.",
      },
      {
        q: "Two managers approve the same request at the same second. What happens?",
        answer:
          "Both read the request, both write, and the database's rowversion decides. The first commit wins and moves the request to the next stage. The second write fails the version check, EF raises a concurrency exception, and the API maps it to a 409 rather than letting a stale approval overwrite a newer decision. No lock is held while a person is thinking, which is why I chose optimistic concurrency over a pessimistic lock.",
        testing:
          "Concurrency reasoning, and whether you can explain why a 409 is the right answer instead of a silent overwrite.",
      },
      {
        q: "Why put the outbox row in the same transaction as the state change?",
        answer:
          "Because the failure I care about is a commit that succeeds and a notification that never goes out, or the reverse. If the event is written in the same transaction, either both happen or neither does. Then a background processor delivers it with retries and a dead-letter path, so a downstream outage delays the work instead of losing it. The cost is that delivery capacity is tied to the web tier's spare time, about 20 messages per 5 second poll per instance.",
        testing:
          "Whether you understand the dual-write problem and can state the cost of the fix you chose.",
      },
      {
        q: "Why does the audit chain need a lease, and what breaks without a fencing token?",
        answer:
          "Two instances appending at the same time could both read the same previous hash and produce two rows pointing at it, which forks the chain. The lease makes that impossible by allowing one writer at a time, held until the transaction commits so the chain cannot be sealed twice. The weakness is that the lease has no fencing token: if a process holds the lease and hangs, it keeps renewing while stuck, and every governance write in the deployment queues behind it until someone kills the process.",
        testing:
          "Distributed systems judgement. This is the question where a weak answer is obvious.",
      },
      {
        q: "Your sign-in stops working when Redis is down. Is that acceptable?",
        answer:
          "It is a deliberate trade and it has a real cost. Revocation is read on every request from Redis, with SQL as a backstop, so a store outage degrades rather than fails for authorization. But the login and refresh rate limits fail closed, so a Redis outage is a sign-in outage. I chose that because failing open on credential rate limits is worse: it turns an outage into an opening for credential stuffing. If I were shipping this to a customer, that would be a conversation about their tolerance, not a decision I make alone.",
        testing:
          "Whether you can defend a tradeoff without pretending it has no downside.",
      },
      {
        q: "Walk me through what happens when an employee leaves.",
        answer:
          "The leaver event expires their grants, cancels anything still waiting for approval, revokes every session and refresh token, deactivates the account and raises the token version, so the next request from that person is refused on any instance rather than at the next token expiry. The provisioning changes travel through the outbox to every SCIM target, each write is read back, and the reconciler reports anything the target did not apply. Nothing is hard-deleted, because the record of what they held is the thing an auditor asks for.",
        testing:
          "Whether you can trace one action through the whole system, which is how senior engineers test a candidate's mental model.",
      },
      {
        q: "What would you fix first if this went into production tomorrow?",
        answer:
          "Move the refresh token out of localStorage into an HttpOnly cookie with CSRF protection, because right now one XSS is a seven day session. Then add an external append-only sink for the audit chain, because the chain's evidence claim currently rests on the database it is stored in. Then a fencing token on the chain lease. Those are the first three entries in the known limitations document, in that order, and I wrote that document so this question has an answer that is not improvised.",
        testing:
          "Self-assessment. Whether you know your own system's weaknesses better than the interviewer does.",
      },
    ],
    sourceNote:
      "Facts taken from the repository README and the docs folder (engineering overview, decision summary and the architecture decision records), read on 8 December 2026.",
  },
  {
    id: "nids",
    name: "Network Intrusion Detection System",
    oneLine:
      "Classifying 257,000 network flows into ten traffic categories with a two-stage model, a study of class imbalance, and an honest account of where the ceiling is.",
    repo: "https://github.com/AlyEl-Halawany/network-intrusion-detection-system",
    stack: [
      "Python",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "PyTorch",
      "SHAP",
      "Streamlit",
      "pytest",
      "GitHub Actions",
    ],
    status: "written",
    what: [
      "A security operations center sees far more network events than people can triage. The project asks whether a model can sort network flows into normal traffic and nine specific attack types, so an analyst looks at the suspicious ones first instead of all of them. The data is UNSW-NB15: 257,673 flows, each described by 47 features, labeled with one of ten categories.",
      "Three questions run through it. Does splitting the problem into two stages beat one ten-class model? Which way of handling class imbalance is actually worth it? And how far can the rare attack classes be pushed when some of them have only a few dozen test examples? The answers are less flattering than the accuracy number suggests, and the repository says so.",
    ],
    how: [
      {
        label: "Split and preprocess without leaking",
        text: "An 80/20 stratified split gives 51,535 test flows, and the test set is never touched during training. Preprocessing is a scikit-learn ColumnTransformer that encodes categorical columns, scales numeric ones and adds domain ratio features, for example byte ratios that describe a flow better than the raw counts do. The preprocessing has its own pytest tests, because a silent mistake there invalidates every number after it.",
      },
      {
        label: "Benchmark the imbalance strategies before choosing one",
        text: "Five approaches were trained and compared on XGBoost: no balancing, class weights, random oversampling, SMOTE and algorithmic sample weights. The result was not a clean win for any of them. The raw baseline had the highest accuracy, SMOTE had the highest macro F1, and the rare classes were the only place the difference showed.",
      },
      {
        label: "Build the two-stage model",
        text: "Stage 1 answers the binary question, normal or attack, and reaches 95.05 percent accuracy with an F1 of 0.9612. Only flows it calls attacks go to stage 2, which sorts them into the nine attack categories and reaches 81.53 percent accuracy on that attack-only subset. The hierarchical ensemble adds a soft-voting combination and a triage buffer: flows whose stage 1 probability lands between 0.35 and 0.65 are marked uncertain and routed to a separate check instead of being forced into one side.",
      },
      {
        label: "Sweep the decision threshold instead of accepting 0.5",
        text: "The default threshold is a choice, not a law. Sweeping it from 0.10 to 0.90 shows the operational trade directly: at 0.10 the model catches 99.95 percent of attacks with a 28.77 percent false positive rate, at 0.35 it has the highest F1 at 0.9535, and at 0.90 it is precise but misses 16.64 percent of attacks. Which row is right depends on what a missed attack costs compared to a false alarm.",
      },
      {
        label: "Add the advanced models and report them honestly",
        text: "A PyTorch deep autoencoder trained only on normal traffic reaches 0.8991 ROC-AUC as a zero-day detector, which is the useful property: it never saw an attack during training. A multiclass focal loss model and a 1D-CNN were also built and measured, and they did not beat the tree ensembles on macro F1.",
      },
      {
        label: "Explain predictions and ship a dashboard",
        text: "SHAP TreeExplainer attributes each prediction to features, per attack class, which is what makes the output usable by an analyst who has to justify an escalation. A Streamlit dashboard puts the comparison, the confusion matrix and the threshold tradeoff in front of a reader, and CI runs the test suite on every commit.",
      },
    ],
    choices: [
      {
        choice: "Two-stage classification over one ten-class model",
        why: "Stage 1 answers the question the operator actually asks, is this an attack, and it can be tuned to a recall target. Stage 2 only runs on the flows that need it, so the rare-class problem is confined to a smaller and more balanced subset.",
        cost: "Errors compound: an attack stage 1 misses can never be recovered by stage 2, and the two stages have to be tuned together rather than separately.",
      },
      {
        choice: "Ten metrics instead of accuracy",
        why: "A ten-class problem where the classes are wildly uneven can show 83 percent accuracy while barely detecting the rare classes at all. Macro F1, macro recall, false positive and false negative rates and PR-AUC each say something accuracy hides.",
        cost: "More numbers to explain, and the reader has to know which one to look at for their situation.",
      },
      {
        choice: "Report a macro F1 ceiling of about 0.60",
        why: "The rare classes have 35 and 302 test examples. No amount of model tuning fixes a class the model has almost no evidence about, and claiming otherwise would be a number that falls apart in a real deployment.",
        cost: "The headline number looks mediocre next to published work that reports only accuracy.",
      },
      {
        choice: "Route uncertain flows to a triage buffer instead of forcing a decision",
        why: "A probability near 0.5 is the model saying it does not know. Forcing it into normal or attack throws that information away, and an analyst would rather see a third bucket than a confident wrong label.",
        cost: "The uncertain bucket has to be handled downstream, so the system is more than a single prediction call.",
      },
      {
        choice: "Train the autoencoder on normal traffic only",
        why: "An anomaly detector that has seen attacks during training learns those attacks and stops being a detector of new ones. Training on normal only is what makes the 0.8991 ROC-AUC a statement about unseen behavior.",
        cost: "It cannot tell you which attack it is, only that something is unlike normal traffic.",
      },
    ],
    numbers: [
      { label: "Flows", value: "257,673", note: "51,535 held out for testing, 47 features each." },
      {
        label: "Stage 1 binary accuracy",
        value: "95.05 percent",
        note: "F1 of 0.9612 separating normal from attack.",
      },
      {
        label: "Stage 2 attack-only accuracy",
        value: "81.53 percent",
        note: "Nine attack categories, evaluated only on flows stage 1 called attacks.",
      },
      {
        label: "Best macro F1",
        value: "0.6009",
        note: "LightGBM with SMOTE. The hierarchical baseline reached 0.5985 with a higher weighted F1 of 0.8226.",
      },
      {
        label: "Best threshold by F1",
        value: "0.35",
        note: "95.62 percent attack recall, 8.75 percent false positive rate, F1 of 0.9535.",
      },
      {
        label: "Autoencoder zero-day detection",
        value: "0.8991 ROC-AUC",
        note: "Trained on normal traffic only, 80.85 percent binary accuracy on unseen attacks.",
      },
    ],
    sayItOutLoud:
      "I built a network intrusion detector on UNSW-NB15, which is 257,000 network flows labeled as normal or one of nine attack types. The design choice I would defend is the two-stage structure: a binary model first, tuned to a recall target, then a nine-class model only on the flows it calls attacks. Stage 1 gets 95 percent binary accuracy and stage 2 gets 81.5 percent on the attack subset. The honest part is the ceiling: macro F1 sits around 0.60 because two of the classes have 35 and 302 test examples, and no model can fix that with the evidence available. I benchmarked five imbalance strategies rather than assuming SMOTE helps, swept the decision threshold instead of accepting 0.5, and trained an autoencoder on normal traffic only, which reached 0.899 ROC-AUC as a zero-day detector.",
    questions: [
      {
        q: "Why two stages instead of one ten-class model?",
        answer:
          "Because the operator's question is binary first: is this an attack. Stage 1 can be tuned to a recall target and evaluated as a binary problem, where the metrics are well understood. Stage 2 then only has to work on the flows that are actually attacks, which is a smaller and more balanced problem than the full ten-class one. The cost is that a miss at stage 1 is unrecoverable, so the threshold on stage 1 is the most consequential number in the system.",
        testing: "Whether you chose the architecture for an operational reason or because it looked clever.",
      },
      {
        q: "Your macro F1 is about 0.60. Is that a failure?",
        answer:
          "It is the ceiling the data imposes. Worms has 35 test examples and Shellcode has 302 out of 51,535, so those classes contribute almost nothing to the model's evidence and everything to macro F1. What I can claim is 95 percent binary accuracy, a weighted F1 of 0.82, and a clear account of which classes are weak. I would rather report 0.60 and explain it than report a number that only looks good because the metric was chosen to flatter the model.",
        testing: "Whether you can be honest about a mediocre number and explain exactly why it is what it is.",
      },
      {
        q: "What does SMOTE do, and why did it raise macro F1 but lower accuracy?",
        answer:
          "SMOTE creates synthetic examples of the minority classes by interpolating between a minority point and its nearest minority neighbors. That gives the model more evidence about the rare classes, so their recall and therefore macro F1 go up. Overall accuracy goes down because the model now spends capacity on the rare classes and gets slightly worse on the majority class that dominates the accuracy count. It is the same trade as any rebalancing: you are choosing which errors matter.",
        testing: "Whether you understand that accuracy and macro F1 disagree by construction on imbalanced data.",
      },
      {
        q: "Why did the autoencoder only see normal traffic?",
        answer:
          "Because it is an anomaly detector, not a classifier. It learns to reconstruct normal flows, and a flow it reconstructs badly is unlike anything it saw. If it trained on attacks it would learn to reconstruct those too, and the signal would be gone. That is also why its evaluation is binary and why it cannot name the attack type, only flag the flow.",
        testing: "Whether you know the difference between supervised classification and anomaly detection in practice.",
      },
      {
        q: "What is the triage buffer for?",
        answer:
          "Flows with a stage 1 probability between 0.35 and 0.65 are the model saying it does not know. Instead of forcing them into normal or attack, they are marked uncertain and sent for a different check, in my case the autoencoder's reconstruction error. The point is that a confident wrong label is worse than an honest third bucket, both for the analyst and for the metrics.",
        testing: "Whether you think about the model's uncertainty as information rather than noise.",
      },
      {
        q: "You had production traffic tomorrow. What changes first?",
        answer:
          "The threshold, and the feature pipeline. The threshold because the default 0.5 is not an operating point, it is an accident, and the sweep shows the real options. The pipeline because UNSW-NB15 features are computed from complete flows, which is fine offline and not fine on live traffic where you have to decide on partial information. That is a data problem before it is a model problem.",
        testing: "Whether you can see the gap between a notebook result and a deployed system.",
      },
    ],
    sourceNote:
      "Facts taken from the repository README, which carries the benchmark tables and the limitations section, read on 8 December 2026.",
  },
  {
    id: "nist-csf",
    name: "NIST CSF 2.0 Risk Evaluator",
    oneLine:
      "A web application that scores an organization against NIST CSF 2.0 controls and turns the gaps into a risk-ranked remediation list.",
    repo: "https://github.com/AlyEl-Halawany/NIST-CSF-2.0-Risk-Evaluator",
    stack: [
      "React 19",
      "Vite",
      "React Router",
      "TailwindCSS 4",
      "Recharts",
      "XLSX parsing",
      "Browser LocalStorage",
    ],
    status: "written",
    what: [
      "A security team answers a questionnaire about how mature their organization is on each NIST Cybersecurity Framework 2.0 control, on a scale from zero to four. The app turns those answers into three things: a compliance percentage, a list of gaps ranked by risk, and a remediation list that says what to fix first and by when.",
      "The framework part matters more than the questionnaire part. CSF 2.0 is organized into six functions, GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND and RECOVER, and the app walks the controls under each one. A gap is not just low maturity; it is low maturity multiplied by how much that domain matters to this organization, which comes from a business profile the user fills in at setup.",
      "The risk side is separate from the compliance side. The user builds an asset inventory, attaches threats to each asset with a likelihood and an impact, and the app multiplies those with asset criticality and a per-control weight to produce a risk score that falls into one of four bands, each with its own response deadline. The dashboard then shows compliance trend over time and a risk matrix heatmap.",
    ],
    how: [
      {
        label: "The framework is data, not code",
        text: "The CSF catalog is loaded from an Excel file rather than hardcoded, because that is the form the framework circulates in. The parser reads it into a nested structure of functions, categories and subcategories, and the evaluation UI is generated from whatever that structure contains. Adding a control means editing a spreadsheet, not a component.",
      },
      {
        label: "Maturity answers become a gap score",
        text: "Each answer is a maturity level from zero to four. The gap for a control is four minus the answer, multiplied by the domain multiplier from the business profile and by the control's weight. A gap in a domain the organization said it depends on counts for more than the same gap elsewhere, and the ranking follows.",
      },
      {
        label: "Risk is a product of four factors",
        text: "Risk score equals likelihood times impact times asset criticality times control weight, with each factor on a small integer scale. The score then maps to one of four bands with fixed thresholds, and each band carries a deadline: immediate, thirty days, ninety days, or monitor.",
      },
      {
        label: "State lives in the browser",
        text: "A React context holds the profile, the answers, the asset inventory and the assessment history, and writes the whole thing to LocalStorage on change. There is no server and no account, which is why the app can run as a static site.",
      },
      {
        label: "History is what makes the trend chart possible",
        text: "Each completed assessment is appended to a history list with a timestamp, so the dashboard can plot compliance over time instead of showing a single number. Export to CSV exists because LocalStorage is the only copy.",
      },
      {
        label: "Optional analysis leaves the browser",
        text: "The vulnerability analysis feature calls an external webhook rather than running a model locally. It is the one part of the app that sends asset data off the device, and it is off unless the user invokes it.",
      },
    ],
    choices: [
      {
        choice: "No backend, LocalStorage as the store",
        why: "A compliance tool that ships as a static site has no infrastructure to run, no database to secure, and works offline, which is a real advantage for a demo and for an air-gapped laptop.",
        cost: "The data is tied to one browser. Clearing the cache destroys an assessment, two people cannot work on the same organization, and there is no record of who answered what. For a tool whose subject is governance, that is the biggest gap in the project and the README says so.",
      },
      {
        choice: "Risk as a product of four integer factors with fixed bands",
        why: "Anyone can recompute a score by hand from the four inputs, which matters when the output is a decision someone has to defend to an auditor.",
        cost: "The bands are asserted rather than calibrated against outcomes, and a product of four factors compresses hard: most controls land in the middle and a single high factor can push everything to critical. A weighted sum with calibrated weights would behave better, at the cost of the easy hand check.",
      },
      {
        choice: "Self-assessed maturity from zero to four",
        why: "It is the standard shape of a maturity questionnaire, it is fast to complete, and it produces a number that can be compared between domains.",
        cost: "Nothing in the app checks the answer against evidence. An assessor who wants a good score can simply claim one, and the app cannot tell the difference between an organization that does the work and one that says it does.",
      },
      {
        choice: "Read the CSF catalog from Excel at runtime",
        why: "The framework is distributed as a spreadsheet, so this maps to how a practitioner actually works and keeps the control list out of the source code.",
        cost: "Parsing is the fragile part of the app. A column moved in the spreadsheet breaks the import, and there is no schema check that would say so clearly.",
      },
      {
        choice: "Four fixed risk bands with deadlines",
        why: "A band is what a security team can act on. A raw score of 17 means nothing to a manager; high risk with a thirty day deadline does.",
        cost: "The deadlines are a policy claim embedded in the app. A different organization would draw the bands and the deadlines differently, and the app does not expose them as settings.",
      },
    ],
    numbers: [
      {
        label: "Controls covered",
        value: "100+",
        note: "Across the six CSF 2.0 functions, loaded from the framework spreadsheet.",
      },
      {
        label: "Maturity scale",
        value: "0 to 4",
        note: "Per control, self-assessed. The gap is four minus the answer.",
      },
      {
        label: "Risk bands",
        value: "4",
        note: "Critical at 20 and above, high from 15 to 19, medium from 8 to 14, low below 8.",
      },
      {
        label: "Risk inputs",
        value: "4",
        note: "Likelihood, impact, asset criticality and control weight, multiplied together.",
      },
      {
        label: "Functions",
        value: "6",
        note: "GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND, RECOVER.",
      },
    ],
    sayItOutLoud:
      "It is a CSF 2.0 assessment tool that runs entirely in the browser. The framework comes in as a spreadsheet, the user answers a maturity question per control, and the app computes a gap score per control and a risk score per asset threat. The gap score multiplies the maturity shortfall by a domain multiplier from the business profile, so a gap in a domain the organization depends on ranks higher. The risk score is likelihood times impact times asset criticality times control weight, banded into four levels with a response deadline each. The honest limitation is that it is single user with no backend, so the record lives in one browser and there is no audit trail of who assessed what.",
    questions: [
      {
        q: "Why multiply the four risk factors instead of adding them?",
        answer:
          "Multiplying means a zero in any factor takes the score to zero, which matches the intuition that a threat with no likelihood is not a risk no matter how critical the asset. It also makes the score explode at the top end, which is why the bands exist: they absorb the scale into four decisions. The cost is that the bands are hand drawn, and a product of four small integers is not calibrated against anything. If I were taking it further I would keep the multiplicative form for its zero behavior but fit the band edges against real incident data or a Delphi panel of assessors, and I would show the four inputs next to the score so a reader can see which one drove it.",
        testing: "Whether you know what your scoring function assumes and where its authority comes from.",
      },
      {
        q: "Your compliance percentage is total maturity over maximum maturity. Where does that number mislead?",
        answer:
          "It treats every control as equally important, so an organization can be 80 percent compliant while missing the controls that matter most for its own threat model. It also hides distribution: the same 80 percent can come from being mediocre everywhere or excellent on most controls and absent on a few. That is why the gap list is ranked rather than sorted by control ID, and why the business profile multiplier exists at all. If I rebuilt it, the headline number would be the weighted compliance score using the same weights as the gap ranking, and the unweighted one would move to a secondary line.",
        testing: "Whether you can criticize your own headline metric instead of defending it.",
      },
      {
        q: "Two assessors work on the same organization. What happens?",
        answer:
          "Nothing good. LocalStorage is per browser and per origin, so each assessor builds a separate assessment and there is no merge, no conflict resolution and no shared record. That is the first thing the README lists as a limitation. The fix is a backend with a database and per-answer attribution, which is a different project: users, sessions, a migration path for existing LocalStorage data, and an audit table. I would not try to fake it in the client with a sync layer, because two clients editing the same assessment without a server is a conflict problem, not a storage problem.",
        testing: "Whether you know what your architecture choice actually cost.",
      },
      {
        q: "The AI analysis sends asset data to an external service. How do you justify that to a security team?",
        answer:
          "I would not justify it by default. Asset inventory with threat modeling is some of the most sensitive data a security team holds, and sending it to a webhook the user does not control is exactly the kind of dependency that gets a tool rejected in review. It is optional and off unless invoked, which is the minimum. The defensible version is a local model or a documented, contracted processor with a data processing agreement, and the app should say plainly what leaves the device before it happens. In an air-gapped environment the feature simply does not exist, and the app should degrade to the manual path rather than fail.",
        testing: "Whether you treat data leaving the device as a decision, not a detail.",
      },
      {
        q: "Where would this break first in a real deployment?",
        answer:
          "At the Excel import, then at the storage. The import assumes the framework spreadsheet's shape, so the first time someone loads a slightly different export it fails or silently drops rows. After that, the browser store caps out: LocalStorage is a few megabytes, an assessment history with assets and answers will approach that, and there is no recovery if it fills. I would add a schema check on import with a clear error, and a version field on the stored document so a future format change can migrate instead of wiping someone's work.",
        testing: "Whether you can name the first failure in order, not just the scariest one.",
      },
      {
        q: "What does this project not prove?",
        answer:
          "It does not prove the risk scores correspond to real risk. Nothing in the repository compares the model's ranking to incidents, to auditor findings, or to anything external, so the output is a structured opinion with arithmetic attached. What it does prove is that the framework could be turned into a working assessment flow, that the gap and risk calculations are implemented consistently, and that the whole thing runs with no infrastructure. Being clear about which of those two claims is being made is the difference between an honest portfolio project and an overstated one.",
        testing: "Whether you distinguish building a system from validating it.",
      },
    ],
    sourceNote:
      "Facts taken from the repository README, including its risk formulas, risk bands and limitations section, read on 9 December 2026.",
  },
  {
    id: "tinylm",
    name: "tinylm-numpy",
    oneLine:
      "A transformer language model written from scratch in NumPy, with a PyTorch training path, evaluation that goes past perplexity, seeded ablations and an inference server.",
    repo: "https://github.com/AlyEl-Halawany/tinylm-numpy",
    stack: [
      "Python",
      "NumPy",
      "PyTorch",
      "FastAPI",
      "byte-level BPE",
      "pytest",
    ],
    status: "written",
    what: [
      "Two implementations of the same transformer. The first is NumPy only: embeddings, multi-head self-attention, layer normalization, GELU, the softmax cross-entropy loss, Adam with warmup and a cosine schedule, and a backward pass written by hand through every one of them. It exists to be read, and to show that every gradient in it can be derived rather than trusted.",
      "The second is the same architecture in PyTorch, built for runs the hand-written version cannot afford. On one CPU core it trains a 1,088,256 parameter model on TinyStories for 8,003,584 tokens in 1,954 steps and 22.7 minutes, reaching 3.0666 nats per token and a perplexity of 21.47 on held-out text.",
      "Around those two sit the parts that make a result mean something: a gradient check that compares every analytic gradient against central finite differences, evaluation that goes past perplexity to a ten-way cloze task and generation statistics, a seeded ablation study on three axes, and a serving stack with a key/value cache, dynamic batching and int8 quantization.",
    ],
    how: [
      {
        label: "Every gradient is checked against finite differences",
        text: "The gradient check perturbs each parameter entry by plus and minus epsilon, measures the change in loss, and compares the central difference against the analytic gradient. On the reference configuration it covers 4,668 entries, which is every entry of every tensor. The worst relative error on entries carrying real signal is 2.21e-05 and the worst absolute error is 9.6e-10.",
      },
      {
        label: "Two implementations, held to each other",
        text: "The NumPy model and the PyTorch model are checked for parity, so the reference is not just a toy that happens to train. The tests also cover causality, the tokenizer round trip, cache equivalence and batched decoding equivalence, 56 tests in about 25 seconds, on two Python versions in CI.",
      },
      {
        label: "Pre-normalization, scaling and weight tying",
        text: "Each sublayer normalizes its input and adds its output back onto the residual stream, so the gradient reaches the first layer through a path of pure additions. Attention scores are divided by the square root of the head width, which restores unit variance and keeps the softmax from saturating. The output projection reuses the token embedding matrix.",
      },
      {
        label: "The mask is exact, not small",
        text: "Masked positions are set to negative infinity before the softmax, so their attention weights come out exactly zero. A test asserts that changing a later token cannot change an earlier position's logits, which is the property the whole autoregressive claim rests on.",
      },
      {
        label: "Evaluation that is not perplexity",
        text: "Held-out loss is reported in nats per token and in bits per character, the second of which is the only unit comparable across tokenizers. A ten-way cloze task with frequency-matched distractors scores 0.828 top-1 against 0.10 chance and 0.250 for a unigram baseline, and generation statistics cover repetition and how often a continuation ends.",
      },
      {
        label: "Ablations at a fixed token budget",
        text: "Three axes, each seeded: depth against width at roughly equal parameter count, the learning rate schedule, and tokenizer vocabulary size. Each configuration trains on 500,000 tokens, and the budget is a token count rather than a step count, which is what makes the rows comparable at all.",
      },
      {
        label: "Serving with a cache and a batch",
        text: "One prefill per prompt, then one position of attention per new token, with the cache checked for equivalence against a full forward pass. Requests are grouped in a 10 ms window and decoded together with left-padded caches, an explicit attention mask and per-sequence position ids, again checked against decoding one at a time. Dynamic int8 quantization of every linear layer comes with its accuracy cost measured rather than assumed.",
      },
    ],
    choices: [
      {
        choice: "Write the backward pass by hand in NumPy, then use PyTorch for real runs",
        why: "The hand-written version is the artifact that proves understanding, and the PyTorch version is what makes a measured result affordable on one CPU core. Parity tests keep the two from drifting apart.",
        cost: "Two implementations of one architecture is twice the surface for a silent bug, and the reference is too small to say anything about model quality. The NumPy run on Alice reaches a perplexity of 4.56 at 349,152 parameters, which demonstrates correctness and nothing else.",
      },
      {
        choice: "Pre-normalization instead of post-normalization",
        why: "Normalizing before each sublayer keeps the residual stream unnormalized, so gradients travel back through additions, and the model trains without a learning rate warmup that post-norm stacks need.",
        cost: "It changes what the residual stream contains, so anything that reads intermediate activations has to account for an unnormalized scale. It is also the choice everyone makes now, which makes it easy to state without being able to defend it.",
      },
      {
        choice: "Bits per character as the comparable unit",
        why: "Nats per token depends on the tokenizer, so a comparison across vocabulary sizes would be measuring the tokenizer. Bits per character is stable across all of them.",
        cost: "It adds a conversion that has to be right, and it still does not say whether the text is any good, which is why the cloze task and the generation statistics exist alongside it.",
      },
      {
        choice: "Frequency-matched distractors in the cloze task",
        why: "If the distractors are random words, a model can win on frequency alone without using context at all. Matching them to the target's frequency removes that shortcut.",
        cost: "The task gets harder and the number gets less flattering. The unigram baseline at 0.250 is the evidence that the shortcut was real and is now closed.",
      },
      {
        choice: "A readable serving stack rather than a fast one",
        why: "A cache, a batching window and a quantized linear layer are the ideas worth showing. Continuous batching and paged attention are engineering on top of them and would bury the part that teaches something.",
        cost: "It is not production infrastructure: no continuous batching, no paged attention, no authentication. The README says so rather than implying otherwise.",
      },
    ],
    numbers: [
      {
        label: "Trained parameters",
        value: "1,088,256",
        note: "Four layers, width 128, four heads, context 256.",
      },
      {
        label: "Held-out perplexity",
        value: "21.47",
        note: "3.0666 nats per token, which is 1.1919 bits per character.",
      },
      {
        label: "Ten-way cloze",
        value: "0.828",
        note: "Top-1 accuracy against 0.10 chance and 0.250 for a unigram baseline.",
      },
      {
        label: "Gradient entries checked",
        value: "4,668",
        note: "Every entry of every tensor on the reference configuration, worst relative error 2.21e-05.",
      },
      {
        label: "Training run",
        value: "22.7 min",
        note: "8,003,584 tokens in 1,954 steps at 5,877 tokens per second on one CPU core.",
      },
      {
        label: "Tests",
        value: "56",
        note: "Gradients, causality, tokenizer, parity, cache and batch equivalence, quantization, HTTP, in about 25 seconds.",
      },
    ],
    sayItOutLoud:
      "It is a transformer language model stack with two implementations. The NumPy one is a full forward and backward pass written by hand, and every analytic gradient is checked against central finite differences on every parameter entry. The PyTorch one trains a 1.1 million parameter model on TinyStories on a single CPU core and reaches a held-out perplexity of 21.47, which is 1.19 bits per character. Evaluation goes past perplexity to a ten-way cloze task with frequency-matched distractors, where the model scores 0.828 against a 0.250 unigram baseline, and to a seeded ablation study on depth against width, the learning rate schedule and tokenizer size. Serving has a KV cache, dynamic batching and int8 quantization, all checked for equivalence against the simple version. The honest limit is scale: one CPU core, far fewer tokens per parameter than scaling work suggests, and one seed on two of the three ablation axes, so the ablations are directional rather than conclusive.",
    questions: [
      {
        q: "Why write a backward pass by hand when PyTorch exists?",
        answer:
          "Because autograd hides exactly the thing worth knowing. Writing it forces the softmax cross-entropy cancellation, the layer normalization correction terms and the attention backward to be derived rather than trusted, and the gradient check is what turns that derivation into evidence. It also changes how I debug the PyTorch path: when a loss curve looks wrong, I can reason about which term is wrong instead of guessing at hyperparameters. The cost is real, two implementations means twice the code to keep correct, which is why parity tests exist.",
        testing: "Whether you can justify work that does not show up in a benchmark.",
      },
      {
        q: "What does your gradient check not catch?",
        answer:
          "Two things, and both are in the README. First, it compares the analytic gradient to the finite difference of the function the code actually computes, so a forward pass that is wrong in the same way as its backward pass passes cleanly. A causal mask applied wrongly in both would sail through, which is why there are separate causality tests that check changing a later token cannot move an earlier logit. Second, entries whose true gradient is near zero cannot be judged by relative error, so those are judged by absolute error instead. A check that reports relative error alone would look alarming on entries that are fine.",
        testing: "Whether you know the limits of your own verification, not just that you ran one.",
      },
      {
        q: "Why pre-normalization?",
        answer:
          "Because of where the gradient has to travel. Normalizing inside the sublayer and adding the result back keeps the residual stream itself unnormalized, so from the loss to the first layer there is a path of pure additions with no normalization in it. Post-normalization puts a normalization on that path and needs warmup to train at all. The practical consequence is that the same learning rate schedule works without a warmup phase, and the risk is that anything reading intermediate activations sees an unnormalized scale.",
        testing: "Whether you can say what a design choice does to the gradient, not just that it is popular.",
      },
      {
        q: "What does weight tying do to the backward pass?",
        answer:
          "It makes one matrix serve two roles, so the gradient arriving at the token embedding has two sources: the lookup at the input and the output projection at the end. Both have to be summed into that one matrix, and if you forget one the model still trains, just worse, which is the kind of bug that hides. It is the same class of problem as the embedding gradient inside a batch, where a token appearing several times needs the sum of its rows, so the code uses np.add.at rather than fancy indexing that would keep only the last row.",
        testing: "Whether you have debugged a silent gradient bug rather than only a loud one.",
      },
      {
        q: "Why is perplexity not enough to report?",
        answer:
          "Because it measures calibration over a distribution, not capability. A model can have a good perplexity and still fail to use context, and perplexity is not comparable across tokenizers, so an ablation on vocabulary size would be measuring the tokenizer rather than the model. That is why the evaluation reports bits per character, a ten-way cloze task with frequency-matched distractors, and generation statistics for repetition. The cloze number against the unigram baseline is the one I would defend, because the baseline is what closes the shortcut of guessing by frequency.",
        testing: "Whether you know what your metric cannot see.",
      },
      {
        q: "Your ablations use one seed on two of the three axes. What can you actually claim?",
        answer:
          "Directional findings, not effects with error bars. With one seed I cannot separate a real difference from run to run variation, so the honest statement is that a configuration looked better at this budget, not that it is better. The budget is also small, 500,000 tokens per configuration, so anything that only pays off later would be invisible. What the study does show is that the harness works: seeded runs, a fixed token budget rather than a step count, and every row traceable to the data that produced it. Making it conclusive needs three seeds per cell, which is three times the compute I had.",
        testing: "Whether you can state a result's strength without inflating it.",
      },
      {
        q: "What actually breaks when you batch decoding?",
        answer:
          "Padding. Sequences in a batch finish at different times, so the caches have to be left-padded, and the attention mask has to exclude the padding or the model attends to it and produces different logits than it would alone. Position ids have to be per sequence rather than per column for the same reason. Each of those is a place where batched output silently diverges from single-sequence output, which is why the test asserts equivalence rather than just checking that the server returns something.",
        testing: "Whether you have hit the difference between batched and single inference.",
      },
    ],
    sourceNote:
      "Facts and numbers taken from the repository README, which is generated from the recorded results, read on 9 December 2026.",
  },
  {
    id: "lora-text-to-sql",
    name: "lora-text-to-sql",
    oneLine:
      "A LoRA fine-tune of Qwen2.5-0.5B-Instruct for text to SQL, scored by whether the query returns the right rows rather than whether it looks right.",
    repo: "https://github.com/AlyEl-Halawany/lora-text-to-sql",
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT", "SQLite"],
    status: "written",
    what: [
      "A small instruct model is fine-tuned to turn a natural language question plus a database schema into a SQL query. The point of the project is the measurement: the score is execution accuracy, which means the predicted query is run against a database built from the example's own schema, and it counts as correct only if it returns the same rows as the gold query. A query that looks plausible and returns the wrong column scores zero.",
      "Two held out splits are reported. The full split has no difficulty filter and is mostly single condition lookups. The hard split keeps only the 120 examples whose gold query needs at least two SQL features, such as a filter plus an aggregate, or a filter plus an ordering. The hard split is the headline, because that is where the base model actually fails.",
    ],
    how: [
      {
        label: "Filter the data to what can be scored",
        text: "The dataset is b-mc2/sql-create-context, which ships the schema with every example. Rows whose gold query does not run on its own schema are dropped, duplicates are removed, and train, dev and test are split from one shuffled pool with a fixed seed. The test split is never trained on, which is the one claim the whole comparison rests on.",
      },
      {
        label: "Train LoRA adapters, not the whole model",
        text: "LoRA rank 16 is applied to the attention projections q_proj, k_proj, v_proj and o_proj, with the base weights held in bf16 and frozen. The loss is computed on the answer tokens only, with the prompt masked out, so the model is not trained to reproduce the question. The schedule is cosine with a short warmup, and the run checkpoints the adapter, the optimizer state and the position in the data, so an interrupted run resumes instead of restarting.",
      },
      {
        label: "Score both models the same way",
        text: "The same prompt template, the same greedy decoding and the same scorer are used for the base model and the fine-tune. The adapter is merged into the base weights before scoring, so both models are measured as plain models with no adapter machinery in the path. That removes a whole class of accidental differences between the two numbers.",
      },
      {
        label: "Report the metric that matches the task",
        text: "Execution accuracy is the headline, with a 95 percent bootstrap confidence interval. Valid SQL rate and exact match are reported underneath because they explain failures rather than because they are goals: valid SQL rate separates syntax failures from wrong answers, and exact match is a loose string comparison that understates quality, since two different queries can return identical rows.",
      },
      {
        label: "Make the run reproducible",
        text: "One command trains, evaluates and writes every artifact: metrics.json, the evaluation table, the plots, the configuration, the run log and the raw predictions for both models on both splits. The plots are generated by a dependency free SVG module in the repository, so nothing in the results folder is hand-edited.",
      },
    ],
    choices: [
      {
        choice: "Execution accuracy as the headline metric",
        why: "A text to SQL system is judged by whether the query works. Two queries with completely different text can return the same rows, so string comparison punishes correct answers, and a query that parses but returns the wrong column is a failure that exact match cannot distinguish from a good one.",
        cost: "Every evaluation needs a database built from the example's schema, and on a small database a wrong query can return the right rows by luck.",
      },
      {
        choice: "Report the hard split as the headline and the full split underneath",
        why: "The base model is already at 80 percent on the full split, because most questions there are single condition lookups. Averaging over easy examples hides where the fine-tune does anything. The hard split is the part of the task that was actually broken.",
        cost: "120 examples is a small sample, so the confidence intervals are wide, and a smaller evaluation is easier to over-read.",
      },
      {
        choice: "Merge the adapter before scoring",
        why: "It puts both models on the same footing. If the tuned model ran with adapter layers and the base model did not, any difference could be an artifact of the inference path rather than the training.",
        cost: "An extra merge step in the evaluation, and a second copy of the weights.",
      },
      {
        choice: "Run it on CPU at a size that fits, and say so",
        why: "The alternative was not running it. The CPU plan uses 200 training examples on one core, and the README states that the numbers describe that run rather than text to SQL in general. A measured result on a small run is worth more than an unmeasured claim about a large one.",
        cost: "The sample is small, the intervals are wide, and the run does not exercise the full training plan in the code.",
      },
      {
        choice: "Report the full split gain of 1.7 points even though it is noise",
        why: "It is what happened, and it makes the point of the exercise: the average over this dataset is dominated by easy examples that were never the problem. Hiding it would make the hard split result look like a uniform improvement.",
        cost: "A reader skimming the tables sees a small number next to a large one and has to read the explanation.",
      },
    ],
    numbers: [
      {
        label: "Hard split, base model",
        value: "51.7 percent",
        note: "95 percent CI 42.5 to 60.0. 62 of 120 correct, 85 percent valid SQL.",
      },
      {
        label: "Hard split, fine-tuned",
        value: "73.3 percent",
        note: "95 percent CI 65.8 to 80.8. 88 of 120 correct, 95 percent valid SQL.",
      },
      {
        label: "Hard split gain",
        value: "+21.7 points",
        note: "Confidence intervals do not overlap. Invalid SQL drops from 18 queries to 6.",
      },
      {
        label: "Full split gain",
        value: "+1.7 points",
        note: "80.0 to 81.7 percent, which is 2 examples and sits inside the noise.",
      },
      {
        label: "Exact match on the hard split",
        value: "15.0 to 38.3 percent",
        note: "The string metric moves far more than the execution metric, which is why it is not the headline.",
      },
      {
        label: "Training run",
        value: "200 examples on one CPU core",
        note: "About 13 tokens per second. The GPU plan in the same code uses 4,000 to 8,000 examples.",
      },
    ],
    sayItOutLoud:
      "I fine-tuned Qwen2.5-0.5B-Instruct with LoRA to turn a question and a schema into SQL, and the whole point was measuring it properly. Execution accuracy, so the query has to run and return the right rows. On a hard split of 120 examples, the base model scored 51.7 percent and the fine-tune scored 73.3, which is 21.7 points with non-overlapping confidence intervals, and invalid SQL dropped from 18 queries to 6. On the full split the gain was 1.7 points, which is 2 examples and inside the noise, and I report that too because it is the point: the average is dominated by easy lookups that were never broken. The run I could afford was 200 examples on one CPU core, and the README says so rather than implying more.",
    questions: [
      {
        q: "What does LoRA actually train?",
        answer:
          "It freezes the pretrained weights and adds two small matrices to selected layers, so the update to a weight matrix W is B times A with a low rank. Only A and B are trained. In my case the rank is 16 and the targets are the four attention projections. The reason it works is that the change a fine-tune needs is usually low rank, so a small number of parameters can express it, which is why it fits on modest hardware.",
        testing: "Whether you understand the method or only the library call.",
      },
      {
        q: "Why is execution accuracy better than exact match here?",
        answer:
          "Because two queries can return the same rows with different text, so exact match calls a correct answer wrong. It also cannot tell the difference between a query that parses and returns the wrong column and a query that is correct. Execution accuracy measures the thing the user cares about. The caveat is that on a small database a wrong query can return the right rows by luck, so I also report valid SQL rate and a breakdown by how many SQL features the gold query uses.",
        testing: "Whether you pick metrics from the task or from convenience.",
      },
      {
        q: "Your full split gain is 2 examples. Why report it?",
        answer:
          "Because leaving it out would misrepresent the result. The full split is mostly single condition lookups where the base model is already at 80 percent, so the average cannot show what the fine-tune fixed. Reporting both makes the argument explicitly: the improvement is concentrated in the examples that need more than one SQL feature, and the hard split is where that shows. It is also why the headline is the hard split and not the average.",
        testing: "Whether you can present a result that is less flattering than a selective version of it.",
      },
      {
        q: "How do you know the test split was not trained on?",
        answer:
          "Train, dev and test are split from one shuffled pool with a fixed seed before training starts, and the test split is only read by the evaluation script. The hard split is drawn from the part of the pool that neither training nor the full test split uses. That is a process claim, and the way to check it is to read the data script, which is why it is in the repository rather than in a notebook cell.",
        testing: "Whether you treat leakage as a process problem with an auditable answer.",
      },
      {
        q: "How would you choose the LoRA rank?",
        answer:
          "By measuring it. Rank is a capacity knob: too low and the adapter cannot express the change, too high and it starts memorizing and costs memory for no gain. The honest answer is that 16 is a common default and I did not sweep it in this run, because the CPU budget went to getting a measured result at all. Sweeping rank and the target modules is the first experiment I would add with more compute.",
        testing: "Whether you can admit which hyperparameters you did not tune.",
      },
      {
        q: "What were the failure modes you saw?",
        answer:
          "Wrong column, wrong filter, wrong aggregation, and syntax that does not parse. The valid SQL rate separates the last one: the base model produced invalid SQL on 18 of 120 hard examples and the fine-tune on 6. The remaining failures are the interesting ones, because the query runs and returns a defensible-looking answer to a slightly different question, which is the failure mode that would hurt a real user most.",
        testing: "Whether you looked at the predictions or only at the score.",
      },
      {
        q: "What would change with a GPU?",
        answer:
          "The training size, from 200 examples to 4,000 or 8,000, and the sequence length, which is capped at 256 tokens on CPU. The runner already picks those sizes from the hardware it detects and prints the plan before training. More data would probably widen the gap on the hard split and would let me evaluate on a bigger sample, which would tighten the intervals that are currently the weakest part of the result.",
        testing: "Whether you know which of your conclusions is limited by sample size.",
      },
    ],
    sourceNote:
      "Facts and numbers taken from the repository README and results/metrics.json, read on 8 December 2026.",
  },
  {
    id: "hybrid-rag-eval",
    name: "hybrid-rag-eval",
    oneLine:
      "Hybrid retrieval for question answering over SQuAD 2.0, comparing BM25, dense retrieval, fusion and cross-encoder reranking on the same 500 labelled questions.",
    repo: "https://github.com/AlyEl-Halawany/hybrid-rag-eval",
    stack: [
      "Python",
      "BM25",
      "bge-small-en-v1.5",
      "reciprocal rank fusion",
      "cross-encoder reranking",
      "Qwen2.5-1.5B-Instruct",
      "FastAPI",
    ],
    status: "written",
    what: [
      "A retrieval augmented question answering system over SQuAD 2.0, built to answer one question honestly: does the retrieval stack work, and how much does each part of it help? Four configurations are measured on the same 500 labelled questions, with the scripts that produced every number in the repository.",
      "The four are BM25 alone, a dense bi-encoder alone, the two fused by reciprocal rank fusion, and the fused shortlist reranked by a cross encoder. Recall at 1 goes from 0.664 for BM25 to 0.808 for the reranked stack, and recall at 20 goes from 0.928 to 0.966, for a median latency that rises from 3 milliseconds to 1552.",
      "Generation is the other half, and it is the weaker half. A 1.5B instruct model reads the top three passages and answers with a citation, scoring 0.530 exact match and 0.665 token F1, citing the gold chunk 80 percent of the time. Asked to refuse when the passages do not contain the answer, it refuses only 15 percent of the time, and the repository reports that as a failure rather than burying it.",
    ],
    how: [
      {
        label: "Ground truth is a chunk, not a judgment",
        text: "The corpus is every unique SQuAD paragraph, cut into 31,694 chunks. The ground truth for a question is the chunk that contains the gold answer span, and a retriever scores a hit when that chunk is in its top k. Nothing is graded by a model, so the retrieval numbers are exact and cheap to reproduce.",
      },
      {
        label: "Chunks overlap on purpose",
        text: "Windows are 110 words with a stride of 80, which keeps 30 words of context on each side of a boundary, so an answer that straddles two windows is still fully inside at least one. It costs about 45 percent more vectors than non-overlapping chunking, which is a real index cost paid for recall.",
      },
      {
        label: "BM25 is implemented in the repository",
        text: "The scoring formula, the tokenizer and the stopword list are all in the source, with k1 at 1.2 and b at 0.75, fixed before any evaluation ran. That matters for the comparison: an imported implementation would make the lexical baseline a black box, and a baseline nobody can inspect is easy to accidentally weaken.",
      },
      {
        label: "Fusion by rank, not by score",
        text: "Reciprocal rank fusion with k equal to 60 combines the two lists. BM25 scores are unbounded and cosine scores sit in a narrow band, so fusing on scores would need a normalization that is itself a tuned choice. Fusing on ranks avoids inventing one.",
      },
      {
        label: "The reranker sees twenty candidates",
        text: "A cross encoder reads question and passage together, which is more accurate and far more expensive than either retriever, so it is affordable only over a shortlist. Twenty is also the ceiling on what the reranked configuration can return at recall at 20, which is why that row has to be read with the ceiling in mind.",
      },
      {
        label: "Grounding is measured, not asserted",
        text: "The generator only ever sees retrieved passages and is asked to name the one it used. An answer counts as supported when its normalized text appears inside the cited chunk, or when at least 80 percent of its content words do. The rule is stated in full in the report so a reader can disagree with it precisely.",
      },
      {
        label: "One sensitivity check, kept off the test split",
        text: "The only hyperparameter sweep is the fusion constant, reported on a separate 200 question dev split. No configuration was tuned on the test split, which is the claim the whole comparison rests on.",
      },
    ],
    choices: [
      {
        choice: "Recall on the gold chunk as the primary metric",
        why: "It needs no judge model, it is exact, and it isolates the retrieval stack from the generator's reading comprehension, which is where most of the error actually is.",
        cost: "It says nothing about whether an answer is correct or whether a user would be satisfied. It also flatters the stack, because a chunk that contains the answer is not the same as a passage that supports a good answer.",
      },
      {
        choice: "Keep the dense retriever in the comparison even though it loses",
        why: "A comparison that only reports the winner is not a comparison. BM25 beating a web-trained bi-encoder here is the most informative single result in the repository, because it says something about this corpus rather than about the retrievers.",
        cost: "It costs index time and a row of the table that makes the project look less impressive, which is the point.",
      },
      {
        choice: "Overlapping chunks at 45 percent more vectors",
        why: "A boundary that splits an answer costs recall in a way that is invisible in the aggregate, and overlap removes most of it.",
        cost: "Nearly half again the embedding time and storage, on a corpus where that is already the largest single cost at about 50 minutes of CPU.",
      },
      {
        choice: "Reciprocal rank fusion over score fusion",
        why: "It needs no normalization between two score distributions that are not comparable, so there is one less tuned quantity standing between the raw retrievers and the result.",
        cost: "It throws away score magnitude, so a retriever that is very confident about one document cannot say so. On a corpus with well-calibrated scores, score fusion could do better.",
      },
      {
        choice: "Rerank only the top 20 fused candidates",
        why: "The cross encoder is the expensive stage by two orders of magnitude, so it has to work on a shortlist to be usable at all.",
        cost: "It caps recall at 20 by construction, and the latency goes from 23 milliseconds to 1552, which is a different product, not a better one.",
      },
      {
        choice: "Report the abstention failure in the headline",
        why: "A model that answers unanswerable questions 85 percent of the time is unusable in the setting the system is built for, and that is more important than a retrieval number improving by a point.",
        cost: "It makes the project's summary about what does not work. That is the correct emphasis and it is not the flattering one.",
      },
    ],
    numbers: [
      {
        label: "Recall at 1, BM25",
        value: "0.664",
        note: "The lexical baseline beats the dense retriever on this corpus.",
      },
      {
        label: "Recall at 1, hybrid and reranked",
        value: "0.666 to 0.808",
        note: "Fusion adds almost nothing at 1, the cross encoder adds 14 points.",
      },
      {
        label: "Recall at 20",
        value: "0.928 to 0.966",
        note: "BM25 to reranked, across four configurations.",
      },
      {
        label: "Median latency",
        value: "3 to 1552 ms",
        note: "BM25 to reranked. The reranker is about 67 times the cost of fusion.",
      },
      {
        label: "Exact match",
        value: "0.530",
        note: "Token F1 0.665, on 100 answerable questions with the top three passages.",
      },
      {
        label: "Refused when the context had no answer",
        value: "0.150",
        note: "It answered anyway 85 percent of the time. A calibrated threshold doubles refusal and costs 2.6 points of F1.",
      },
    ],
    sayItOutLoud:
      "It is a retrieval evaluation over SQuAD 2.0 that compares four retrieval configurations on the same 500 questions: BM25, a dense bi-encoder, the two fused by reciprocal rank fusion, and the fused shortlist reranked by a cross encoder. Recall at 1 goes from 0.664 to 0.808 and recall at 20 from 0.928 to 0.966, with median latency going from 3 milliseconds to about 1.5 seconds, so the reranker is worth 14 points at 1 and costs about 67 times the latency of fusion. The dense retriever alone loses to BM25 here, and that is the useful negative result: SQuAD questions are written from the paragraph that answers them, so they share rare words with it, and a web-trained bi-encoder has no advantage to exploit. Generation is the weak half, at 0.530 exact match, and it refuses only 15 percent of the questions it should refuse, which I report rather than hide.",
    questions: [
      {
        q: "Your dense retriever loses to BM25. Why, and what would change it?",
        answer:
          "Because of how SQuAD was built. Annotators were shown a paragraph and wrote a question from it, so the question and the answer share rare words: names, dates, specific nouns. That is exactly the signal BM25 is built on, and a bi-encoder trained on web data has no edge there because the lexical match is already almost the whole signal. Change the corpus to open domain queries written without the passage in front of them, or make the corpus large enough that vocabulary mismatch becomes common, and the dense retriever should pull ahead. Until I run that, the honest claim is about this corpus, not about retrievers in general.",
        testing: "Whether you read a negative result as information instead of a problem.",
      },
      {
        q: "Why reciprocal rank fusion rather than fusing scores?",
        answer:
          "Because the two score distributions are not comparable. BM25 scores are unbounded and depend on the query's term statistics, cosine similarities sit in a narrow band, so any score-level fusion needs a normalization, and that normalization is a tuned quantity I would then have to validate. Rank fusion only needs the ordering, which both retrievers already produce. The cost is that confidence is thrown away: a retriever that is extremely sure about one document cannot express that, and on a corpus where the scores were well calibrated, score fusion would probably beat it.",
        testing: "Whether you can name what your fusion method throws away.",
      },
      {
        q: "The reranker only sees twenty candidates. How should that change how I read your numbers?",
        answer:
          "It caps what the reranked row can achieve at recall at 20, because there are only twenty candidates to return. So its recall at 20 of 0.966 is really a statement about the fusion stage, not the reranker. The reranker's own contribution shows up at recall at 1, which goes from 0.666 to 0.808, because it is reordering, not adding. If I wanted to measure the reranker's ceiling I would rerank 100 candidates and report the latency that costs, which would be roughly five times the 1.5 seconds.",
        testing: "Whether you can tell which stage a number belongs to.",
      },
      {
        q: "Why is retrieval recall the primary result rather than answer quality?",
        answer:
          "Because the generator's errors dominate the answer metrics, and a single 1.5B model quantized to four bits is a bad instrument for judging a retrieval stack. With recall on the gold chunk, nothing is judged by a model, the number is exact, and it isolates the part I actually changed. The generation numbers are still reported, with their own sample of 100 answerable and 40 unanswerable questions, but they are labelled as the weak half, because a reader who takes 0.530 exact match as a verdict on the retrieval would be drawing the wrong conclusion from it.",
        testing: "Whether you separated the variable you changed from the one you did not.",
      },
      {
        q: "Abstention failed at 15 percent. Why, and what would you try?",
        answer:
          "The prompt asks the model to refuse when the passages do not contain the answer, and a 1.5B instruct model mostly does what it was trained to do, which is answer. Instruction following on refusal is a weak spot at that size. The cheapest fix is a calibrated threshold on the reranker score, and I swept it: it doubles refusal to about 20 percent and costs 2.6 points of token F1, which tells me the reranker score barely separates answerable from unanswerable questions here. The more promising direction is a dedicated answerability classifier trained on the labelled unanswerable questions, and the honest conclusion is that this stack should not be trusted to abstain on its own.",
        testing: "Whether you tried the cheap fix and reported that it did not work.",
      },
      {
        q: "What does your grounding rule actually measure, and where can it be fooled?",
        answer:
          "It checks whether the answer's text appears in the cited chunk, or whether at least 80 percent of its content words do. That catches a model that cites one passage and answers from another, and it catches invented text. What it cannot catch is an answer assembled from words that are all in the chunk but in a different relation, or a correct-sounding sentence stitched out of the passage that means something else. It is a lexical check, not entailment. A natural language inference model as a judge would be stronger and would reintroduce exactly the kind of unverifiable metric I was trying to avoid, so I would rather state the rule precisely and let the reader discount it.",
        testing: "Whether you know the difference between lexical support and entailment.",
      },
      {
        q: "What would you do next, in order?",
        answer:
          "First, a second corpus with open domain queries, because the ranking of the four configurations is the one claim I cannot currently generalize. Second, rerank a deeper shortlist so the reranker's ceiling is measured rather than capped. Third, a trained answerability classifier, since the threshold sweep showed the reranker score is not enough. Fourth, a larger generator, because the current one makes the generation metrics mostly a measurement of its reading comprehension. The first one changes what the project claims, which is why it goes first.",
        testing: "Whether you can order next steps by what they would change.",
      },
    ],
    sourceNote:
      "Facts and numbers taken from the repository README, including its results tables and its limitations section, read on 9 December 2026.",
  },
];
