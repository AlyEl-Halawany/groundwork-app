import type { Unit } from "../types";

const C1 = "https://www.coursera.org/learn/machine-learning";

export const week1: Unit[] = [
  {
    id: "c1w1u1",
    title: "What machine learning is",
    kicker: "Course 1, Week 1, Unit 1",
    minutes: 5,
    summary: "Why some problems need learning instead of rules, and the three parts every learning problem has.",
    covers: [
      "What machine learning is",
      "Task, experience and performance measure",
      "A model as a function with parameters",
      "Where machine learning sits next to AI and deep learning",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Machine learning is what you do when you cannot write the rule, but you can collect examples of the answer.",
      },
      {
        kind: "analogy",
        text: "Learning to read a friend's handwriting is the same problem. Nobody can write down the rule that separates their a from mine, and you did not learn it from a rule either. You saw thousands of examples and adjusted until you were right almost every time. Machine learning does that with a score attached.",
      },
      {
        kind: "p",
        text: "Some programs are rules and should stay that way. Working out income tax from a table of brackets is arithmetic: a person can read it, check it, and audit it years later.",
      },
      {
        kind: "p",
        text: "Other problems have no such rule. Nobody can write the exact test that separates spam from a real email, because the answer depends on wording, on the sender, and on what arrived last week.",
      },
      {
        kind: "p",
        text: "For those problems you flip the work around. Instead of writing the rule, you collect examples that already carry the answer, and let a program fit a rule to them. The fitted rule is a model, and fitting it is training.",
      },
      {
        kind: "figure",
        fig: "rule-vs-fit",
        caption:
          "Two routes to the same job. On the left a person writes the condition. On the right the line is placed as close as possible to the points. The second generalizes to cases the person never thought of, and fails in ways the person cannot read off the rule.",
      },
      { kind: "h", text: "The three parts of a learning problem" },
      {
        kind: "p",
        text: "Tom Mitchell's definition names them, and it is the version worth remembering: a program learns from experience E with respect to task T and measure P if its performance at T, measured by P, improves with E.",
      },
      {
        kind: "steps",
        items: [
          { label: "Task T", text: "Given an email, decide whether it is spam." },
          { label: "Experience E", text: "A large set of emails people have already marked." },
          { label: "Measure P", text: "The share of new emails it labels correctly." },
        ],
      },
      {
        kind: "p",
        text: "The measure deserves more attention than it usually gets. A spam filter measured by plain accuracy scores 99 percent by calling every email not spam, on a mailbox that is one percent spam.",
      },
      {
        kind: "p",
        text: "So the measure decides what the model is willing to get wrong. A missed spam and a false alarm cost different things, and the number you choose has to reflect that.",
      },
      { kind: "h", text: "A model is a function with dials" },
      {
        kind: "p",
        text: "A model is a family of functions from input to output. The parameters are the dials inside that family, and training is the search over dial settings.",
      },
      {
        kind: "example",
        title: "One dial, one guess",
        steps: [
          "You want to predict price from size. Suppose a house costs about 200 thousand dollars per thousand square feet, plus 100 thousand for the land.",
          "That is a guess at a rule: f(x) = 200x + 100, with x in thousands of square feet.",
          "A 1,500 square foot house is x = 1.5, so f(1.5) = 400. Four hundred thousand dollars.",
          "Nothing has been learned. The 200 and the 100 are numbers a person typed in. Learning is finding the two numbers that fit real sales best.",
        ],
      },
      {
        kind: "caveat",
        title: "Do not take the slogan literally",
        text: "Arthur Samuel described the field as giving computers the ability to learn without being explicitly programmed. The program is still written by a person. What is not written is the rule itself: the parameters come from data. A person still chooses the data, the model and the measure, and those choices decide almost everything about what comes out.",
      },
      { kind: "h", text: "Where it works, and what it sits next to" },
      {
        kind: "p",
        text: "Learning fits when the rule is hard to write, when examples of the right answer are cheap, and when the world does not change so fast that yesterday's examples stop describing today's problem.",
      },
      {
        kind: "p",
        text: "Payroll is the counterexample. The rule is easy to write and has to be auditable, so a written rule is safer as well as simpler.",
      },
      {
        kind: "list",
        items: [
          "Artificial intelligence is the goal: systems that do something we would call intelligent.",
          "Machine learning is one route: fit a function to data instead of encoding rules.",
          "Deep learning is machine learning with many-layered neural networks, the family behind most recent progress in vision and language.",
        ],
      },
      {
        kind: "note",
        text: "Written for this app. The course's own videos and labs are on Coursera, linked below.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Which of these is the clearest fit for machine learning rather than a hand-written rule?",
        options: [
          { id: "a", text: "Working out an employee's income tax from a table of brackets.", correct: false, why: "The rule is exact, published, and has to be auditable years later. A learned model would add error and remove the audit trail." },
          { id: "b", text: "Deciding whether an incoming email is spam.", correct: true, why: "Nobody can write the exact test, but people produce millions of examples of the answer every day. Hard rule, cheap labels." },
          { id: "c", text: "Converting a price from Egyptian pounds to dollars at today's rate.", correct: false, why: "One multiplication by a known number. There is nothing to learn and nothing to improve with more examples." },
          { id: "d", text: "Checking whether a password is at least twelve characters long.", correct: false, why: "A length comparison is a rule you can read in one line. Learning would only make it less predictable." },
        ],
      },
      {
        id: "q2",
        prompt: "In Mitchell's definition, which of these is the performance measure P for a spam filter?",
        options: [
          { id: "a", text: "The number of emails in the training set.", correct: false, why: "That is part of the experience E. A bigger training set is not a measure of how well the filter works." },
          { id: "b", text: "The share of new, unseen emails it labels correctly.", correct: true, why: "P is measured on the task itself, on data the model did not train on. That is what shows whether the experience helped." },
          { id: "c", text: "The number of rules inside the filter.", correct: false, why: "That describes the model's size, not its quality." },
          { id: "d", text: "How long training takes.", correct: false, why: "Training time is a cost of building the system, not a measure of whether it catches spam." },
        ],
      },
      {
        id: "q3",
        prompt: "A model predicts house prices as f(x) = wx + b. What are the parameters?",
        options: [
          { id: "a", text: "The house sizes x.", correct: false, why: "x is the input, called a feature. You are given it at prediction time." },
          { id: "b", text: "The prices y.", correct: false, why: "y is the target, the answer you are trying to predict." },
          { id: "c", text: "w and b.", correct: true, why: "The parameters are the numbers inside the model that training chooses." },
          { id: "d", text: "The number of training examples m.", correct: false, why: "m describes the dataset, not the model." },
        ],
      },
      {
        id: "q4",
        prompt: "A model memorizes the label of every training email and scores 100 percent on them. Has it learned the task?",
        options: [
          { id: "a", text: "Yes, because the performance measure is perfect.", correct: false, why: "It is perfect on the data the model was fitted to. The task is new email." },
          { id: "b", text: "No. The measure has to be taken on data the model has not seen.", correct: true, why: "Memorizing is not learning. Performance is only evidence on held-out examples, the only place the model cannot cheat." },
          { id: "c", text: "No, because memorizing is impossible for a program.", correct: false, why: "It is easy: a large enough model can store the training set exactly." },
          { id: "d", text: "Yes, if the training set is large enough.", correct: false, why: "Size does not change the logic. A model can memorize a million examples and fail on the next one." },
        ],
      },
      {
        id: "q5",
        prompt: "A spam filter trained on 2019 email catches much less spam in 2026. What is the most likely cause?",
        options: [
          { id: "a", text: "The model forgot what it learned.", correct: false, why: "A trained model does not decay. Its parameters are fixed until you retrain." },
          { id: "b", text: "The emails people send have changed, so the examples no longer describe the task.", correct: true, why: "This is distribution shift. The fix is fresher examples, not a bigger model." },
          { id: "c", text: "The computer running it got slower.", correct: false, why: "Speed affects how fast it answers, not what it answers." },
          { id: "d", text: "The cost function was minimized too far.", correct: false, why: "The problem is that the training data stopped being a fair picture of new email." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w1u2",
    title: "Supervised and unsupervised learning",
    kicker: "Course 1, Week 1, Unit 2",
    minutes: 6,
    summary: "The one question that separates the two halves of machine learning: does every example come with the answer?",
    covers: [
      "Supervised learning",
      "Regression versus classification",
      "Clustering, anomaly detection and dimensionality reduction",
      "Why the split is about labels, not numbers",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Supervised and unsupervised learning are separated by one question: does every training example come with the right answer attached?",
      },
      {
        kind: "analogy",
        text: "Supervised learning is school with an answer key. Every exercise comes with the answer, so every attempt can be marked, and the mark is what teaches you. Unsupervised learning is a box of unsorted photographs and a request to make piles. Nobody says what the piles are. You find the grouping, then you name it.",
      },
      {
        kind: "p",
        text: "In supervised learning the training set is a list of pairs. Each input x arrives with its answer y, and the model learns a mapping from one to the other.",
      },
      {
        kind: "p",
        text: "The word supervised is literal: y supervises the fitting. After every prediction you can compare it against a known answer and measure the error.",
      },
      { kind: "h", text: "Two shapes of supervised problem" },
      {
        kind: "steps",
        items: [
          { label: "Regression", text: "The answer is a number on a continuous scale: a price, a temperature, tomorrow's demand. Being off by a little differs from being off by a lot." },
          { label: "Classification", text: "The answer is one category from a small set: spam or not, benign or malignant, digit 0 through 9. There is no in-between answer." },
        ],
      },
      {
        kind: "example",
        title: "Three supervised problems, sorted",
        steps: [
          "Predict a house price from size, age and neighborhood. The answer is a number of dollars, so this is regression.",
          "Decide whether a tumor is malignant from a scan measurement. Two categories, so this is classification, even though the inputs are numbers.",
          "Read a handwritten digit and name it. Ten possible answers is still classification.",
        ],
        result: "Ask what the output is, not what the input is. A number you want close is regression. A category you want correct is classification.",
      },
      { kind: "h", text: "Learning without answers" },
      {
        kind: "p",
        text: "In unsupervised learning there are no answers in the data, only inputs. You hand the algorithm a pile of x and ask it to find structure.",
      },
      {
        kind: "list",
        items: [
          "Clustering groups examples that resemble each other: customer segments, news articles about the same story, the same image twice in a library.",
          "Anomaly detection learns what normal looks like and flags what does not: a production line, a fleet of servers, a stream of card payments.",
          "Dimensionality reduction squeezes many columns into a few that keep most of the structure, so you can plot the data or run a later step faster.",
        ],
      },
      {
        kind: "figure",
        fig: "sup-unsup",
        caption:
          "The same pile of data, twice. On the left each row arrives with its answer, so the model can be marked. On the right there are only inputs, and the groups have to be found. The dashed rings are a proposal, not a fact.",
      },
      {
        kind: "p",
        text: "The honest difference is in evaluation. A supervised model has a right answer to check against, so its accuracy is a fact you can measure.",
      },
      {
        kind: "p",
        text: "A clustering has no single correct grouping. Two different clusterings can both be defensible, and one can be useful while the other is not. That is why unsupervised results are presented as a finding to interpret, not a score.",
      },
      {
        kind: "caveat",
        title: "The common mistake: numbers versus categories",
        text: "People often say regression is for numeric data and classification for categorical data. That is wrong. A tumor classifier reads a numeric measurement and outputs a category. A price model can take a neighborhood name as an input. What decides the kind of problem is the target y, not the inputs.",
      },
      { kind: "h", text: "What sits outside the two categories" },
      {
        kind: "list",
        items: [
          "Reinforcement learning: an agent acts, the world returns a reward, and the agent learns a policy that earns more of it over time. Course 3 covers it.",
          "Semi-supervised learning: a small labeled set plus a large unlabeled one, which is what most real projects have.",
          "Self-supervised learning: labels generated from the data itself, for example by hiding the next word. It is how language models are trained.",
        ],
      },
      {
        kind: "p",
        text: "This specialization spends courses 1 and 2 on supervised learning, because the core machinery lives there: a model, a cost, an optimizer, and then how to tell whether the model is any good.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "You have 5,000 chest x-rays, each labeled pneumonia or healthy. What kind of problem is this?",
        options: [
          { id: "a", text: "Unsupervised clustering, because there are many images.", correct: false, why: "Each image carries a label. Unsupervised learning is the case with no labels at all." },
          { id: "b", text: "Supervised classification, because each input has a category as its answer.", correct: true, why: "Labeled examples plus a categorical target. That is supervised classification, whatever the input happens to be." },
          { id: "c", text: "Supervised regression, because the images are high dimensional.", correct: false, why: "Input dimensionality has nothing to do with it. Regression needs a numeric target." },
          { id: "d", text: "Reinforcement learning, because a doctor acts on the result.", correct: false, why: "Reinforcement learning needs actions, rewards and a sequence of decisions." },
        ],
      },
      {
        id: "q2",
        prompt: "Which of these is a regression problem?",
        options: [
          { id: "a", text: "Deciding whether a transaction is fraudulent.", correct: false, why: "Fraud or not is a category, so this is classification." },
          { id: "b", text: "Predicting tomorrow's temperature in degrees Celsius.", correct: true, why: "The answer is a number on a continuous scale, and being off by one degree differs from being off by ten." },
          { id: "c", text: "Grouping customers by what they bought.", correct: false, why: "No labels and the output is groups, so this is clustering." },
          { id: "d", text: "Assigning a support ticket to one of five teams.", correct: false, why: "Five possible answers is a set of categories, so it is multiclass classification." },
        ],
      },
      {
        id: "q3",
        prompt: "Which of these tasks is unsupervised?",
        options: [
          { id: "a", text: "Predicting a house price from its size.", correct: false, why: "The training data contains real sale prices, so every example has a label." },
          { id: "b", text: "Finding groups of customers with similar buying habits, with no segments given in advance.", correct: true, why: "Nobody supplies the segment for each customer, so the algorithm has to find the structure." },
          { id: "c", text: "Classifying an email as spam or not spam.", correct: false, why: "Each training email carries its label. Supervised." },
          { id: "d", text: "Reading a handwritten digit.", correct: false, why: "The training images come with the correct digit attached." },
        ],
      },
      {
        id: "q4",
        prompt: "Which statement about the output of a clustering is correct?",
        options: [
          { id: "a", text: "Each point comes with the correct group, so you can compute accuracy.", correct: false, why: "There is no supplied correct group, so there is nothing to score accuracy against." },
          { id: "b", text: "The groups have to be interpreted by a person, and there is no single right answer.", correct: true, why: "This is the practical difference from supervised learning. A clustering is a finding to judge, not a prediction to score." },
          { id: "c", text: "A clustering always produces exactly two groups.", correct: false, why: "The number of groups is a setting you choose or decide by comparing runs." },
          { id: "d", text: "Clustering only works for images.", correct: false, why: "Customer segments, news topics and duplicate detection are standard uses." },
        ],
      },
      {
        id: "q5",
        prompt: "Reading a digit from an image and answering 0 through 9 is classification. Why?",
        options: [
          { id: "a", text: "Because the input is an image.", correct: false, why: "A model can read an image and output a number, for example an estimated age." },
          { id: "b", text: "Because the answer is one of a fixed set of categories, even though they are written as digits.", correct: true, why: "Treating the output as a number would imply 7 is between 6 and 8 in a meaningful way, which is false for a symbol." },
          { id: "c", text: "Because there are ten classes.", correct: false, why: "Two classes, ten or a thousand are all classification." },
          { id: "d", text: "Because it is supervised.", correct: false, why: "Supervised problems include regression too." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w1u3",
    title: "The linear regression model",
    kicker: "Course 1, Week 1, Unit 3",
    minutes: 5,
    summary: "The simplest useful model: a straight line. What its two parameters mean, and the notation the course uses.",
    covers: [
      "The model f(x) = wx + b",
      "x, y, m, w, b and the i-th example",
      "Slope and intercept",
      "What linear means here",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Linear regression is the simplest model worth taking seriously: a straight line through a cloud of points.",
      },
      {
        kind: "analogy",
        text: "Think of a taxi meter. b is the flag fall, the amount showing before the car moves an inch. w is the rate per kilometer. The meter is the model, and learning is working out the flag fall and the rate from a stack of past receipts.",
      },
      {
        kind: "p",
        text: "You have a table of examples. Each row has one input and one output: size in thousands of square feet, price in thousands of dollars.",
      },
      {
        kind: "p",
        text: "The model says the output is the input times a number, plus another number. That is the whole of it.",
      },
      {
        kind: "formula",
        text: "f(x) = w x + b",
        caption: "w and b are the parameters, the numbers training chooses.",
      },
      {
        kind: "figure",
        fig: "slope-intercept",
        caption:
          "The two parameters have two jobs. b is where the line meets the vertical axis. w is the rise per unit of run: the step up for each step right.",
      },
      { kind: "h", text: "The notation, once" },
      {
        kind: "table",
        head: ["Symbol", "Means", "Here"],
        rows: [
          ["x", "the input, or feature", "size in thousands of square feet"],
          ["y", "the output, or target", "price in thousands of dollars"],
          ["m", "number of training examples", "rows in your table"],
          ["(x^(i), y^(i))", "the i-th training example", "row three, if i = 3"],
          ["w", "the weight, or slope", "dollars per thousand square feet"],
          ["b", "the bias, or intercept", "price predicted for a size of zero"],
        ],
      },
      {
        kind: "p",
        text: "The superscript in x^(i) is an index into the table, not an exponent. That trips people up for the rest of the course, so it is worth saying out loud once.",
      },
      {
        kind: "example",
        title: "One prediction, start to finish",
        steps: [
          "Take w = 200 and b = 100, with x in thousands of square feet and f(x) in thousands of dollars.",
          "A house of 1,200 square feet has x = 1.2.",
          "f(1.2) = 200 times 1.2 plus 100 = 240 plus 100 = 340.",
          "So the model predicts 340 thousand dollars. If the house sold for 380, the model is short by 40 on this one example.",
        ],
      },
      {
        kind: "p",
        text: "Every choice of w and b gives a different line, and there are infinitely many. The set of all lines you could draw is the model family. A single line is one model, and training picks which line.",
      },
      { kind: "lab", lab: "model" },
      { kind: "h", text: "What linear means here" },
      {
        kind: "caveat",
        title: "Linear in the parameters, not in x",
        text: "Linear regression means the prediction is a straight combination of w and b. It does not require the relationship to look straight on a plot. Feed the model x and x squared as two inputs, f = w1 x + w2 x squared + b, and it is still linear regression, because it is linear in the weights. What breaks the definition is a parameter inside a nonlinear function, such as w squared.",
      },
      {
        kind: "p",
        text: "That is why this model stays useful past week 1. Course 2 builds a neural network out of exactly this unit: each neuron computes a weighted sum plus a bias, then passes it through a nonlinear function.",
      },
      {
        kind: "p",
        text: "One honest limit. A straight line only captures a relationship that is roughly straight. If price rises fast for small houses and flattens for large ones, no line fits well, and the fix is a different feature, not more training.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "With f(x) = wx + b, what does w control?",
        options: [
          { id: "a", text: "How steep the line is.", correct: true, why: "w multiplies the input, so it sets how much the prediction changes per unit of x." },
          { id: "b", text: "Where the line crosses the vertical axis.", correct: false, why: "That is b. Setting x to zero leaves f(0) = b." },
          { id: "c", text: "How many examples are in the training set.", correct: false, why: "That is m, a property of the data." },
          { id: "d", text: "How wrong the line is.", correct: false, why: "The error is computed from the line and the data together." },
        ],
      },
      {
        id: "q2",
        prompt: "Prices in thousands of dollars, size in thousands of square feet, w = 150 and b = 50. What is the prediction for 2,000 square feet?",
        options: [
          { id: "a", text: "200 thousand dollars.", correct: false, why: "That is b plus 150 with no multiplication by the input." },
          { id: "b", text: "300 thousand dollars.", correct: false, why: "That is w x alone. The intercept still has to be added." },
          { id: "c", text: "350 thousand dollars.", correct: true, why: "x = 2, so 150 times 2 plus 50 = 350." },
          { id: "d", text: "150 thousand dollars.", correct: false, why: "That is the value of w." },
        ],
      },
      {
        id: "q3",
        prompt: "In (x^(i), y^(i)), what is the superscript i?",
        options: [
          { id: "a", text: "An exponent.", correct: false, why: "Nothing is raised to a power. It is an index, which is why it sits in parentheses." },
          { id: "b", text: "The index of the training example.", correct: true, why: "It points at a row. x^(3) is the input of the third example." },
          { id: "c", text: "The number of features.", correct: false, why: "That gets its own symbol, n, when week 2 adds multiple inputs." },
          { id: "d", text: "The gradient descent iteration.", correct: false, why: "Iterations are indexed separately." },
        ],
      },
      {
        id: "q4",
        prompt: "Which model is still linear regression?",
        options: [
          { id: "a", text: "f(x) = w squared times x + b.", correct: false, why: "The parameter is squared, so the prediction is not linear in the parameters." },
          { id: "b", text: "f(x) = w1 x + w2 x squared + b.", correct: true, why: "Nonlinear in x, linear in the weights. That is what the name refers to." },
          { id: "c", text: "f(x) = 1 divided by (w x + b).", correct: false, why: "The parameters sit inside a nonlinear function." },
          { id: "d", text: "f(x) = e to the power (w x) + b.", correct: false, why: "An exponential of a parameter times input is not linear in w." },
        ],
      },
      {
        id: "q5",
        prompt: "Why does the model need b rather than just f(x) = wx?",
        options: [
          { id: "a", text: "Because b makes training faster.", correct: false, why: "Training cost is roughly the same. The reason is about what the model can represent." },
          { id: "b", text: "Because without it every line is forced through the origin.", correct: true, why: "With b at zero, an input of zero always predicts zero. House prices and sales do not behave that way." },
          { id: "c", text: "Because b is needed to compute the cost.", correct: false, why: "The cost works with any parameters. Dropping b just makes the family of lines smaller." },
          { id: "d", text: "Because b is the label.", correct: false, why: "The label is y. b is a parameter." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },
  {
    id: "c1w1u4",
    title: "The cost function",
    kicker: "Course 1, Week 1, Unit 4",
    minutes: 6,
    summary: "How the model knows it is wrong: measure the misses, square them, average them. One number to make small.",
    covers: [
      "Squared error cost J(w, b)",
      "Why the errors are squared",
      "Why the 1/2 and the 1/m",
      "Worked arithmetic on five points",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A model with the wrong parameters is not obviously wrong. The cost function is how you turn that vague feeling into a single number you can push down.",
      },
      {
        kind: "analogy",
        text: "Stretch a rubber band from every data point to the line. Each band pulls with a force that grows with its length. The line settles where the total pull is smallest. The cost is the total stretch, and the best line is the one that minimizes it.",
      },
      {
        kind: "p",
        text: "For one point the miss is the prediction minus the truth. That is the residual, and it can be positive or negative.",
      },
      {
        kind: "p",
        text: "A negative miss is just as bad as a positive one, so you cannot simply add the misses: they cancel. Squaring removes the sign and punishes large misses far more than small ones.",
      },
      {
        kind: "figure",
        fig: "residuals",
        caption:
          "Each dashed segment is a residual, the gap between a point and the line's prediction at the same input. The cost is built from the squares of these segments.",
      },
      { kind: "h", text: "The definition" },
      {
        kind: "formula",
        text: "J(w, b) = (1 / 2m) * sum from i = 1 to m of (f(x^(i)) - y^(i))^2",
        caption: "Divide by 2m: m to average over the examples, 2 for convenience when differentiating.",
      },
      {
        kind: "p",
        text: "Read it in three pieces. Inside the sum, the squared miss for one example. The sum adds the misses of all m examples. Dividing by 2m turns the total into an average.",
      },
      {
        kind: "p",
        text: "The 1/2 is there for a reason that shows up in the next unit. Differentiating a square brings down a 2, and the 1/2 cancels it, so the gradient has no stray factor. It changes nothing about which parameters win, since halving a number does not move its minimum.",
      },
      { kind: "h", text: "Worked by hand" },
      {
        kind: "example",
        title: "Five points, w = 1, b = 0",
        steps: [
          "Points: (1, 1), (2, 3), (3, 4), (4, 6), (5, 7). Take f(x) = 1 times x, so b = 0.",
          "Predictions: 1, 2, 3, 4, 5. Misses: 0, 1, 1, 2, 2.",
          "Squares: 0, 1, 1, 4, 4. Their sum is 10.",
          "m = 5, so J = 10 / (2 times 5) = 1.0.",
          "Now try w = 1.2, b = 0. Predictions: 1.2, 2.4, 3.6, 4.8, 6.0. Misses: -0.2, 0.6, 0.4, 1.2, 1.0. Squares sum to 3.0, so J = 0.3.",
        ],
        result: "Raising w from 1 to 1.2 cut the cost from 1.0 to 0.3. That comparison is the whole of training: try parameters, compute J, keep the better ones.",
      },
      {
        kind: "p",
        text: "Notice how much the largest miss dominates. The squared term of 4 carries four times the weight of a miss of 1. Squared error is a statement about what you care about: one large error is worse than several small ones.",
      },
      { kind: "lab", lab: "cost" },
      {
        kind: "caveat",
        title: "Squared error is a choice, not a law",
        text: "Squared error is the default for regression and it matches the assumption that misses are symmetric and roughly bell shaped. When they are not, it misleads. If one bad measurement is an outlier, its square can dominate the cost and drag the line toward it. That is why robust losses such as absolute error exist, and why week 3's handling of outliers matters. The specialization teaches squared error because it is differentiable, convex, and leads to a clean gradient.",
      },
      {
        kind: "p",
        text: "The cost is a function of the parameters, not of the data. The data is fixed; w and b move. Training means finding the point where J is smallest.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why are the residuals squared in the cost function?",
        options: [
          { id: "a", text: "So that positive and negative misses do not cancel out.", correct: true, why: "Summing raw residuals lets a positive miss cancel a negative one, and a line far off in both directions could score zero. Squaring removes the sign." },
          { id: "b", text: "Because squared numbers are always larger.", correct: false, why: "Squaring a miss below 1 makes it smaller. The point is the sign, plus the heavier penalty on big misses." },
          { id: "c", text: "Because the labels are squared too.", correct: false, why: "The labels are not squared anywhere in this cost." },
          { id: "d", text: "To make the cost an integer.", correct: false, why: "The cost is usually not an integer; with w = 1.2 above it was 0.3." },
        ],
      },
      {
        id: "q2",
        prompt: "Points (1, 2) and (3, 6), with f(x) = 2x + 0. What is J?",
        options: [
          { id: "a", text: "0", correct: true, why: "Predictions are 2 and 6, exactly the labels. Both residuals are 0, so the sum is 0 and J = 0." },
          { id: "b", text: "1", correct: false, why: "That would need a total squared miss of 4 across two points." },
          { id: "c", text: "2", correct: false, why: "Check the predictions: 2 times 1 is 2, and 2 times 3 is 6." },
          { id: "d", text: "4", correct: false, why: "Four would be the sum of squared misses if each miss were 1, but both are 0." },
        ],
      },
      {
        id: "q3",
        prompt: "What does dividing by m do in J?",
        options: [
          { id: "a", text: "It makes the cost independent of the number of examples, so costs from different sized datasets are comparable.", correct: true, why: "Without it a bigger dataset always looks worse, because the sum has more terms." },
          { id: "b", text: "It makes the cost a percentage.", correct: false, why: "A percentage would need the target values in the denominator." },
          { id: "c", text: "It makes training faster.", correct: false, why: "It scales the number, not the work of computing it." },
          { id: "d", text: "It removes the effect of outliers.", correct: false, why: "Outliers still dominate; the average just shrinks along with everything else." },
        ],
      },
      {
        id: "q4",
        prompt: "Why does the factor of 1/2 not change which parameters are best?",
        options: [
          { id: "a", text: "Because halving every value leaves the location of the minimum unchanged.", correct: true, why: "Multiplying a function by a positive constant stretches it vertically. The bottom stays at the same w and b." },
          { id: "b", text: "Because the 1/2 only applies to the last example.", correct: false, why: "It multiplies the whole sum." },
          { id: "c", text: "Because it cancels the m.", correct: false, why: "The m is separate; the 2 cancels the 2 that appears when the square is differentiated." },
          { id: "d", text: "Because costs are always between 0 and 1.", correct: false, why: "Costs can be large. With w = 0 on the five points above, J would be well above 1." },
        ],
      },
      {
        id: "q5",
        prompt: "One point is misrecorded with a price ten times too high. What does squared error do to the fitted line?",
        options: [
          { id: "a", text: "Nothing, because one point out of many is ignored.", correct: false, why: "Every point enters the sum. Nothing is ignored." },
          { id: "b", text: "It pulls the line toward that point, because its squared miss is huge.", correct: true, why: "A miss of ten units contributes a hundred to the sum. The line bends to reduce it, at the cost of the other points." },
          { id: "c", text: "It makes the cost negative.", correct: false, why: "Squares are never negative, so the cost cannot be." },
          { id: "d", text: "It reduces the number of training examples.", correct: false, why: "m is fixed by the data. Cleaning the data is a separate decision you make." },
        ],
      },
      {
        id: "q6",
        prompt: "The cost is described as a function of the parameters. What does that mean?",
        options: [
          { id: "a", text: "J changes when the training data changes.", correct: false, why: "That is true in general, but during training the data is held fixed and the parameters move." },
          { id: "b", text: "For a fixed dataset, J depends only on the values chosen for w and b.", correct: true, why: "That is the shape training works with: a surface over w and b whose height is the average squared miss." },
          { id: "c", text: "J is a parameter of the model.", correct: false, why: "J is computed from the parameters; it is not one of them." },
          { id: "d", text: "J must be recomputed by a person.", correct: false, why: "The training loop recomputes it automatically at every step." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w1u5",
    title: "The shape of the cost",
    kicker: "Course 1, Week 1, Unit 5",
    minutes: 5,
    summary: "Why the cost has one bottom, what that bottom means, and why a small cost on training data is not the goal.",
    covers: [
      "J as a curve over w",
      "J as a bowl over w and b",
      "Contour plots",
      "What the minimum does and does not promise",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Training needs a cost you can descend. That only works if the cost has a shape you can reason about, and squared error has the friendliest one there is.",
      },
      {
        kind: "analogy",
        text: "Hold b fixed and slide w. The cost traces a curve shaped like a valley: steep on both sides, flat at the bottom. Now let b move too, and the valley becomes a bowl. Finding the bottom of a bowl is easier than finding the bottom of a mountain range with many craters.",
      },
      {
        kind: "p",
        text: "With b fixed at zero, J depends on one number. Plot J against w and you get a U. Any w to the left of the bottom has a steeper cost than the bottom, and any w to the right does too.",
      },
      {
        kind: "figure",
        fig: "cost-curve",
        caption:
          "The cost as w changes, with b held fixed. Each dot is one candidate model, sitting at a height equal to its average squared miss. The lowest point is the best w for this b.",
      },
      {
        kind: "p",
        text: "With both parameters free, the picture needs three dimensions: w along one floor axis, b along the other, cost as height. The surface is a bowl with a single lowest point.",
      },
      {
        kind: "p",
        text: "You cannot draw that bowl on a flat page, so you slice it. A contour plot takes every point at the same height and joins them into a ring. Walking inward from one ring to the next is walking downhill.",
      },
      { kind: "h", text: "Reading a contour plot" },
      {
        kind: "steps",
        items: [
          { label: "One ring", text: "Every (w, b) on that ring gives exactly the same cost. A ridge, not a slope." },
          { label: "Rings closer together", text: "The cost rises faster there. The surface is steep in that direction." },
          { label: "Center", text: "The innermost point is the minimum. It is a point, not a ring, because the bowl has one bottom." },
        ],
      },
      { kind: "lab", lab: "cost" },
      {
        kind: "p",
        text: "The lab draws exactly this: a heat map of J over w and b for six house points. Lighter is cheaper. The dark blob is the pair of parameters that fits those six points best.",
      },
      { kind: "h", text: "What the minimum promises" },
      {
        kind: "caveat",
        title: "A low training cost is not the goal",
        text: "Minimizing J gives the parameters that fit the training data best. That is not the same as the parameters that predict new data best. A flexible enough model can drive J to zero and still be useless, which is overfitting, and weeks 2 and 3 of this course are largely about detecting it. For linear regression with squared error the bowl has one bottom, so training finds the global minimum. That guarantee comes from the shape of this particular cost, not from machine learning in general. Course 2's neural networks are not convex, and there the optimizer settles for a good local answer.",
      },
      {
        kind: "p",
        text: "The useful idea to carry forward is the picture, not the arithmetic. Parameters define a surface, and learning is a walk downhill on it. Everything in course 2 keeps that picture and changes the surface.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "With b fixed, what does the cost curve over w look like for linear regression with squared error?",
        options: [
          { id: "a", text: "A straight line.", correct: false, why: "The cost contains w squared, so it curves." },
          { id: "b", text: "A U shape with a single lowest point.", correct: true, why: "Squaring the miss makes J a quadratic in w, and a quadratic with a positive leading term is a U." },
          { id: "c", text: "A set of separate peaks.", correct: false, why: "There is one bottom, not many craters, which is exactly why training is easy here." },
          { id: "d", text: "A horizontal line.", correct: false, why: "The cost only stays flat if w has no effect on the predictions, which is not the case." },
        ],
      },
      {
        id: "q2",
        prompt: "On a contour plot of J, what does a single closed ring represent?",
        options: [
          { id: "a", text: "One parameter setting.", correct: false, why: "A single point is one setting. A ring holds many." },
          { id: "b", text: "All parameter pairs that give the same cost.", correct: true, why: "That is what a contour is: a level set, the points at equal height." },
          { id: "c", text: "The gradient.", correct: false, why: "The gradient is a direction and steepness, drawn as an arrow, not a ring." },
          { id: "d", text: "The training data.", correct: false, why: "The axes are w and b. The data is what produces the surface." },
        ],
      },
      {
        id: "q3",
        prompt: "Two points on a contour plot sit on rings that are very close together. What does that tell you?",
        options: [
          { id: "a", text: "The cost barely changes between them.", correct: false, why: "Close rings mean the cost changes quickly over a short distance." },
          { id: "b", text: "The surface is steep in that direction.", correct: true, why: "You gain a lot of height for little horizontal movement, which is a steep slope." },
          { id: "c", text: "Both points have the same cost.", correct: false, why: "Points on the same ring share a cost. Different rings do not." },
          { id: "d", text: "The minimum is between them.", correct: false, why: "The minimum is at the center of the rings, where they shrink to a point." },
        ],
      },
      {
        id: "q4",
        prompt: "For this cost function, why can training be confident it found the global minimum rather than a local one?",
        options: [
          { id: "a", text: "Because the dataset is large.", correct: false, why: "Size does not change the shape of the surface." },
          { id: "b", text: "Because the cost surface for linear regression with squared error has only one bottom.", correct: true, why: "The surface is convex, so any downhill walk ends at the single global minimum." },
          { id: "c", text: "Because gradient descent always finds global minima.", correct: false, why: "On a bumpy surface it can stop in a local dip. The guarantee comes from this cost's shape." },
          { id: "d", text: "Because the parameters are initialized at the minimum.", correct: false, why: "They start at a guess, often at zero, and walk from there." },
        ],
      },
      {
        id: "q5",
        prompt: "A model reaches J = 0 on its training set. What follows?",
        options: [
          { id: "a", text: "It will predict new examples perfectly.", correct: false, why: "Zero training cost means it fits the examples exactly. It says nothing about examples it has not seen, and often means it memorized noise." },
          { id: "b", text: "Nothing about new examples follows. It fits the training data perfectly and may generalize badly.", correct: true, why: "This is overfitting in one line. Performance has to be measured on held-out data." },
          { id: "c", text: "The model is broken and must be retrained.", correct: false, why: "A zero cost can also be legitimate, for example with more parameters than data points." },
          { id: "d", text: "The learning rate was too small.", correct: false, why: "The learning rate affects how training proceeds, not what a cost of zero implies." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w1u6",
    title: "Gradient descent",
    kicker: "Course 1, Week 1, Unit 6",
    minutes: 6,
    summary: "The algorithm that walks downhill: the gradient as a compass, the learning rate as a step size, and what goes wrong with each.",
    covers: [
      "The gradient descent update rule",
      "The derivative as slope",
      "The learning rate: too small, too large, just right",
      "Batch gradient descent for linear regression",
    ],
    blocks: [
      {
        kind: "lead",
        text: "You have a cost with one bottom and no formula for where it is. Gradient descent finds it by taking small steps downhill until the ground flattens.",
      },
      {
        kind: "analogy",
        text: "You are on a hillside in thick fog and want the valley floor. You cannot see it, but you can feel which way the ground slopes under your feet. Take a step that way, feel again, repeat. The step size is the learning rate. Too small and you are there at nightfall; too large and you stride past the bottom and up the far side.",
      },
      { kind: "h", text: "The update rule" },
      {
        kind: "formula",
        text: "w := w - alpha * dJ/dw      b := b - alpha * dJ/db",
        caption: "alpha is the learning rate. Both updates use the old values, then apply together.",
      },
      {
        kind: "p",
        text: "The derivative dJ/dw answers one question: if w rises a little, does J rise or fall, and how fast? Its sign gives the direction and its size gives the steepness.",
      },
      {
        kind: "p",
        text: "If the slope is positive, J rises to the right, so you move left: subtract. If the slope is negative, J falls to the right, so you move right: subtracting a negative adds. One minus sign handles both directions.",
      },
      {
        kind: "figure",
        fig: "descent-path",
        caption:
          "The same walk on the cost curve and on its contour plot. Each arrow is one update, perpendicular to the contour, shrinking as the slope flattens near the bottom.",
      },
      {
        kind: "p",
        text: "For linear regression with squared error the derivatives work out cleanly, which is why the 1/2 was worth including.",
      },
      {
        kind: "formula",
        text: "dJ/dw = (1/m) * sum of (f(x^(i)) - y^(i)) * x^(i)      dJ/db = (1/m) * sum of (f(x^(i)) - y^(i))",
        caption: "Each residual is weighted by the input it belongs to. That is the only difference between the two.",
      },
      {
        kind: "example",
        title: "Three steps on one parameter",
        steps: [
          "Cost J(w) = (w - 3)^2, whose derivative is 2(w - 3). The bottom is at w = 3.",
          "Start at w = 0, alpha = 0.1. Slope is 2(0 - 3) = -6. Update: w = 0 - 0.1 times (-6) = 0.6.",
          "Next slope is 2(0.6 - 3) = -4.8. Update: w = 0.6 + 0.48 = 1.08.",
          "Third step: slope -3.84, w = 1.08 + 0.384 = 1.464.",
        ],
        result: "Each step gets shorter as the slope flattens. The walk approaches 3 without overshooting: 0, 0.6, 1.08, 1.46, and onward.",
      },
      { kind: "h", text: "Choosing the learning rate" },
      {
        kind: "list",
        items: [
          "Too small: every step is tiny, so training takes far longer than it needs to. The cost still falls, which is why a slow run looks like progress.",
          "Too large: the step jumps past the bottom, the next slope is steeper, the step grows, and the cost climbs until it blows up to infinity.",
          "Just right: the cost falls on every iteration and settles. On this convex cost, a rate under the instability threshold always converges.",
        ],
      },
      {
        kind: "p",
        text: "A rate that is too large often shows as a cost that decreases for a few steps and then jumps upward. Watching the cost per iteration is how you catch it, which is exactly what the next lab does.",
      },
      { kind: "lab", lab: "gradient" },
      { kind: "lab", lab: "lr" },
      { kind: "h", text: "The loop, in code" },
      {
        kind: "code",
        title: "Batch gradient descent for linear regression",
        text: "w, b = 0.0, 0.0\nalpha = 0.01\nfor step in range(1000):\n    errors = [w * x + b - y for x, y in data]\n    dw = sum(e * x for e, (x, _) in zip(errors, data)) / len(data)\n    db = sum(errors) / len(data)\n    w -= alpha * dw\n    b -= alpha * db",
      },
      {
        kind: "p",
        text: "This version is called batch gradient descent because each step looks at every training example before moving. That is accurate and slow on large data, which is the problem week 2 solves with vectorization and mini-batches.",
      },
      {
        kind: "caveat",
        title: "Where the guarantee stops",
        text: "Gradient descent finds the global minimum only because this cost is convex. Course 2's neural networks have non-convex costs with many local dips and flat regions, so the walk can stop somewhere that is not the best possible answer. It still works well in practice, but the reason is different: high dimensional surfaces tend to have few truly bad local minima. Do not carry the convex guarantee forward as if it were a general property of gradient descent.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "In w := w - alpha * dJ/dw, why is the derivative subtracted?",
        options: [
          { id: "a", text: "Because a positive derivative means the cost rises as w rises, so w should move the other way.", correct: true, why: "The sign of the derivative points uphill. Subtracting it moves downhill in both cases." },
          { id: "b", text: "Because derivatives are always negative.", correct: false, why: "They can be positive, negative or zero." },
          { id: "c", text: "To keep w positive.", correct: false, why: "Parameters can legitimately be negative." },
          { id: "d", text: "Because alpha must be negative.", correct: false, why: "alpha is positive. The sign comes from the derivative." },
        ],
      },
      {
        id: "q2",
        prompt: "J(w) = (w - 4)^2, start at w = 0, alpha = 0.1. What is w after one step?",
        options: [
          { id: "a", text: "0.4", correct: false, why: "That drops the factor of 2 in the derivative. The derivative of (w - 4)^2 is 2(w - 4)." },
          { id: "b", text: "0.8", correct: true, why: "Slope is 2(0 - 4) = -8, so w = 0 - 0.1 times (-8) = 0.8." },
          { id: "c", text: "4.0", correct: false, why: "That is the bottom, which one step does not reach." },
          { id: "d", text: "-0.8", correct: false, why: "That moves away from the bottom, which is the sign of a subtracted derivative applied wrongly." },
        ],
      },
      {
        id: "q3",
        prompt: "The cost falls for four iterations, then jumps up and keeps climbing. What is the most likely cause?",
        options: [
          { id: "a", text: "The learning rate is too large.", correct: true, why: "Each overshoot lands on a steeper slope, so the next step is bigger. The walk diverges." },
          { id: "b", text: "The learning rate is too small.", correct: false, why: "A small rate gives slow, steady progress and never causes a jump upward." },
          { id: "c", text: "The data has too few examples.", correct: false, why: "Data size affects the surface, but a sudden climb mid-run points at the step size." },
          { id: "d", text: "The model has too many parameters.", correct: false, why: "This model has two, and the symptom is specific to the step size." },
        ],
      },
      {
        id: "q4",
        prompt: "At the minimum, what is the gradient?",
        options: [
          { id: "a", text: "Zero, so the update leaves the parameters where they are.", correct: true, why: "A flat slope gives no direction to move. Gradient descent converges because the steps shrink to nothing there." },
          { id: "b", text: "One, so the step is exactly alpha.", correct: false, why: "A slope of one means the cost is still falling steeply." },
          { id: "c", text: "Undefined, so training must be stopped by hand.", correct: false, why: "For a quadratic the derivative exists everywhere, including the bottom." },
          { id: "d", text: "Negative, so w keeps growing.", correct: false, why: "At the bottom the slope is zero, not negative." },
        ],
      },
      {
        id: "q5",
        prompt: "Why is this called batch gradient descent?",
        options: [
          { id: "a", text: "Because it processes a batch of parameters at once.", correct: false, why: "There are only two parameters here, and both are updated every step regardless." },
          { id: "b", text: "Because each step uses all m training examples before updating.", correct: true, why: "The whole batch is summed. Mini-batch and stochastic variants use subsets, which is week 2 and course 2 material." },
          { id: "c", text: "Because the data is stored in batches on disk.", correct: false, why: "Storage layout is unrelated to the name." },
          { id: "d", text: "Because it trains several models in parallel.", correct: false, why: "One model, one set of parameters." },
        ],
      },
      {
        id: "q6",
        prompt: "What does alpha control, exactly?",
        options: [
          { id: "a", text: "How far along the slope each step moves.", correct: true, why: "The step length is alpha times the slope: large slope or large alpha both mean a bigger jump." },
          { id: "b", text: "The number of iterations.", correct: false, why: "You set that separately, or stop when the cost stops changing." },
          { id: "c", text: "Which direction is downhill.", correct: false, why: "The derivative's sign gives the direction. Alpha only scales the distance." },
          { id: "d", text: "The starting values of w and b.", correct: false, why: "Those are the initialization, chosen before training." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },
];
