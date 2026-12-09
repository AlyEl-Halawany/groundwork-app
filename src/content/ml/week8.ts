import type { Unit } from "../types";

const C3 =
  "https://www.coursera.org/learn/unsupervised-learning-recommenders-reinforcement-learning";

const week8Base: Unit[] = [
  {
    id: "c3w1u1",
    title: "Learning with no labels",
    kicker: "Course 3, Week 1, Unit 1",
    minutes: 5,
    summary: "Every model so far was told the right answer. Unsupervised learning gets only the inputs, and has to find structure on its own.",
    covers: [
      "What unsupervised learning is, and what it is not",
      "Clustering as the first example",
      "Where clustering is used in practice",
      "Why there is no single right answer to check against",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Take the labels away and the problem changes shape. There is no correct output to compare against, so the model cannot be scored the way a classifier is scored.",
      },
      {
        kind: "analogy",
        text: "A box of unsorted photographs. Nobody tells you the categories. You spread them on the floor and start grouping: these are all the same person, these were all taken at night, these are all food. The grouping is useful even though no one handed you the answer key.",
      },
      {
        kind: "figure",
        fig: "sup-unsup",
        caption: "Left: labeled data, where each point arrives with its answer. Right: unlabeled data, where the only thing given is where the points sit.",
      },
      { kind: "h", text: "What it is for" },
      {
        kind: "p",
        text: "Clustering groups examples that resemble each other. That is useful for market segmentation, for finding related news articles, for grouping DNA samples, and for astronomy, where a survey produces far more objects than anyone can label.",
      },
      {
        kind: "p",
        text: "It is also a step inside other work. Grouping customers first, then fitting a separate model per group, can beat one model for everyone when the groups behave differently.",
      },
      {
        kind: "caveat",
        title: "There is no ground truth to appeal to",
        text: "A classifier's accuracy is a fact about the world: the label either matched or it did not. A clustering has no such check, because the labels were never given. Two reasonable people can look at the same groups and disagree about which one is right, and a clustering algorithm will always return K groups whether or not K groups exist in the data. Treat a clustering as a hypothesis about structure, not a discovery of it, and check that the groups mean something you can act on.",
      },
      {
        kind: "p",
        text: "The rest of this week covers the two workhorses of unsupervised learning: k-means for finding groups, and anomaly detection for finding the rare thing that does not belong to any group.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What distinguishes unsupervised learning from supervised learning?",
        options: [
          { id: "a", text: "The training data has no labels.", correct: true, why: "Only the inputs are given, so there is no target to compare predictions against." },
          { id: "b", text: "It uses no data at all.", correct: false, why: "It uses plenty of data, just without labels." },
          { id: "c", text: "It cannot be used for prediction of any kind.", correct: false, why: "It is used for grouping, compression and anomaly detection." },
          { id: "d", text: "It requires a neural network.", correct: false, why: "K-means is unsupervised and has no network in it." },
        ],
      },
      {
        id: "q2",
        prompt: "Why can a clustering not be scored the way a classifier is scored?",
        options: [
          { id: "a", text: "Because there are no labels to compare the groups against.", correct: true, why: "Without labels there is no accuracy to compute, which is why clustering is judged by usefulness and stability." },
          { id: "b", text: "Because clustering is always wrong.", correct: false, why: "It is often useful; it just cannot be graded against an answer key." },
          { id: "c", text: "Because the data has too many features.", correct: false, why: "Feature count is unrelated to the missing labels." },
          { id: "d", text: "Because the groups are numeric.", correct: false, why: "Groups can be of any type." },
        ],
      },
      {
        id: "q3",
        prompt: "Which task is a natural fit for clustering?",
        options: [
          { id: "a", text: "Grouping customers into segments for different marketing campaigns.", correct: true, why: "Nobody supplies the segments, so the algorithm finds them from behavior." },
          { id: "b", text: "Predicting tomorrow's temperature from today's readings.", correct: false, why: "That is regression with a known target." },
          { id: "c", text: "Deciding whether an email is spam.", correct: false, why: "Spam filtering is trained on labeled examples." },
          { id: "d", text: "Computing a cost function's gradient.", correct: false, why: "That is an optimization step, not a learning task." },
        ],
      },
      {
        id: "q4",
        prompt: "An algorithm is asked for 5 clusters and the data has no real grouping. What happens?",
        options: [
          { id: "a", text: "It returns 5 clusters anyway, because K is an input, not a finding.", correct: true, why: "This is why the number of groups needs its own justification." },
          { id: "b", text: "It returns zero clusters.", correct: false, why: "The algorithm produces exactly what it was asked for." },
          { id: "c", text: "It reports that the data is unclustered.", correct: false, why: "Standard k-means has no such output." },
          { id: "d", text: "It converts the problem to supervised learning.", correct: false, why: "Nothing about the setup changes." },
        ],
      },
      {
        id: "q5",
        prompt: "What is a sensible way to judge whether a clustering is useful?",
        options: [
          { id: "a", text: "Check that the groups correspond to something actionable, and that they are stable across reruns and similar data.", correct: true, why: "With no labels, usefulness and stability are the available evidence." },
          { id: "b", text: "Compare accuracy to a test set.", correct: false, why: "There is no labeled test set." },
          { id: "c", text: "Use the largest possible K.", correct: false, why: "More groups always fit the data more closely and mean less." },
          { id: "d", text: "Check that every group has the same size.", correct: false, why: "Real groups rarely have equal sizes." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w1u2",
    title: "How k-means works",
    kicker: "Course 3, Week 1, Unit 2",
    minutes: 6,
    summary: "Two steps, repeated: give every point to its nearest center, then move each center to the middle of its points.",
    covers: [
      "Centroids and the assignment they induce",
      "The two-step loop, in order",
      "What a full run looks like on real numbers",
      "Why the loop must settle",
    ],
    blocks: [
      {
        kind: "lead",
        text: "K-means needs one number from you, K, the number of groups. Everything else it works out by alternating two simple steps.",
      },
      {
        kind: "analogy",
        text: "Placing K flagpoles on a field where people are standing. First every person walks to the nearest flagpole. Then each flagpole is moved to the middle of the people standing around it. Repeat until nobody wants to move.",
      },
      {
        kind: "steps",
        items: [
          { label: "Place", text: "Pick K points as the initial centers, called centroids." },
          { label: "Assign", text: "Give every training example to the centroid nearest to it." },
          { label: "Move", text: "Move each centroid to the average of the examples assigned to it." },
          { label: "Repeat", text: "Alternate assign and move until the assignments stop changing." },
        ],
      },
      {
        kind: "figure",
        fig: "kmeans-steps",
        caption: "Random centroids, then every point joins its nearest one, then each centroid moves to the middle of its points. The third panel is where the second round of assignment begins.",
      },
      {
        kind: "example",
        title: "Two clusters in one dimension",
        steps: [
          "Points: 2, 4, 9, 11. K is 2, and the initial centroids are the points 2 and 9.",
          "Assign: 2 goes to 2, 4 goes to 2 (distance 2 against 5), 9 goes to 9, 11 goes to 9 (distance 2 against 9).",
          "Move: the first centroid becomes the mean of 2 and 4, which is 3. The second becomes the mean of 9 and 11, which is 10.",
          "Assign again: 2 and 4 are nearer 3, and 9 and 11 are nearer 10. Nothing changes, so the loop stops.",
        ],
        result: "Final groups are {2, 4} and {9, 11}, with centroids at 3 and 10.",
      },
      {
        kind: "p",
        text: "The cost of that answer is the average squared distance from each point to its centroid: four points at distance 1 each, squared and averaged, gives 1.0. A lower number means tighter groups.",
      },
      { kind: "h", text: "Why it settles" },
      {
        kind: "p",
        text: "Each step can only improve or leave unchanged the total squared distance. Assignment picks the nearest centroid for every point, which is the best it can do given the centroids. Moving picks the mean, which is the best position given the assignments.",
      },
      {
        kind: "caveat",
        title: "Settling is not the same as solving",
        text: "K-means converges to a local minimum, not the best possible grouping. Two runs with different starting centroids can end with different clusters, and one can be clearly worse than the other. The fix is not a better stopping rule, it is starting over from several random initializations and keeping the best result, which the next unit covers.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What are the two repeating steps of k-means?",
        options: [
          { id: "a", text: "Assign each point to the nearest centroid, then move each centroid to the mean of its points.", correct: true, why: "Those two steps alternate until assignments stop changing." },
          { id: "b", text: "Compute a gradient, then update weights.", correct: false, why: "There are no weights and no gradient step." },
          { id: "c", text: "Split each cluster in half, then merge similar ones.", correct: false, why: "That is a different family of methods." },
          { id: "d", text: "Compute entropy, then split on it.", correct: false, why: "That is a decision tree." },
        ],
      },
      {
        id: "q2",
        prompt: "Points 2, 4, 9, 11 with centroids at 3 and 10. Which point is assigned to the first centroid?",
        options: [
          { id: "a", text: "2 and 4, since both are nearer 3 than 10.", correct: true, why: "Distance decides, and 3 is closer to both." },
          { id: "b", text: "Only 2.", correct: false, why: "4 is at distance 1 from 3 and distance 6 from 10." },
          { id: "c", text: "9 and 11.", correct: false, why: "Both are nearer 10." },
          { id: "d", text: "All four, since they are one group.", correct: false, why: "Assignment is per point, to the nearest centroid." },
        ],
      },
      {
        id: "q3",
        prompt: "After assignment, how is a centroid's new position computed?",
        options: [
          { id: "a", text: "The mean of the points assigned to it.", correct: true, why: "The mean minimizes the sum of squared distances to those points." },
          { id: "b", text: "The median of the points.", correct: false, why: "The median minimizes absolute distance, which is a different objective." },
          { id: "c", text: "The nearest training point.", correct: false, why: "That is an initialization choice, not an update." },
          { id: "d", text: "It does not move.", correct: false, why: "Centroids move at every iteration until the loop stops." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does k-means always terminate?",
        options: [
          { id: "a", text: "Each step can only lower the total squared distance or leave it unchanged, and there are finitely many assignments.", correct: true, why: "A non-increasing objective over a finite set of states must settle." },
          { id: "b", text: "Because the learning rate decays to zero.", correct: false, why: "There is no learning rate." },
          { id: "c", text: "Because it runs for a fixed number of iterations by design.", correct: false, why: "The iteration count is a safety cap, not the reason it settles." },
          { id: "d", text: "Because the centroids are chosen at random and then frozen.", correct: false, why: "They move every iteration." },
        ],
      },
      {
        id: "q5",
        prompt: "Two runs of k-means on the same data give different clusters. What explains that?",
        options: [
          { id: "a", text: "Different initial centroids lead to different local minima.", correct: true, why: "K-means is not guaranteed to find the global best grouping." },
          { id: "b", text: "The algorithm is randomized after the first step.", correct: false, why: "Only the initialization is random." },
          { id: "c", text: "The data changed between runs.", correct: false, why: "The data is the same, which is what makes the difference notable." },
          { id: "d", text: "K-means has no defined output.", correct: false, why: "It has a well defined output for each initialization." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w1u3",
    title: "The cost k-means is minimizing",
    kicker: "Course 3, Week 1, Unit 3",
    minutes: 5,
    summary: "Name the number the loop is quietly shrinking, and both steps stop looking arbitrary.",
    covers: [
      "The distortion cost function",
      "Why assignment is a minimization of it",
      "Why the mean is the minimizing position",
      "What that framing buys you",
    ],
    blocks: [
      {
        kind: "lead",
        text: "K-means has a cost function even though it never computes a gradient. Writing it down explains why the two steps are exactly the right two steps.",
      },
      {
        kind: "analogy",
        text: "A score for a seating plan at a wedding. Every guest has a seat, and the plan is better when nobody is far from their table. Move one guest and the score changes; move everyone and it changes a lot.",
      },
      {
        kind: "formula",
        text: "J = (1/m) * sum over i of || x_i - mu_c(i) ||^2",
        caption: "m examples, each assigned to a centroid mu_c(i); the cost is the average squared distance to that centroid.",
      },
      {
        kind: "p",
        text: "This is called the distortion. It is zero only when every point sits exactly on its centroid, and it grows as the groups get looser.",
      },
      { kind: "h", text: "The two steps, restated" },
      {
        kind: "list",
        items: [
          "Assign: hold the centroids fixed and choose each point's cluster to minimize its squared distance. The nearest centroid is that choice.",
          "Move: hold the assignments fixed and choose each centroid's position to minimize the sum of squared distances to its points. That position is the mean.",
        ],
      },
      {
        kind: "p",
        text: "Each step minimizes J over one set of variables while the other is frozen. Alternating between them is coordinate descent, and that is why J can only fall.",
      },
      {
        kind: "example",
        title: "Computing the distortion",
        steps: [
          "Groups {2, 4} with centroid 3, and {9, 11} with centroid 10.",
          "Squared distances: (2-3)^2 = 1, (4-3)^2 = 1, (9-10)^2 = 1, (11-10)^2 = 1.",
          "Sum is 4, and dividing by the 4 examples gives J = 1.",
          "If the groups were {2, 9} with centroid 5.5 and {4, 11} with centroid 7.5, J would be 9.25, so the first grouping is better.",
        ],
        result: "J is a single number that ranks any grouping of the data against any other.",
      },
      {
        kind: "caveat",
        title: "The mean is only right for squared distance",
        text: "The claim that the centroid is the mean depends on the objective being squared Euclidean distance. Switch to absolute distance and the minimizing position becomes the median, which is the basis of k-medians. Switch to a distance suited to categories and the mean is not even defined. The algorithm is a loop of two minimizations, and each minimization follows from the cost you chose.",
      },
      {
        kind: "p",
        text: "Having J also gives a way to compare two runs, and a way to think about K, which is where the next unit goes.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does the distortion measure?",
        options: [
          { id: "a", text: "The average squared distance from each example to its assigned centroid.", correct: true, why: "That is the cost k-means reduces at every step." },
          { id: "b", text: "The number of clusters.", correct: false, why: "K is an input." },
          { id: "c", text: "The distance between centroids.", correct: false, why: "The cost is measured from points, not between centroids." },
          { id: "d", text: "The accuracy against labels.", correct: false, why: "There are no labels." },
        ],
      },
      {
        id: "q2",
        prompt: "Why is the mean the right new position for a centroid?",
        options: [
          { id: "a", text: "Because it minimizes the sum of squared distances to the assigned points.", correct: true, why: "The mean is the minimizer of squared error, which is the objective in use." },
          { id: "b", text: "Because it is the most common value.", correct: false, why: "That is the mode." },
          { id: "c", text: "Because it minimizes the maximum distance.", correct: false, why: "That would be a center of the bounding region, a different objective." },
          { id: "d", text: "Because it was chosen at random.", correct: false, why: "Only the initialization is random." },
        ],
      },
      {
        id: "q3",
        prompt: "Four points each at squared distance 1 from their centroid. What is J?",
        options: [
          { id: "a", text: "1", correct: true, why: "The sum is 4 and there are 4 examples, so the average is 1." },
          { id: "b", text: "4", correct: false, why: "That is the sum before dividing by m." },
          { id: "c", text: "0.25", correct: false, why: "That would be the average if the sum were 1." },
          { id: "d", text: "0", correct: false, why: "Zero requires every point exactly on its centroid." },
        ],
      },
      {
        id: "q4",
        prompt: "If the distance measure were absolute rather than squared, what would replace the mean?",
        options: [
          { id: "a", text: "The median.", correct: true, why: "The median minimizes the sum of absolute distances, which is the basis of k-medians." },
          { id: "b", text: "The mean, unchanged.", correct: false, why: "The mean minimizes squared error, not absolute error." },
          { id: "c", text: "The mode.", correct: false, why: "The mode is for categorical data." },
          { id: "d", text: "The largest point.", correct: false, why: "That is not a minimizer of any standard spread." },
        ],
      },
      {
        id: "q5",
        prompt: "Why can the distortion never increase during a run?",
        options: [
          { id: "a", text: "Because each step minimizes it with the other variables held fixed.", correct: true, why: "Alternating minimizations can only lower or hold the objective." },
          { id: "b", text: "Because K is fixed.", correct: false, why: "Fixed K does not by itself prevent increases." },
          { id: "c", text: "Because the data is normalized first.", correct: false, why: "Normalization is not part of the algorithm." },
          { id: "d", text: "Because the centroids are recomputed from scratch.", correct: false, why: "They are updated, not regenerated." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

const week8bExtra: Unit[] = [
  {
    id: "c3w1u4",
    title: "Choosing K, and starting well",
    kicker: "Course 3, Week 1, Unit 4",
    minutes: 5,
    summary: "The two decisions k-means does not make for you: where the centroids start, and how many there should be.",
    covers: [
      "Random initialization and its trap",
      "Restarts, and how many are worth doing",
      "The elbow method for K",
      "When the elbow is not there, and what to do",
    ],
    blocks: [
      {
        kind: "lead",
        text: "K-means can land in a bad answer purely because of where it started. Both problems in this unit are about choices the loop cannot fix from the inside.",
      },
      {
        kind: "analogy",
        text: "Dropping K tent pegs on a field at random. Sometimes they land badly and the camp divides along the wrong line. Dropping them again a few times and keeping the best arrangement is cheaper than trying to reason about the first one.",
      },
      { kind: "h", text: "Initialization" },
      {
        kind: "p",
        text: "The standard rule is to pick K distinct training examples at random and use them as the starting centroids. That requires K to be less than the number of examples.",
      },
      {
        kind: "p",
        text: "One run can end badly: two centroids can start in the same group, and one real group can end up split between two centroids while two true groups share one.",
      },
      {
        kind: "steps",
        items: [
          { label: "Repeat", text: "Run k-means from a fresh random initialization, typically 50 to 1000 times." },
          { label: "Score", text: "Compute the distortion J for each run." },
          { label: "Keep", text: "Take the run with the lowest J, and use its centroids and assignments." },
        ],
      },
      {
        kind: "p",
        text: "With small K, many restarts are cheap and worth it. With large K, a single run is usually close to the best available, so fewer restarts are needed.",
      },
      { kind: "h", text: "Choosing K" },
      {
        kind: "p",
        text: "The distortion always falls as K rises, and reaches zero when every point has its own centroid, so it cannot choose K by itself.",
      },
      {
        kind: "p",
        text: "The elbow method plots J against K and looks for the point where the curve stops falling quickly and starts falling slowly. Past that point, each extra cluster buys very little.",
      },
      {
        kind: "example",
        title: "Reading an elbow plot",
        steps: [
          "J for K from 1 to 5 comes out as 90, 30, 12, 10.5 and 9.8.",
          "The drop from 1 to 2 is 60, from 2 to 3 it is 18, and after that the drops are 1.5 and 0.7.",
          "The bend is at K = 3, where the curve turns from steep to flat.",
          "K = 3 is the candidate to take forward, and it still has to be justified by what the groups mean.",
        ],
        result: "The method gives a candidate, not an answer. An elbow is a shape in a plot, not evidence that three groups exist.",
      },
      {
        kind: "caveat",
        title: "Often there is no elbow",
        text: "Real data frequently produces a smooth curve with no clear bend, and the method then gives no answer at all. That is not a failure of the arithmetic; it means the data does not have an obvious number of groups. The practical fallback is to choose K by what the clusters are for. If the groups feed a downstream decision, such as three sizes of a product or five marketing segments a team can act on, K comes from that requirement. Reporting several K values and describing what changes between them is more honest than naming one as correct.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "How are centroids initialized in standard k-means?",
        options: [
          { id: "a", text: "By choosing K distinct training examples at random.", correct: true, why: "Random examples are the usual start, which is why restarts matter." },
          { id: "b", text: "All at the mean of the data.", correct: false, why: "Identical starting points cannot separate into different clusters." },
          { id: "c", text: "At the origin.", correct: false, why: "The origin may be far outside the data and gives poor starts." },
          { id: "d", text: "By solving for them exactly.", correct: false, why: "The exact solution is the intractable part." },
        ],
      },
      {
        id: "q2",
        prompt: "Why run k-means more than once?",
        options: [
          { id: "a", text: "Different initializations reach different local minima, and the lowest distortion is the better answer.", correct: true, why: "Restarts are the remedy for a bad initialization." },
          { id: "b", text: "Because each run uses a different subset of the data.", correct: false, why: "The data is the same each time." },
          { id: "c", text: "Because the first run is always discarded.", correct: false, why: "All runs are compared and the best is kept." },
          { id: "d", text: "To average the centroids across runs.", correct: false, why: "You keep one run, not an average of them." },
        ],
      },
      {
        id: "q3",
        prompt: "What does the elbow method look at?",
        options: [
          { id: "a", text: "The distortion as a function of K, looking for where it stops falling quickly.", correct: true, why: "The bend is where extra clusters stop buying much." },
          { id: "b", text: "The number of examples in each cluster.", correct: false, why: "Cluster sizes alone do not indicate K." },
          { id: "c", text: "The distance between centroids.", correct: false, why: "That is not what the method plots." },
          { id: "d", text: "Accuracy on a test set.", correct: false, why: "There are no labels to score against." },
        ],
      },
      {
        id: "q4",
        prompt: "The distortion curve is smooth with no visible bend. What is the right move?",
        options: [
          { id: "a", text: "Choose K from what the clusters will be used for, and report how the groups change with K.", correct: true, why: "With no elbow, the purpose of the clustering decides, and showing several K values is honest." },
          { id: "b", text: "Choose the K at the lowest distortion.", correct: false, why: "That is always the largest K you allow." },
          { id: "c", text: "Choose K equal to the number of examples.", correct: false, why: "That makes every point its own cluster." },
          { id: "d", text: "Conclude that k-means cannot be applied.", correct: false, why: "It still applies; only the choice of K is underdetermined." },
        ],
      },
      {
        id: "q5",
        prompt: "Why can distortion never pick K on its own?",
        options: [
          { id: "a", text: "Because it decreases monotonically as K grows, hitting zero when K equals the number of examples.", correct: true, why: "A number that always improves with more clusters cannot trade off against them." },
          { id: "b", text: "Because it is undefined for K above 10.", correct: false, why: "It is defined for any K." },
          { id: "c", text: "Because it increases with K.", correct: false, why: "It falls, which is the problem." },
          { id: "d", text: "Because it depends on the initialization.", correct: false, why: "That makes it noisy, not monotone." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w1u5",
    title: "Anomaly detection: model what normal looks like",
    kicker: "Course 3, Week 1, Unit 5",
    minutes: 6,
    summary: "Fit a probability to the normal data. Anything new that the model finds very unlikely is an anomaly.",
    covers: [
      "The density estimation idea",
      "The Gaussian and its two parameters",
      "The full anomaly detection algorithm",
      "Why the method works with almost no positive examples",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Anomaly detection turns a hard question, is this an anomaly, into an easier one: how likely is this example under what normal looks like?",
      },
      {
        kind: "analogy",
        text: "A night watchman who knows the building. He cannot list every way a break-in might look, but he knows what the corridor sounds like at 3 AM, and anything that does not sound like that gets his attention.",
      },
      {
        kind: "p",
        text: "You have m examples of normal behavior, such as server measurements, and almost no examples of the bad kind. Fit a probability model p(x) to the normal data. A new example with very low p(x) is flagged.",
      },
      { kind: "h", text: "The Gaussian" },
      {
        kind: "formula",
        text: "p(x_j) = 1 / (sqrt(2*pi) * sigma_j) * exp( -(x_j - mu_j)^2 / (2 * sigma_j^2) )",
        caption: "One bell curve per feature, centered at the feature's mean with its spread.",
      },
      {
        kind: "p",
        text: "Two parameters per feature: mu is the mean and sigma squared is the variance, both computed from the training set. The curve peaks at mu and thins out as you move away, faster when sigma is small.",
      },
      {
        kind: "p",
        text: "Features are combined by multiplying their probabilities together. That treats them as independent given the class, which is an assumption, not a fact.",
      },
      {
        kind: "example",
        title: "A CPU load of 8 percent",
        steps: [
          "Training data for one server's CPU load has mean 5 and standard deviation 0.5.",
          "A normal reading of 5.5 sits one standard deviation out: z = 1, and the density is about 0.48.",
          "A reading of 8 sits six standard deviations out: z = 6, and the density is about 0.000000012.",
          "Multiplying in a second feature only pushes that number further down, so the example is flagged long before the arithmetic is finished.",
        ],
        result: "The output is a number to compare against a threshold, not a verdict. Choosing that threshold is the next unit.",
      },
      {
        kind: "caveat",
        title: "The independence assumption can hide a real anomaly",
        text: "Multiplying one-dimensional probabilities assumes the features do not move together. Consider two features that normally rise and fall together: a point with both high is unusual, but each value on its own can look ordinary, so the product stays high and the anomaly is missed. Two fixes are used in practice. Add features that capture the relationship, such as the ratio of the two, or replace the product of one-dimensional Gaussians with a single multivariate Gaussian that carries the correlations between features. Both are corrections to the model, not to the threshold.",
      },
      {
        kind: "p",
        text: "This is also why anomaly detection needs unlabeled or mostly-normal data to train on: the model is a description of ordinary behavior, and the anomalies are whatever falls outside it.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is trained in anomaly detection?",
        options: [
          { id: "a", text: "A probability model of the normal data.", correct: true, why: "New examples are scored by how likely they are under that model." },
          { id: "b", text: "A classifier separating anomalies from normal examples.", correct: false, why: "That would be supervised learning, and it needs labeled anomalies." },
          { id: "c", text: "A set of cluster centroids.", correct: false, why: "That is k-means." },
          { id: "d", text: "A reward function.", correct: false, why: "That belongs to reinforcement learning." },
        ],
      },
      {
        id: "q2",
        prompt: "Which two numbers describe a Gaussian for one feature?",
        options: [
          { id: "a", text: "The mean and the variance.", correct: true, why: "The mean sets the center and the variance sets the spread." },
          { id: "b", text: "The minimum and maximum.", correct: false, why: "Those describe the range, not the shape of the density." },
          { id: "c", text: "The median and the mode.", correct: false, why: "For a Gaussian those coincide with the mean, and the variance is still needed." },
          { id: "d", text: "The threshold and the learning rate.", correct: false, why: "Neither is a parameter of the distribution." },
        ],
      },
      {
        id: "q3",
        prompt: "A feature has mean 5 and standard deviation 0.5. How unusual is a value of 8?",
        options: [
          { id: "a", text: "Very: six standard deviations above the mean.", correct: true, why: "The distance is 3, and 3 divided by 0.5 is 6." },
          { id: "b", text: "Mildly: three standard deviations out.", correct: false, why: "That would be right if sigma were 1." },
          { id: "c", text: "Not at all: it is within one standard deviation.", correct: false, why: "One standard deviation above the mean is 5.5." },
          { id: "d", text: "Impossible to say without more features.", correct: false, why: "The per-feature density is computable on its own." },
        ],
      },
      {
        id: "q4",
        prompt: "How are per-feature probabilities combined?",
        options: [
          { id: "a", text: "Multiplied together, which assumes the features are independent.", correct: true, why: "The product is the joint density under that assumption." },
          { id: "b", text: "Averaged, which requires no assumption.", correct: false, why: "Averaging densities is not a valid joint density and hides how unusual a combination is." },
          { id: "c", text: "Added, then compared to K.", correct: false, why: "K belongs to k-means." },
          { id: "d", text: "Only the single most unusual feature is used.", correct: false, why: "That discards the rest of the evidence." },
        ],
      },
      {
        id: "q5",
        prompt: "Two features normally rise together. A point has both high, and neither is unusual alone. What goes wrong?",
        options: [
          { id: "a", text: "The independence assumption keeps p(x) high, so the anomaly is missed.", correct: true, why: "The relationship between features is invisible to a product of one-dimensional densities." },
          { id: "b", text: "The variance becomes negative.", correct: false, why: "Variance is computed per feature and stays valid." },
          { id: "c", text: "The mean shifts to the new point.", correct: false, why: "Training does not update on the test point." },
          { id: "d", text: "Nothing; the method handles correlation automatically.", correct: false, why: "The product form assumes it away." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w1u6",
    title: "Setting the threshold, and picking the tool",
    kicker: "Course 3, Week 1, Unit 6",
    minutes: 5,
    summary: "How low a probability counts as an anomaly, and the honest test for whether this method or a supervised classifier is the right one.",
    covers: [
      "Choosing epsilon on labeled examples",
      "Why F1 rather than accuracy",
      "When anomaly detection beats a supervised model",
      "The evaluation loop in full",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The model gives a probability. Somewhere there is a cutoff below which you call it an anomaly, and that cutoff is a decision with a cost on both sides.",
      },
      {
        kind: "analogy",
        text: "A smoke detector's sensitivity dial. Too sensitive and it screams at toast, so people disable it. Too dull and it misses a fire. The right setting depends on which mistake you can afford, and how often each happens.",
      },
      {
        kind: "p",
        text: "If you have a small labeled set with some known anomalies, choose epsilon on it. Fit the model on unlabeled or mostly-normal data, then try several values of epsilon and keep the one that scores best on the labeled examples.",
      },
      {
        kind: "p",
        text: "Score with F1, not accuracy. Anomalies are rare by definition, so predicting everything as normal can score 99 percent accuracy while catching nothing. F1 balances precision and recall, so it punishes both false alarms and misses.",
      },
      {
        kind: "steps",
        items: [
          { label: "Fit", text: "Fit mu and sigma on the training set of normal examples." },
          { label: "Score", text: "Compute p(x) for each example in the labeled set." },
          { label: "Tune", text: "Try a range of epsilon values and compute F1 for each, treating a low probability as a predicted anomaly." },
          { label: "Keep", text: "Use the epsilon with the best F1, then monitor the flag rate in production." },
        ],
      },
      { kind: "h", text: "Which tool fits the problem" },
      {
        kind: "table",
        head: ["Situation", "Better choice"],
        rows: [
          ["Very few known anomalies, many normal examples", "Anomaly detection"],
          ["Many labeled examples of each kind of anomaly", "Supervised classification"],
          ["Anomalies could be a kind never seen before", "Anomaly detection"],
          ["Fraud that evolves into new patterns", "Anomaly detection, refreshed often"],
        ],
      },
      {
        kind: "p",
        text: "The reason is that a supervised classifier learns what the known anomalies look like. It has no way to recognize a new kind, because that kind was never in its training data. A density model of normal behavior does not need to have seen the anomaly; it only needs the anomaly to look unlikely.",
      },
      {
        kind: "caveat",
        title: "The threshold is not the whole story",
        text: "A single epsilon across all traffic is a simplification. If one server, region or time of day is naturally noisier, a global cutoff either over-flags it or under-flags the quiet ones. Separate thresholds per segment, or normalizing each feature against its own segment's statistics, usually beats tuning one global number harder. It is also worth tracking the flag rate over time: a slow drift in what counts as normal will quietly make yesterday's threshold wrong today.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "How is epsilon usually chosen?",
        options: [
          { id: "a", text: "By trying several values on a labeled set and keeping the one with the best F1.", correct: true, why: "The labeled examples are the only evidence of which cutoff catches real anomalies without too many false alarms." },
          { id: "b", text: "It is set to the mean of the training probabilities.", correct: false, why: "That would flag about half of all traffic." },
          { id: "c", text: "It is always 0.5.", correct: false, why: "Probabilities with many features are tiny, so 0.5 flags nothing." },
          { id: "d", text: "By gradient descent.", correct: false, why: "Epsilon is not a trained parameter." },
        ],
      },
      {
        id: "q2",
        prompt: "Why is accuracy a bad score here?",
        options: [
          { id: "a", text: "Because anomalies are rare, so predicting all normal scores very high while catching nothing.", correct: true, why: "With skewed classes, accuracy hides total failure, which is why F1 is used." },
          { id: "b", text: "Because accuracy cannot be computed on binary labels.", correct: false, why: "It can, and that is exactly the trap." },
          { id: "c", text: "Because F1 is easier to compute.", correct: false, why: "The reason is what the metric rewards, not effort." },
          { id: "d", text: "Because the labels are continuous.", correct: false, why: "Anomaly labels are binary." },
        ],
      },
      {
        id: "q3",
        prompt: "You have 10,000 labeled fraud cases and 2 million normal transactions. Which approach is the better fit?",
        options: [
          { id: "a", text: "Supervised classification, since there are plenty of labeled examples of the thing you are detecting.", correct: true, why: "With many labeled positives, a supervised model can learn their patterns directly." },
          { id: "b", text: "Anomaly detection, because fraud is rare.", correct: false, why: "Rarity is not the deciding factor; labeled examples are." },
          { id: "c", text: "K-means with K equal to 2.", correct: false, why: "That ignores the labels entirely." },
          { id: "d", text: "Neither; the data is too imbalanced.", correct: false, why: "Imbalance is manageable, and 10,000 positives is a lot of signal." },
        ],
      },
      {
        id: "q4",
        prompt: "Why can anomaly detection catch a kind of attack it has never seen?",
        options: [
          { id: "a", text: "Because it models normal behavior, and the new attack is unlikely under that model.", correct: true, why: "It does not need examples of the anomaly, only a description of normal." },
          { id: "b", text: "Because it trains on labeled attacks.", correct: false, why: "It trains on normal data." },
          { id: "c", text: "Because it uses more features.", correct: false, why: "Feature count is not the mechanism." },
          { id: "d", text: "Because it retrains on every request.", correct: false, why: "Retraining cadence is a separate choice." },
        ],
      },
      {
        id: "q5",
        prompt: "What is a real limitation of one global epsilon?",
        options: [
          { id: "a", text: "Segments with naturally noisier behavior get over-flagged, and quiet ones get under-flagged.", correct: true, why: "A single cutoff cannot fit groups whose normal behavior differs." },
          { id: "b", text: "It makes training slower.", correct: false, why: "Epsilon is chosen after training." },
          { id: "c", text: "It changes the fitted means.", correct: false, why: "The fitted parameters do not depend on epsilon." },
          { id: "d", text: "It makes F1 undefined.", correct: false, why: "F1 is computed for whatever predictions the cutoff produces." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

export const week8: Unit[] = [...week8Base, ...week8bExtra];
