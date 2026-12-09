export type Source = { label: string; href: string };

export type Decision = {
  id: string;
  project: string;
  repo: string;
  title: string;
  question: string;
  choice: string[];
  alternatives: { name: string; why: string }[];
  cost: string[];
  sources: Source[];
  honest?: string;
  concepts?: string[];
};

const GH = "https://github.com/AlyEl-Halawany";

export const decisions: Decision[] = [
  {
    id: "mizan-piastres",
    project: "Mizan",
    repo: `${GH}/mizan`,
    title: "Money is stored in integer piastres, never as a decimal",
    question:
      "A merchant is owed cash collected on delivery, minus a fee. The whole product is a number that has to add up, and be defended line by line, months later.",
    choice: [
      "Every amount in the database is a whole number of piastres, the smallest Egyptian coin. Every amount in the API is a decimal string.",
      "Nothing in the money path is a float. Addition and subtraction on whole numbers are exact. Formatting to two decimals happens once, at the edge, for display.",
      "A fee is computed as a whole number of piastres too, so the rounding decision is made once, in one place, and recorded with the result.",
    ],
    alternatives: [
      {
        name: "A decimal column type",
        why: "Workable, and better than a float, but it still invites a conversion to a float somewhere in the middle of a calculation. An integer cannot be silently converted without someone typing the word float.",
      },
      {
        name: "A float",
        why: "Binary floating point cannot represent 0.10 exactly. Add it up across thousands of waybills and the total drifts from the statement. The drift lands exactly where reconciliation variance lives, so a rounding bug would look like a carrier dispute.",
      },
    ],
    cost: [
      "Every boundary needs a deliberate conversion, and each one is a place to be wrong.",
      "A percentage fee has to say how it rounds, and that choice is now visible in the code rather than hidden in a decimal type.",
    ],
    sources: [
      { label: "mizan docs/decisions.md", href: `${GH}/mizan/blob/main/docs/decisions.md` },
      { label: "mizan docs/domain.md, the money model", href: `${GH}/mizan/blob/main/docs/domain.md` },
    ],
    concepts: ["float-money", "table-row-column", "json"],
  },
  {
    id: "mizan-frozen-price",
    project: "Mizan",
    repo: `${GH}/mizan`,
    title: "The price is frozen onto the waybill when it is booked",
    question:
      "Tariffs change. If a merchant's statement is recomputed from today's tariff, last month's statement no longer matches what the merchant was quoted.",
    choice: [
      "A waybill is immutable in the parts that decide money: weight, cash on delivery amount, declared value, and the tariff that priced it. Those are written once, together with the computed breakdown and a timestamp, price_locked_at.",
      "Editing a tariff afterwards never changes an existing waybill. The waybill carries its own answer to 'why was this 84.75?'.",
      "The status timeline is append only for the same reason. Each row records the previous status, the new one, who did it, and any metadata such as the carrier event that caused it.",
    ],
    alternatives: [
      {
        name: "Recompute the price from the current tariff",
        why: "One source of truth, and always current. It also means a settlement statement can change after the merchant has been told the number, which destroys the point of a statement.",
      },
      {
        name: "Store a pointer to the tariff version and recompute",
        why: "Smaller rows. It makes reading a waybill depend on every old tariff version still existing and still meaning the same thing, which is a longer promise than it looks.",
      },
    ],
    cost: [
      "The price breakdown is duplicated data. Two places can disagree, and the frozen one wins.",
      "A pricing mistake cannot be fixed in place. It needs a correction entry, which is more work and better evidence.",
    ],
    sources: [
      { label: "mizan docs/domain.md, the waybill", href: `${GH}/mizan/blob/main/docs/domain.md` },
      { label: "mizan docs/api.md, POST /shipments", href: `${GH}/mizan/blob/main/docs/api.md` },
    ],
    concepts: ["transaction", "audit-log"],
  },
  {
    id: "mizan-double-entry",
    project: "Mizan",
    repo: `${GH}/mizan`,
    title: "A double entry journal instead of a balance column",
    question:
      "The platform collects cash on the courier's behalf, takes a fee, and owes the merchant the difference. At some point a merchant asks where a number came from.",
    choice: [
      "There is no balance column. Every money movement is a set of entries that share an entry group, and a group is only written when debits equal credits.",
      "Accounts are per merchant, payable and receivable, plus two platform accounts: cash held for cod, and fee revenue.",
      "Two events post: delivery, when the courier holds cash and the fee is earned, and a matched remittance, when the carrier pays the merchant and the payable is cleared. Posting is guarded, so a waybill with entries is never posted twice.",
    ],
    alternatives: [
      {
        name: "A balance column per merchant",
        why: "One number, easy to read. It can also be wrong in ways nobody notices, because there is nothing to check it against. The bug is invisible until a merchant disputes a figure.",
      },
      {
        name: "An event log with a computed balance",
        why: "Close to the same thing, but without the rule that every group must balance. It records what happened without proving the books close.",
      },
    ],
    cost: [
      "More rows, and every read has to aggregate.",
      "Writes need the balance check inside the transaction, which is a constraint the code has to respect everywhere.",
    ],
    sources: [
      { label: "mizan docs/domain.md, the money model", href: `${GH}/mizan/blob/main/docs/domain.md` },
      { label: "mizan docs/decisions.md", href: `${GH}/mizan/blob/main/docs/decisions.md` },
    ],
    concepts: ["transaction", "table-row-column"],
  },
  {
    id: "mizan-import-rejection",
    project: "Mizan",
    repo: `${GH}/mizan`,
    title: "A statement import is rejected whole, not row by row",
    question:
      "A carrier sends a settlement statement as a file. Some rows are fine and some are not.",
    choice: [
      "The import validates the whole file first. If any row is bad, nothing is imported, and the response lists every bad row with its line number and reason.",
      "The merchant fixes the file and sends it again, and the second attempt is clean.",
    ],
    alternatives: [
      {
        name: "Import the good rows and skip the bad ones",
        why: "The merchant gets most of their statement immediately. They also get numbers that look complete and are not, and a reconciliation that quietly does not balance.",
      },
      {
        name: "Import the good rows and flag the rest",
        why: "Same problem with better labels. The partial state still exists, and the report still shows a total that is not the carrier's total.",
      },
    ],
    cost: [
      "One bad row blocks the whole statement. A file with a single formatting error costs a round trip with the carrier.",
      "It needs a dry run mode that validates without writing, which is more code than an import usually has.",
    ],
    sources: [{ label: "mizan docs/decisions.md", href: `${GH}/mizan/blob/main/docs/decisions.md` }],
    concepts: ["transaction", "idempotency"],
  },
  {
    id: "mizan-quarantine",
    project: "Mizan",
    repo: `${GH}/mizan`,
    title: "A carrier event that cannot be applied is quarantined, not dropped",
    question:
      "The carrier sends status webhooks. Some arrive for a waybill this system has never heard of, or in an order that makes no sense.",
    choice: [
      "An event that cannot be applied is stored with its full payload and the error that stopped it. It is not discarded.",
      "It can be replayed once the cause is fixed, and until then it is evidence about the carrier's behaviour: what they sent, when, and what it failed to match.",
    ],
    alternatives: [
      {
        name: "Log and drop",
        why: "Keeps the table clean. The only record is a log line that will rotate away, and the claim 'the courier says it delivered' has nothing behind it.",
      },
      {
        name: "Retry forever",
        why: "An event that will never apply becomes a poison message that blocks everything behind it.",
      },
    ],
    cost: [
      "The quarantine table grows and needs a human to look at it.",
      "Someone has to decide, per event, whether to replay or discard, which is real operational work.",
    ],
    sources: [{ label: "mizan docs/decisions.md", href: `${GH}/mizan/blob/main/docs/decisions.md` }],
    concepts: ["idempotency", "queue", "worker"],
  },
  {
    id: "sanad-fusion",
    project: "Sanad",
    repo: `${GH}/sanad`,
    title: "Two retrievers, fused by reciprocal rank fusion",
    question:
      "A support agent asks the knowledge base a question in Egyptian Arabic. One retriever matches words, the other matches meaning. Each misses cases the other catches.",
    choice: [
      "Two independent passes run over the same published chunks. The lexical pass is tf-idf on SQLite and a MySQL FULLTEXT index in production. The vector pass is cosine over 384 dimensional embeddings.",
      "The two ranked lists are combined with reciprocal rank fusion: each document scores 1 over 60 plus its rank in each list, and the scores are added. Ranks are comparable across two searches whose scores are not.",
      "After fusion, a weighted blend scores the result with lexical evidence above vector evidence. The vector side keeps its absolute cosine rather than normalising against the best hit, which is what lets a minimum score reject a question that shares nothing with the knowledge base instead of promoting the least bad chunk.",
    ],
    alternatives: [
      {
        name: "Vector only",
        why: "Handles paraphrase, which Arabic needs. It also happily returns the least bad passage for a question the knowledge base cannot answer, and it is expensive to re-embed when articles change.",
      },
      {
        name: "Lexical only",
        why: "Exact, cheap and explainable. It scores zero when the customer uses a different word for the same thing, which in Arabic dialect is most of the time.",
      },
      {
        name: "Add the two scores directly",
        why: "A tf-idf weight and a cosine are different scales with different ranges. Adding them lets whichever happens to be larger decide the order.",
      },
    ],
    cost: [
      "Two indexes to keep in sync with every article edit, inside one transaction.",
      "Two engines behave differently: tf-idf on SQLite, FULLTEXT on MySQL. That is why CI runs the retrieval evaluation again on MySQL instead of trusting the SQLite run.",
    ],
    sources: [
      { label: "sanad README, retrieval", href: `${GH}/sanad#retrieval` },
      { label: "sanad README, the evaluation", href: `${GH}/sanad#retrieval-numbers` },
    ],
    concepts: ["rrf", "lexical-search", "vector-search", "embedding", "full-text-search"],
  },
  {
    id: "sanad-citation-ceiling",
    project: "Sanad",
    repo: `${GH}/sanad`,
    title: "Citation precision reads 0.33, and that is the metric's ceiling",
    question:
      "The retrieval numbers have to be honest enough to survive an interviewer reading them carefully. One of them looks bad.",
    choice: [
      "All three numbers are published: recall@5 0.9615, MRR 0.8942, citation precision@3 0.3333.",
      "The README explains the third one instead of dressing it up. Each of the 26 golden questions names exactly one correct article, so a top three list can contain at most one relevant hit. A retriever that puts the right article first every single time still scores 0.33.",
      "MRR is named as the honest measure of ranking quality here, because it looks at the position of the first correct hit.",
    ],
    alternatives: [
      {
        name: "Quote only recall and MRR",
        why: "Flattering, and it hides a number a reviewer will find in the evaluation output anyway.",
      },
      {
        name: "Rewrite the golden set with several right articles per question",
        why: "The real fix, and it changes what the number means. It is listed as the next step rather than done, because 26 hand written questions with one answer each is what exists.",
      },
    ],
    cost: [
      "The project ships a headline number that looks weak at a glance.",
      "The explanation has to be repeated wherever the number appears, or it will be quoted without it.",
    ],
    sources: [{ label: "sanad README, retrieval numbers", href: `${GH}/sanad#retrieval-numbers` }],
    honest:
      "A metric measured on 26 questions written by the person who wrote the 14 articles will flatter the retriever. That limit is not measured here, and no number in the README covers it.",
    concepts: ["retrieval-metrics", "rrf"],
  },
  {
    id: "sanad-arabic",
    project: "Sanad",
    repo: `${GH}/sanad`,
    title: "Arabic is normalised before either retriever runs",
    question:
      "The same Arabic word arrives spelled several ways. A customer writes it one way and the article uses another, and a word matcher sees two unrelated strings.",
    choice: [
      "Normalisation runs before both passes, so both see the same text. Tashkeel and tatweel are stripped. Alef and hamza forms are folded together, and so are teh marbuta and alef maksura. Arabic-Indic digits become ASCII digits.",
      "Then a deliberately light stemmer strips the definite article and common possessive and plural suffixes. Light is the point: aggressive stemming in Arabic over-collapses words that mean different things.",
    ],
    alternatives: [
      {
        name: "Stem aggressively with a full Arabic stemmer",
        why: "Higher match rate, and it merges words that should stay apart, which produces confident wrong answers.",
      },
      {
        name: "No normalisation, and rely on the embeddings",
        why: "The vector side can partly cope. The lexical side then contributes noise, and the fusion gives that noise real weight.",
      },
    ],
    cost: [
      "Two words that are genuinely different can now match. That is a recall gain bought with precision.",
      "The rules are specific to Arabic, so the same code does nothing for another language.",
    ],
    sources: [{ label: "sanad README, retrieval", href: `${GH}/sanad#retrieval` }],
    concepts: ["lexical-search", "full-text-search"],
  },
  {
    id: "accessdesk-audit-chain",
    project: "AccessDesk",
    repo: `${GH}/AccessDesk`,
    title: "One linear audit chain, sealed inside the transaction",
    question:
      "The product's claim is that a company can prove who approved what. A log that can be quietly edited does not prove anything.",
    choice: [
      "Every governance change writes its audit row inside the same transaction, chained to the previous row by a SHA-256 hash. There is no state that exists without its record.",
      "A linear chain means writes cannot interleave. The writer takes a lease on shared state in Redis and holds it until the transaction commits, so two API instances produce one chain, not two.",
      "A read only endpoint walks the chain and reports the first row where the hash no longer matches.",
    ],
    alternatives: [
      {
        name: "A plain append only table",
        why: "Simpler and faster. Anyone with write access can edit a row and nothing notices, which is the case the feature exists for.",
      },
      {
        name: "Per row signatures",
        why: "Detects edits to each row without serialising writes. It does not detect a deleted row, and a chain does.",
      },
    ],
    cost: [
      "Governance writes are serialised across the whole deployment for the length of a transaction.",
      "A process that is alive but stuck holds the lease and blocks every other writer. There is no fencing token, so nothing breaks that deadlock automatically.",
      "Nothing outside the database anchors the chain. Someone with database access can rebuild it from the start and verification will report it as valid. The repo names this as the top remaining debt.",
    ],
    sources: [
      { label: "AccessDesk docs/DECISION_SUMMARY.md", href: `${GH}/AccessDesk/blob/main/docs/DECISION_SUMMARY.md` },
      { label: "AccessDesk docs/ENGINEERING_OVERVIEW.md", href: `${GH}/AccessDesk/blob/main/docs/ENGINEERING_OVERVIEW.md` },
    ],
    concepts: ["hash-chain", "transaction", "audit-log", "cache"],
  },
  {
    id: "accessdesk-outbox",
    project: "AccessDesk",
    repo: `${GH}/AccessDesk`,
    title: "The outbox is the only path to a side effect",
    question:
      "A grant is approved, an email must go out, and a downstream system must be told. If the process dies between the commit and the send, the grant exists and nobody was told.",
    choice: [
      "Notifications and provisioning are rows in the same transaction as the governance change. Either the change and its messages both commit, or neither does.",
      "A background processor claims rows with a lease, delivers them with retries and backoff, dead letters after five attempts, and records a receipt. Replay of a dead letter goes through an audited endpoint.",
      "Nothing is dispatched from memory after a commit, so there is no window where a message can be lost.",
    ],
    alternatives: [
      {
        name: "Send after the commit, in the request",
        why: "Simplest, and it loses messages exactly when the system is under stress, which is when the messages matter.",
      },
      {
        name: "A separate message broker",
        why: "More capable. It also needs its own deployment, its own failure modes and its own exactly once story, which is more moving parts than one table and one worker.",
      },
    ],
    cost: [
      "Delivery capacity is the web tier's spare time: 20 messages per five second poll per instance, about 345,600 a day, shared with request handling.",
      "The queue worker has to be running, and when it is not, the site looks healthy and nothing is delivered.",
    ],
    sources: [
      { label: "AccessDesk docs/OUTBOX.md", href: `${GH}/AccessDesk/blob/main/docs/OUTBOX.md` },
      { label: "AccessDesk docs/DECISION_SUMMARY.md", href: `${GH}/AccessDesk/blob/main/docs/DECISION_SUMMARY.md` },
    ],
    concepts: ["outbox", "idempotency", "worker", "transaction"],
  },
  {
    id: "accessdesk-rowversion",
    project: "AccessDesk",
    repo: `${GH}/AccessDesk`,
    title: "Concurrency is settled by the database, not by locks",
    question:
      "Two approvers open the same request and both click approve at the same moment.",
    choice: [
      "The request row carries a SQL Server rowversion. Each write sends the version it read. If the row has moved on, the write fails the version check instead of overwriting.",
      "The result is one commit and one HTTP 409, with no partial state and no lock held while a person thinks.",
    ],
    alternatives: [
      {
        name: "A pessimistic lock on the row",
        why: "Also correct. It holds a database lock for as long as the approval screen is open, which turns a slow human into a database problem.",
      },
      {
        name: "Last write wins",
        why: "No errors to handle. It also means one approval can silently erase another, in a product whose subject is who approved what.",
      },
    ],
    cost: [
      "Every caller has to handle the 409 sensibly.",
      "The guarantee depends on the provider honouring rowversion. It is proven against SQL Server in CI, and silently not proven by a test run without one, which the repo says plainly.",
    ],
    sources: [
      { label: "AccessDesk docs/DECISION_SUMMARY.md", href: `${GH}/AccessDesk/blob/main/docs/DECISION_SUMMARY.md` },
    ],
    concepts: ["optimistic-concurrency", "transaction", "integration-test"],
  },
  {
    id: "accessdesk-reconciler",
    project: "AccessDesk",
    repo: `${GH}/AccessDesk`,
    title: "Provisioning reads back every write, and the reconciler never writes",
    question:
      "Access changes are pushed into other systems over SCIM. A target can answer 200 and apply nothing.",
    choice: [
      "After each call, the worker reads back what the target now holds and links the identity. A 200 that changed nothing is recorded as it reported.",
      "A reconciler compares intended state with actual state and reports the difference. It does not correct it.",
    ],
    alternatives: [
      {
        name: "Trust the status code",
        why: "Fast, and it means the record says the change was applied when it was not. The next audit finds the gap instead of this system.",
      },
      {
        name: "Let the reconciler fix drift automatically",
        why: "Self healing, and it destroys the evidence of how the two systems disagree. The drift is the finding.",
      },
    ],
    cost: [
      "An extra round trip per write.",
      "Every real divergence needs a human, so the report is a work queue rather than a dashboard.",
    ],
    sources: [
      { label: "AccessDesk docs/DECISION_SUMMARY.md", href: `${GH}/AccessDesk/blob/main/docs/DECISION_SUMMARY.md` },
    ],
    concepts: ["idempotency", "worker", "audit-log"],
  },
  {
    id: "retail-forecast-backtest",
    project: "Online Retail Analytics",
    repo: `${GH}/online-retail-analytics`,
    title: "The forecast is the model that won a backtest, and it is the boring one",
    question:
      "The executive page needs a monthly revenue forecast with an interval. The series is 25 monthly points, and the last one covers nine days.",
    choice: [
      "Every candidate is scored the same way: a rolling origin backtest, expanding window, one step per month, horizons one to three, no model scored on a month it was fitted on. That is 33 origin and horizon pairs per model.",
      "Seasonal naive won. Next month is the same month last year, fitted on the 24 complete months, published with an 80 percent band built from its own backtest errors at each horizon and truncated at zero.",
    ],
    alternatives: [
      {
        name: "SARIMAX(1,1,1)(1,0,1,12)",
        why: "The previous repository shipped it, and on this series its interval for March 2012 reached a lower bound of minus GBP 248,017. A negative lower bound on revenue is not a wide interval, it is a broken one. Its old holdout figures of 13.8 and 15.5 percent do not reproduce on the shipped specification.",
      },
      {
        name: "Pick the model that is best in general",
        why: "There is no such model. The question is which of these has the smallest error on months it has not seen, measured the same way for all of them.",
      },
    ],
    cost: [
      "The published forecast is the least impressive model in the file, and it has to be defended every time someone reads it.",
      "Seasonal naive cannot react to a change in trend. It is right because this series is dominated by seasonality, which is a fact about the data, not about the method.",
    ],
    sources: [
      { label: "online-retail-analytics docs/adr/0003", href: `${GH}/online-retail-analytics/blob/main/docs/adr/0003-forecast-model-choice.md` },
      { label: "online-retail-analytics README, forecasting", href: `${GH}/online-retail-analytics#revenue-forecasting-the-model-that-won-the-backtest` },
    ],
    concepts: ["retrieval-metrics", "hyperparameter"],
  },
  {
    id: "tinylm-hand-backward",
    project: "tinylm-numpy",
    repo: `${GH}/tinylm-numpy`,
    title: "Every layer's backward pass is written by hand, then checked numerically",
    question:
      "A transformer written from scratch is only worth reading if the maths in it is actually the maths. An autograd library would hide the part being demonstrated.",
    choice: [
      "The NumPy model differentiates every layer by hand: softmax cross entropy, layer normalisation, attention, GELU, the residual adds, and the embeddings. Weight tying means one matrix receives two gradient paths, which is the kind of detail that silently breaks a from scratch implementation.",
      "A gradient check then perturbs every parameter entry by plus and minus epsilon, compares the central difference with the analytic gradient, and reports the worst relative and absolute error. On the reference configuration it covers 4,668 entries, every entry of every tensor, and none fail.",
    ],
    alternatives: [
      {
        name: "Use PyTorch autograd throughout",
        why: "Shorter, and the repo still ships a PyTorch path for runs the hand written version cannot afford. It proves the model trains, not that the gradients are understood.",
      },
      {
        name: "Trust the loss curve",
        why: "A loss that falls is compatible with a wrong gradient. Dropping either correction term in the layer norm backward still trains, badly, which is exactly what a numerical check catches and a loss curve does not.",
      },
    ],
    cost: [
      "Every layer is code that can be wrong in a way the forward pass will not reveal.",
      "The check itself has two limits, both stated in the README: it compares against the finite difference of the function the code actually computes, so it cannot catch a forward pass bug that the backward pass faithfully reproduces, and entries whose true gradient is near zero have to be judged by absolute error instead of relative error.",
    ],
    sources: [
      { label: "tinylm-numpy README, the backward pass", href: `${GH}/tinylm-numpy#the-backward-pass` },
      { label: "tinylm-numpy README, what the gradient check proves", href: `${GH}/tinylm-numpy#what-the-gradient-check-proves` },
    ],
    concepts: ["unit-test", "hyperparameter"],
  },
];

export function findDecision(id: string): Decision | undefined {
  return decisions.find((d) => d.id === id);
}
