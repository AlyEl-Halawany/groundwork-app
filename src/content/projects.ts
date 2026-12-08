import type { Project } from "./types";

const NOT_WRITTEN =
  "Not written yet. It will get the same treatment as the three above: what it does, how it was built, the choices and what each one cost, and the questions an interviewer will ask about it.";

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
      "A web application that assesses an organization against NIST CSF 2.0 controls and turns the gaps into a risk-ranked remediation list.",
    repo: "https://github.com/AlyEl-Halawany/NIST-CSF-2.0-Risk-Evaluator",
    stack: ["JavaScript"],
    status: "queued",
    queuedNote: NOT_WRITTEN,
  },
  {
    id: "tinylm",
    name: "tinylm-numpy",
    oneLine:
      "A transformer language model written from scratch in NumPy, with a PyTorch training path, evaluation that goes past perplexity, seeded ablations and an inference server.",
    repo: "https://github.com/AlyEl-Halawany/tinylm-numpy",
    stack: ["Python", "NumPy", "PyTorch", "FastAPI"],
    status: "queued",
    queuedNote: NOT_WRITTEN,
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
    stack: ["Python", "BM25", "sentence-transformers", "cross-encoder", "SQuAD 2.0"],
    status: "queued",
    queuedNote: NOT_WRITTEN,
  },
];
