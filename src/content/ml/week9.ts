import type { Unit } from "../types";

const C3 =
  "https://www.coursera.org/learn/unsupervised-learning-recommenders-reinforcement-learning";

const week9Base: Unit[] = [
  {
    id: "c3w2u1",
    title: "The recommendation problem",
    kicker: "Course 3, Week 2, Unit 1",
    minutes: 5,
    summary: "A table of users against items, almost entirely empty. The job is to fill in the blanks well enough to be useful.",
    covers: [
      "The ratings table, and why it is mostly empty",
      "Two ways to fill a blank: from other people, or from features",
      "What makes a recommendation good",
      "The vocabulary this week uses",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Every streaming service, shop and app store has the same table: users down the side, items across the top, and a rating in some of the cells. Most cells are empty.",
      },
      {
        kind: "figure",
        fig: "ratings-matrix",
        caption: "Four users and four items. Only a few cells hold a rating. The question is what belongs in the rest.",
      },
      {
        kind: "analogy",
        text: "A shelf of books and a group of readers. You know what a few of them thought of a few books. To guess what someone would make of a book they have not read, you can look for readers with similar taste, or you can look at what the book is about.",
      },
      { kind: "h", text: "Two families of method" },
      {
        kind: "list",
        items: [
          "Collaborative filtering uses the ratings alone. People who agreed in the past will probably agree about something new.",
          "Content-based filtering uses features of the user and features of the item, and learns how well they match.",
        ],
      },
      {
        kind: "p",
        text: "Collaborative filtering needs no description of the film and no profile of the person, which is why it works in any domain that has ratings. Content-based filtering needs features, which costs work and buys something back.",
      },
      {
        kind: "p",
        text: "The running example this week is films, users, and ratings from 0 to 5 stars. The notation is r(i, j) for whether user j rated item i, and y(i, j) for the rating itself.",
      },
      {
        kind: "caveat",
        title: "A rating is not the goal",
        text: "Predicting the missing star is a stand-in for what the product actually wants, which is that the person finds something worth watching. The two can pull apart: the highest predicted rating often belongs to something the user already knows they like. Recommenders are usually judged by the short list shown at the top, not by the average error over every empty cell. This week builds the model, but keep the difference in mind, because it comes back in the last unit.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does a ratings table hold?",
        options: [
          { id: "a", text: "Users on one axis, items on the other, and a rating in the cells that were rated.", correct: true, why: "The empty majority of cells is what the model has to fill." },
          { id: "b", text: "Features of items only.", correct: false, why: "That is a table of item features, not of ratings." },
          { id: "c", text: "The model's weights.", correct: false, why: "Weights are learned, not observed." },
          { id: "d", text: "Cluster centroids.", correct: false, why: "That belongs to k-means." },
        ],
      },
      {
        id: "q2",
        prompt: "What does collaborative filtering use to make a prediction?",
        options: [
          { id: "a", text: "The pattern of ratings across users and items.", correct: true, why: "It needs no features at all, only who rated what." },
          { id: "b", text: "Only the item's description.", correct: false, why: "That is content-based filtering." },
          { id: "c", text: "Only the user's demographics.", correct: false, why: "That is content-based filtering too." },
          { id: "d", text: "The item's price.", correct: false, why: "One feature is not the collaborative signal." },
        ],
      },
      {
        id: "q3",
        prompt: "Why is a ratings table mostly empty?",
        options: [
          { id: "a", text: "Because each person rates only a tiny share of everything available.", correct: true, why: "That sparsity is the defining property of the problem." },
          { id: "b", text: "Because ratings are stored as numbers.", correct: false, why: "The type of the value makes no difference." },
          { id: "c", text: "Because items are added faster than people rate them.", correct: false, why: "That makes it worse, but the emptiness comes from each person rating few things." },
          { id: "d", text: "Because most ratings are zero.", correct: false, why: "A zero is a bad rating here. An empty cell means unknown, not bad." },
        ],
      },
      {
        id: "q4",
        prompt: "What is the difference between r(i, j) and y(i, j)?",
        options: [
          { id: "a", text: "r says whether user j rated item i. y is the rating itself.", correct: true, why: "The yes-or-no decides which cells enter the cost. The value is what gets fitted." },
          { id: "b", text: "They are the same thing.", correct: false, why: "One is a yes or no, the other is a number." },
          { id: "c", text: "r is the item index and y is the user index.", correct: false, why: "Both are indexed by i and j." },
          { id: "d", text: "r is the prediction and y is the error.", correct: false, why: "Neither of them is the prediction." },
        ],
      },
      {
        id: "q5",
        prompt: "Why is average error over all the empty cells a weak measure of a recommender?",
        options: [
          { id: "a", text: "Because the person only ever sees a short ranked list, so what matters is what sits at the top.", correct: true, why: "A model can have good average error and still put the wrong things first." },
          { id: "b", text: "Because error cannot be computed for a table.", correct: false, why: "It can be computed on the cells that were rated." },
          { id: "c", text: "Because ratings are not numbers.", correct: false, why: "They are numbers here." },
          { id: "d", text: "Because people rate things at random.", correct: false, why: "Ratings are far from random, which is what makes the problem solvable." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w2u2",
    title: "Collaborative filtering",
    kicker: "Course 3, Week 2, Unit 2",
    minutes: 6,
    summary: "Nobody writes down what an item is like. The ratings imply it, and the algorithm works out the item descriptions and the user tastes at the same time.",
    covers: [
      "Item features as numbers the model invents",
      "Learning features when the tastes are known",
      "Learning tastes when the features are known",
      "The cost that learns both together",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Collaborative filtering never asks what a film is about. It invents a short list of numbers for each item and each user, and arranges them so the dot products reproduce the ratings.",
      },
      {
        kind: "analogy",
        text: "A room of people who have all seen some of the same films. Nobody writes down that a film is romantic or violent. But if the people who loved one film also loved another, the two films must be alike in whatever way those people care about, and that is enough.",
      },
      { kind: "h", text: "The prediction" },
      {
        kind: "formula",
        text: "prediction for user j on item i = w_j . x_i + b_j",
        caption: "x_i is the item's learned feature vector. w_j and b_j are the user's learned weights and bias.",
      },
      {
        kind: "p",
        text: "That is linear regression, with one model per user and one feature vector per item. The twist is that neither the features nor the weights are given, so both are learned at once.",
      },
      { kind: "h", text: "One direction, then the other" },
      {
        kind: "p",
        text: "Suppose every user's weights were already known. Then for each item you could fit its feature vector to the ratings it received, which is fitting a line to data.",
      },
      {
        kind: "p",
        text: "Suppose instead every item's features were known. Then for each user you could fit their weights to the ratings they gave, which is plain linear regression.",
      },
      {
        kind: "example",
        title: "Two users imply what two films are like",
        steps: [
          "Alice's weights are (5, 0): she only rewards the first feature. Bob's are (0, 5): he only rewards the second.",
          "Alice rated film A 5 stars and film B 0. Bob rated A 0 and B 5.",
          "For those predictions to come out right, film A's features have to be close to (1, 0) and film B's close to (0, 1).",
          "Nobody wrote down what the features mean. They fell out of the ratings, and the first one now behaves like a taste Alice has and Bob does not.",
        ],
        result: "The features are whatever makes the ratings consistent, so they usually do not mean anything on their own, and they do not need to.",
      },
      { kind: "h", text: "The cost" },
      {
        kind: "formula",
        text: "J = sum over rated pairs of (w_j . x_i + b_j - y(i,j))^2 + lambda * (sum of |w_j|^2 + sum of |x_i|^2)",
        caption: "Only cells with r(i, j) = 1 enter the squared error. The bias terms are usually left unpenalized.",
      },
      {
        kind: "p",
        text: "Regularization matters more here than anywhere earlier in the course. Most users have rated very few items, so without it their weights and the item features can grow large to fit a handful of numbers, and then predict nothing useful for anyone else.",
      },
      {
        kind: "caveat",
        title: "One vector per user cannot express a change of taste",
        text: "A single weight vector per user assumes preferences are fixed and that a rating means the same thing whenever it was given. In practice tastes drift, and a five-star rating from three years ago is weaker evidence than one from last week. Real systems handle this by weighting recent ratings more, by retraining on a moving window, or by feeding time in as an input. None of that is in the basic cost, and the basic cost is what most tutorials show.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does collaborative filtering learn?",
        options: [
          { id: "a", text: "A feature vector for each item and weights for each user, together.", correct: true, why: "Neither is given, so both are fitted to the same ratings." },
          { id: "b", text: "Only the user weights.", correct: false, why: "The item features are unknown too." },
          { id: "c", text: "Only the item features.", correct: false, why: "The user weights are unknown too." },
          { id: "d", text: "Cluster centroids.", correct: false, why: "That is k-means." },
        ],
      },
      {
        id: "q2",
        prompt: "Which cells count toward the squared error?",
        options: [
          { id: "a", text: "Only the cells that were actually rated.", correct: true, why: "An unrated cell has no target, so it cannot produce an error." },
          { id: "b", text: "All cells, with unrated ones treated as zero.", correct: false, why: "Treating unknown as zero teaches the model that everyone hates everything unrated." },
          { id: "c", text: "Only cells above 3 stars.", correct: false, why: "That would push every prediction upward." },
          { id: "d", text: "A random half of the cells.", correct: false, why: "The indicator r decides, not chance." },
        ],
      },
      {
        id: "q3",
        prompt: "If the item features were known, what would fitting one user be?",
        options: [
          { id: "a", text: "Ordinary linear regression on that user's ratings.", correct: true, why: "The features are inputs and the rating is the target." },
          { id: "b", text: "Logistic regression.", correct: false, why: "The rating is a number, not a class." },
          { id: "c", text: "K-means.", correct: false, why: "No grouping is involved." },
          { id: "d", text: "Nothing. It could not be fitted.", correct: false, why: "It becomes standard regression once features exist." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does regularization matter so much in collaborative filtering?",
        options: [
          { id: "a", text: "Because most users have very few ratings, so unpenalized weights can fit noise.", correct: true, why: "Sparse data makes overfitting the default without a penalty." },
          { id: "b", text: "Because the ratings are not normalized.", correct: false, why: "Normalization is a separate step." },
          { id: "c", text: "Because the model has no bias term.", correct: false, why: "It has one per user." },
          { id: "d", text: "Because the features are categories.", correct: false, why: "They are continuous numbers the model learns." },
        ],
      },
      {
        id: "q5",
        prompt: "Can you read meaning off the learned item features?",
        options: [
          { id: "a", text: "Not usually. They are whatever makes the ratings consistent.", correct: true, why: "Their values are pinned by the ratings, not by any meaning set in advance." },
          { id: "b", text: "Yes. Each one is a named genre.", correct: false, why: "Nothing forces that correspondence." },
          { id: "c", text: "Yes, because they are one-hot encoded.", correct: false, why: "They are learned real numbers." },
          { id: "d", text: "They are always binary.", correct: false, why: "They are continuous." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w2u3",
    title: "Mean normalization",
    kicker: "Course 3, Week 2, Unit 3",
    minutes: 5,
    summary: "A user who has rated nothing gets a prediction of zero for every item. One subtraction fixes that, and fixes the ranking with it.",
    covers: [
      "The zero-prediction problem for a new user",
      "Centering on each item's average",
      "The arithmetic of a centered prediction",
      "Why the ranking improves even when the numbers are close",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A brand new user has no ratings, so their weights stay at their starting values and every prediction comes out the same number. That number is wrong in a specific way.",
      },
      {
        kind: "analogy",
        text: "Asking a critic who has seen nothing which film to watch. Their own taste tells you nothing, so the useful fallback is what everyone else thought, film by film. Normalization builds that fallback into the model.",
      },
      { kind: "h", text: "The problem" },
      {
        kind: "p",
        text: "With no ratings, the regularization pulls the user's weights toward zero. A prediction of w . x + b is then about zero, so every film is predicted at zero stars and the order is meaningless.",
      },
      {
        kind: "p",
        text: "The same happens to an item with very few ratings: its feature vector is barely held down by anything, so predictions for it land near zero rather than near what it deserves.",
      },
      { kind: "h", text: "The fix" },
      {
        kind: "steps",
        items: [
          { label: "Average", text: "For each item, compute the mean of the ratings it did receive, and call it mu_i." },
          { label: "Subtract", text: "Train on the centered ratings, y(i, j) - mu_i, instead of the raw ones." },
          { label: "Add back", text: "At prediction time, compute w_j . x_i + b_j and add mu_i." },
        ],
      },
      {
        kind: "example",
        title: "A new user, two films",
        steps: [
          "Film A was rated 5, 4 and 3, so its mean is 4. Film B was rated 2 and 1, so its mean is 1.5.",
          "The new user has no ratings, so their weights are zero and the centered prediction for both films is 0.",
          "Adding each mean back gives 4 for film A and 1.5 for film B.",
          "Film A now ranks above film B, which is exactly what the ratings said about them.",
        ],
        result: "The model no longer predicts zero for everyone. It falls back on the item's average, so the ranking means something before the user has rated anything.",
      },
      {
        kind: "caveat",
        title: "Which average you subtract changes the behavior",
        text: "Subtracting the item's mean handles new users well, because it falls back on how well liked each item is. Subtracting the user's mean handles new items well, because it captures how generous or harsh that person is. Some systems subtract both, in two passes. This is not cosmetic: it decides which kind of new thing the model can serve, so pick the one that matches the cold start you actually face.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What goes wrong for a user with no ratings?",
        options: [
          { id: "a", text: "Their weights are pulled to zero, so every item gets the same near-zero prediction.", correct: true, why: "With no data and a penalty, the model has nothing to prefer." },
          { id: "b", text: "Their weights become infinite.", correct: false, why: "Regularization pulls them toward zero, not away." },
          { id: "c", text: "The model refuses to predict.", correct: false, why: "It predicts. The prediction is just useless." },
          { id: "d", text: "The item features change.", correct: false, why: "One user's absence does not change the fitted item features." },
        ],
      },
      {
        id: "q2",
        prompt: "What does mean normalization subtract?",
        options: [
          { id: "a", text: "Each item's average rating, from that item's own ratings.", correct: true, why: "The item mean is added back at prediction time." },
          { id: "b", text: "The average of all ratings everywhere.", correct: false, why: "One global average cannot separate a good item from a bad one." },
          { id: "c", text: "The user's average rating.", correct: false, why: "That is a different normalization, useful for new items instead." },
          { id: "d", text: "The standard deviation.", correct: false, why: "Standardizing is a separate operation." },
        ],
      },
      {
        id: "q3",
        prompt: "Film means are 4 and 1.5, and a new user's centered predictions are both 0. What are the final predictions?",
        options: [
          { id: "a", text: "4 and 1.5", correct: true, why: "The centered prediction plus the item mean." },
          { id: "b", text: "0 and 0", correct: false, why: "That is the unnormalized answer, which is the problem being fixed." },
          { id: "c", text: "2.75 and 2.75", correct: false, why: "That would come from subtracting one shared average." },
          { id: "d", text: "5 and 2.5", correct: false, why: "That adds a mean twice." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does the ranking improve even though the model learned nothing about the new user?",
        options: [
          { id: "a", text: "Because the item means already carry how well each item is liked overall.", correct: true, why: "The fallback is the crowd's verdict on each item." },
          { id: "b", text: "Because the new user's weights were initialized well.", correct: false, why: "They are still zero." },
          { id: "c", text: "Because regularization was removed.", correct: false, why: "It still applies. The mean is added on top." },
          { id: "d", text: "Because the features were recomputed.", correct: false, why: "The gain comes from the added mean." },
        ],
      },
      {
        id: "q5",
        prompt: "You expect many new items rather than many new users. Which normalization fits better?",
        options: [
          { id: "a", text: "Subtract the user's mean, so a new item inherits how that person tends to rate.", correct: true, why: "It falls back on the user's own tendency, which is the information you do have." },
          { id: "b", text: "Subtract the item's mean, since that always works.", correct: false, why: "A new item has no ratings, so its mean is undefined." },
          { id: "c", text: "Subtract both at once, which is always better.", correct: false, why: "Two-pass schemes exist, but the choice should match the case you face." },
          { id: "d", text: "Skip normalization.", correct: false, why: "Then new items get near-zero predictions again." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

const week9Extra: Unit[] = [
  {
    id: "c3w2u4",
    title: "Content-based filtering",
    kicker: "Course 3, Week 2, Unit 4",
    minutes: 6,
    summary: "Describe the user and describe the item, then learn how much each part of the description should count toward liking.",
    covers: [
      "User features and item features",
      "The match as a dot product",
      "Why one model per user gets expensive, and the joint form",
      "What this can do that collaborative filtering cannot",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Content-based filtering starts from descriptions instead of ratings: what the user is like, and what the item is like. What gets learned is how much each part of the description matters.",
      },
      {
        kind: "analogy",
        text: "A tailor with a customer's measurements and a shirt's measurements. Neither one alone tells you whether it fits. The fit is a comparison of the two, weighted by which measurements matter for that customer.",
      },
      {
        kind: "p",
        text: "A user's features might be age, country, average rating given, and a few preferences worked out from history. An item's features might be genre, year, price band and language.",
      },
      {
        kind: "formula",
        text: "prediction = w_j . x_i + b_j",
        caption: "x_i is built from the item's known features. w_j is learned per user.",
      },
      {
        kind: "p",
        text: "The dot product is the same operation as the first layer of a neural network: multiply matching entries and add them up. A large positive weight on a feature means this user rewards it.",
      },
      {
        kind: "example",
        title: "A short dot product",
        steps: [
          "A user's learned weights are (1.0, 0.8), one for each of two item features.",
          "An item's features are (1.0, 0.9).",
          "The prediction is 1.0 times 1.0 plus 0.8 times 0.9, which is 1.0 plus 0.72, so 1.72.",
          "A second item with features (1.0, 0.1) scores 1.08, so the first item ranks higher for this user.",
        ],
        result: "Every prediction is a weighted sum, so it can be explained feature by feature, which collaborative filtering cannot do.",
      },
      { kind: "h", text: "The cost of one model per user" },
      {
        kind: "p",
        text: "Fitting a separate regression for each of a million users means a million models. The modern version avoids that by learning a feature vector for each user as well, and fitting both sides with one cost.",
      },
      {
        kind: "formula",
        text: "J = sum over rated pairs of (w_j . x_i + b_j - y(i,j))^2 + lambda * (sum of |w_j|^2 + sum of |x_i|^2)",
        caption: "The same shape as collaborative filtering, except x_i now comes from the item's real features instead of being learned freely.",
      },
      {
        kind: "p",
        text: "The practical difference shows up with a new item. An item with known features can be scored immediately, because its vector comes from the features, not from ratings it does not have yet.",
      },
      {
        kind: "caveat",
        title: "Features are a choice, and they carry the bias of that choice",
        text: "This approach can only match on what somebody decided to record. If the features leave out something that drives real preference, the model is blind to it, and more training will not help. There is a second risk: a feature such as language or country can end up standing in for a group of people, so a model fitted on historical ratings reproduces the historical exposure of that group. Choosing features is a product decision with consequences, not neutral data cleaning.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does content-based filtering use that collaborative filtering does not?",
        options: [
          { id: "a", text: "Features describing the user and the item.", correct: true, why: "It matches descriptions instead of relying on who rated what." },
          { id: "b", text: "The ratings table.", correct: false, why: "Both can use ratings. Content-based adds features." },
          { id: "c", text: "A regularization term.", correct: false, why: "Both use one." },
          { id: "d", text: "A dot product.", correct: false, why: "Both predict with a dot product." },
        ],
      },
      {
        id: "q2",
        prompt: "Weights (1.0, 0.8) against features (1.0, 0.9). What is the prediction, ignoring the bias?",
        options: [
          { id: "a", text: "1.72", correct: true, why: "1.0 times 1.0 is 1.0, and 0.8 times 0.9 is 0.72." },
          { id: "b", text: "1.8", correct: false, why: "That adds the raw numbers instead of multiplying matching pairs." },
          { id: "c", text: "0.9", correct: false, why: "That uses the second entries only." },
          { id: "d", text: "1.0", correct: false, why: "That uses the first feature only." },
        ],
      },
      {
        id: "q3",
        prompt: "Why is one regression per user a problem at scale?",
        options: [
          { id: "a", text: "Because a million users means a million models to fit and store.", correct: true, why: "Learning the user vectors inside one cost avoids that." },
          { id: "b", text: "Because regression cannot handle features.", correct: false, why: "Regression is built on features." },
          { id: "c", text: "Because a dot product is undefined per user.", correct: false, why: "It is defined for any pair of vectors." },
          { id: "d", text: "Because it needs no regularization.", correct: false, why: "It needs regularization too." },
        ],
      },
      {
        id: "q4",
        prompt: "What can content-based filtering do for an item that was just added to the catalog?",
        options: [
          { id: "a", text: "Score it immediately from its features.", correct: true, why: "No ratings are needed when the vector comes from known features." },
          { id: "b", text: "Nothing until it collects ratings.", correct: false, why: "That is the collaborative limitation." },
          { id: "c", text: "Only predict its average rating.", correct: false, why: "It can predict per user from the features." },
          { id: "d", text: "Require a manual label first.", correct: false, why: "The features serve that role." },
        ],
      },
      {
        id: "q5",
        prompt: "What is the main risk in choosing the feature set?",
        options: [
          { id: "a", text: "The model can only match on what was recorded, and features can stand in for protected groups.", correct: true, why: "Omitted factors are invisible, and stand-in features reproduce historical exposure." },
          { id: "b", text: "More features always make it worse.", correct: false, why: "Useful features help. The risk is what they encode." },
          { id: "c", text: "Features make the model impossible to explain.", correct: false, why: "It is easier to explain than collaborative filtering." },
          { id: "d", text: "Features prevent regularization.", correct: false, why: "The two are unrelated." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w2u5",
    title: "Cold start, related items and hybrids",
    kicker: "Course 3, Week 2, Unit 5",
    minutes: 5,
    summary: "The two methods fail in opposite situations, which is why real systems run both and blend the answers.",
    covers: [
      "Cold start for users and for items",
      "Finding related items by feature distance",
      "Why a hybrid usually wins",
      "What to do when there is no signal at all",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Collaborative filtering needs ratings and content-based filtering needs features. A new user has no ratings, and a new item may have no features. Each method covers the other's blind spot.",
      },
      {
        kind: "analogy",
        text: "A bookshop with a new employee. They cannot know a regular customer's taste from history yet, so they start from what the customer says they like. After a few months of watching what sells to whom, they stop needing to ask.",
      },
      { kind: "h", text: "Two kinds of cold start" },
      {
        kind: "table",
        head: ["Case", "Collaborative filtering", "Content-based"],
        rows: [
          ["New user, known preferences", "Nothing to go on", "Works from their features"],
          ["New item, known features", "Nothing to go on", "Works from its features"],
          ["New item, no features", "Nothing to go on", "Nothing to go on"],
          ["Enough history for both", "Strong, and needs no features", "Strong, and explainable"],
        ],
      },
      {
        kind: "p",
        text: "When neither has anything, the honest fallback is popularity, recency or a human pick, shown clearly as not personalized. Dressing it up as a prediction is how a new user gets a bad first impression.",
      },
      { kind: "h", text: "Related items" },
      {
        kind: "p",
        text: "Once every item has a feature vector, finding things similar to a given item is a distance question: find the item j whose features x_j are closest to x_i.",
      },
      {
        kind: "formula",
        text: "similarity = the squared distance || x_i - x_j ||^2, and the smallest is the most similar",
        caption: "This is what powers a more like this row, and it needs no ratings for either item.",
      },
      {
        kind: "p",
        text: "A hybrid runs both models and combines their scores, often with a learned weight, and often with rules on top: do not show the same item twice, do not show what the user already watched, keep some room for something new.",
      },
      {
        kind: "caveat",
        title: "Blending scores is not a neutral average",
        text: "The two models produce scores on different scales, and a plain average quietly gives more weight to whichever one has the wider spread. Normalizing each score before combining, or learning the blend weight on held-out data, is the minimum. The rules layered on top also shape what people see far more than the model does, so they deserve the same scrutiny. A diversity rule that always fills the last slot with a random item is a product decision with a measurable effect on satisfaction.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "A new item has features but no ratings. Which method can serve it?",
        options: [
          { id: "a", text: "Content-based filtering, from its features.", correct: true, why: "It needs no ratings when the vector comes from features." },
          { id: "b", text: "Collaborative filtering.", correct: false, why: "It has no ratings to learn from for that item." },
          { id: "c", text: "Neither.", correct: false, why: "Content-based filtering handles it." },
          { id: "d", text: "Only k-means.", correct: false, why: "Clustering is not a recommender." },
        ],
      },
      {
        id: "q2",
        prompt: "What is the cold start problem for a user?",
        options: [
          { id: "a", text: "There is no history to personalize from yet.", correct: true, why: "Collaborative filtering has nothing to work with until they rate something." },
          { id: "b", text: "The user has too many features.", correct: false, why: "Feature count is not the issue." },
          { id: "c", text: "All the items are new.", correct: false, why: "That is the item cold start, a separate case." },
          { id: "d", text: "The model is too large to fit in memory.", correct: false, why: "This is a data problem, not a capacity one." },
        ],
      },
      {
        id: "q3",
        prompt: "How are related items found?",
        options: [
          { id: "a", text: "By the smallest squared distance between their feature vectors.", correct: true, why: "Closest features means most similar, and no ratings are needed." },
          { id: "b", text: "By the most ratings in common.", correct: false, why: "That is a collaborative signal, and it misses new items." },
          { id: "c", text: "By alphabetical order.", correct: false, why: "That carries no similarity at all." },
          { id: "d", text: "By the largest feature values.", correct: false, why: "Size is not similarity." },
        ],
      },
      {
        id: "q4",
        prompt: "A new item has neither ratings nor features. What is the honest approach?",
        options: [
          { id: "a", text: "Fall back to popularity or a human pick, and do not claim it is personalized.", correct: true, why: "With no signal, the honest option is clearly non-personalized." },
          { id: "b", text: "Predict the average rating for every user.", correct: false, why: "That is a non-personalized guess dressed up as a prediction." },
          { id: "c", text: "Assign random features and carry on.", correct: false, why: "Random features produce meaningless matches." },
          { id: "d", text: "Refuse to show the item.", correct: false, why: "It can still be shown. It just cannot be personalized." },
        ],
      },
      {
        id: "q5",
        prompt: "Why is averaging two models' scores directly a poor idea?",
        options: [
          { id: "a", text: "Because the scores are on different scales, so the model with the wider spread dominates.", correct: true, why: "Normalize, or learn the blend weight, instead." },
          { id: "b", text: "Because averaging two numbers is invalid arithmetic.", correct: false, why: "It is valid. It just does not mean anything useful here." },
          { id: "c", text: "Because one model has to be thrown away.", correct: false, why: "A hybrid keeps both." },
          { id: "d", text: "Because scores are always negative.", correct: false, why: "They are usually positive." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },

  {
    id: "c3w2u6",
    title: "What a recommender should not optimize",
    kicker: "Course 3, Week 2, Unit 6",
    minutes: 5,
    summary: "The number you optimize is a choice, and it has consequences for the people using the product and for everyone else in it.",
    covers: [
      "Why engagement and satisfaction are not the same thing",
      "Feedback loops, and how they narrow what people see",
      "Privacy, and the data a recommender needs",
      "Practical checks before shipping one",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A recommender is one of the few models in this course that shapes what people see next, which means its mistakes feed back into its own training data.",
      },
      {
        kind: "analogy",
        text: "A radio station that only plays what got the most requests. It is measuring its audience correctly and slowly turning into one narrow channel, because nothing it never plays can ever be requested.",
      },
      { kind: "h", text: "The feedback loop" },
      {
        kind: "p",
        text: "The model is trained on what was shown and rated. What it shows next becomes the next training set. A small early preference turns into a confident prediction, which turns into more exposure, which turns into stronger evidence.",
      },
      {
        kind: "p",
        text: "This is not a bug in the arithmetic. It is what happens when a model's output becomes its input, and it is why recommenders need deliberate exploration: showing some items the model is unsure about, so the data does not settle into one groove.",
      },
      { kind: "h", text: "Three questions worth asking" },
      {
        kind: "list",
        items: [
          "What is being maximized, and does it match what the user wants? Watch time and satisfaction can point in opposite directions.",
          "Who is affected by the recommendation, and did they agree to the data that made it? Ratings reveal a lot about a person, and they can reveal things about people who never signed up.",
          "What does the system do when it is wrong? One bad recommendation is cheap. The same bad recommendation a thousand times is the product.",
        ],
      },
      {
        kind: "caveat",
        title: "Fairness in recommenders is about exposure",
        text: "A recommender hands out attention, and attention is a resource. If the model learns from historical ratings, it inherits historical exposure: items from groups that were less visible have fewer ratings, so their scores are less certain, so they are shown less. The loop runs the same way as above, with the same self-reinforcing shape. Standard checks include measuring exposure by group rather than accuracy overall, and holding back a slice of traffic for a non-personalized baseline so the effect is visible at all.",
      },
      {
        kind: "p",
        text: "None of this argues against recommenders. It is the reason a recommender is not finished when the cost stops falling, and why the last unit of a week about prediction is about judgment.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is a feedback loop in a recommender?",
        options: [
          { id: "a", text: "What the model shows becomes the data it learns from next, which reinforces its own early preferences.", correct: true, why: "Output becomes input, so small biases grow." },
          { id: "b", text: "A bug in the gradient computation.", correct: false, why: "The arithmetic is fine. The loop is in the system." },
          { id: "c", text: "A loop in the training code.", correct: false, why: "It is a property of the deployed system, not the code." },
          { id: "d", text: "A user rating the same item twice.", correct: false, why: "Duplicate ratings are a data quality issue, not this loop." },
        ],
      },
      {
        id: "q2",
        prompt: "Why does a recommender need deliberate exploration?",
        options: [
          { id: "a", text: "So the data does not narrow down to only what the model already favors.", correct: true, why: "Without exploration, unseen items never get the chance to be rated." },
          { id: "b", text: "To make training faster.", correct: false, why: "It costs performance in the short term." },
          { id: "c", text: "Because exploration lowers the loss directly.", correct: false, why: "It changes the data distribution, not the loss." },
          { id: "d", text: "Because people prefer random results.", correct: false, why: "They generally do not." },
        ],
      },
      {
        id: "q3",
        prompt: "What does a recommender hand out that makes fairness a real question?",
        options: [
          { id: "a", text: "Attention and exposure.", correct: true, why: "Being shown is a resource, and the model decides who gets it." },
          { id: "b", text: "Money, directly.", correct: false, why: "Some systems make money, but what the model allocates is exposure." },
          { id: "c", text: "Bandwidth.", correct: false, why: "That is infrastructure, not the model's output." },
          { id: "d", text: "Storage.", correct: false, why: "Storage has nothing to do with ranking." },
        ],
      },
      {
        id: "q4",
        prompt: "Why can ratings raise a privacy concern about people who never used the product?",
        options: [
          { id: "a", text: "Because patterns of ratings can reveal relationships and traits of the people who gave them.", correct: true, why: "Preference data is personal data, and it involves others indirectly." },
          { id: "b", text: "Because ratings are stored as numbers.", correct: false, why: "The format is not the concern." },
          { id: "c", text: "Because ratings are public by default.", correct: false, why: "They usually are not, which is why inference matters." },
          { id: "d", text: "Because the model needs features.", correct: false, why: "Collaborative filtering needs none." },
        ],
      },
      {
        id: "q5",
        prompt: "Which is a reasonable check before shipping a recommender?",
        options: [
          { id: "a", text: "Hold back a slice of traffic for a non-personalized baseline, and compare exposure by group.", correct: true, why: "A baseline makes the model's effect visible, including who loses exposure." },
          { id: "b", text: "Confirm the training loss is as low as possible.", correct: false, why: "A low loss says nothing about the effects that matter." },
          { id: "c", text: "Check that every user gets the same recommendations.", correct: false, why: "That would defeat personalization." },
          { id: "d", text: "Make sure no item is ever shown twice.", correct: false, why: "Repetition rules are a separate product choice." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C3 },
  },
];

export const week9: Unit[] = [...week9Base, ...week9Extra];
