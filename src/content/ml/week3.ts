import type { Unit } from "../types";

const C1 = "https://www.coursera.org/learn/machine-learning";

export const week3: Unit[] = [
  {
    id: "c1w3u1",
    title: "Why a straight line cannot classify",
    kicker: "Course 1, Week 3, Unit 1",
    minutes: 5,
    summary: "Regression predicts a number. Classification predicts a category, and the difference breaks the model from weeks 1 and 2.",
    covers: [
      "Classification problems and binary labels",
      "Two ways linear regression fails here",
      "The threshold idea",
      "What a classifier should output instead",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Everything so far predicted a number. Classification predicts a category, and the same model fails at it for two separate reasons.",
      },
      {
        kind: "analogy",
        text: "Asking a straight line to decide yes or no is like asking a thermometer to answer a yes-or-no question. It will give you a number, and you will be tempted to read a verdict into it. The number was never the point.",
      },
      {
        kind: "p",
        text: "A binary classification problem has two labels, usually written 0 and 1: benign or malignant, spam or not, will repay or will default.",
      },
      {
        kind: "p",
        text: "The temptation is to fit a line to the 0s and 1s and call anything above 0.5 a yes. It almost works, which is what makes the failure interesting.",
      },
      { kind: "h", text: "Failure one: the outlier" },
      {
        kind: "p",
        text: "Add one positive example far to the right, with a large input, and a least squares line tilts toward it. The threshold moves with it, and examples that were classified correctly are now wrong.",
      },
      {
        kind: "p",
        text: "Nothing about those examples changed. One new data point moved the boundary. A classifier should not be that fragile.",
      },
      { kind: "h", text: "Failure two: the output has no bounds" },
      {
        kind: "p",
        text: "A line keeps going. For a large enough input it predicts 1.4, or minus 0.3, and neither is a category.",
      },
      {
        kind: "p",
        text: "You can clip the output, but then the model is doing two jobs badly: fitting a line and pretending the line is a probability.",
      },
      {
        kind: "caveat",
        title: "Why this matters beyond tidiness",
        text: "The real problem is that a straight line treats the labels as numbers with a distance between them. It treats being wrong in the confident direction as much worse than being wrong in the other, which is not a fact about spam. The fix is to model the probability of the label instead, and to fit that model with a cost suited to probabilities. That is the rest of this week.",
      },
      {
        kind: "p",
        text: "So the target changes. Instead of predicting y directly, the model predicts the probability that y is 1, given the inputs. The category is then a decision made on top of that number.",
      },
      { kind: "lab", lab: "boundary" },
      {
        kind: "p",
        text: "The lab shows the shape of the problem: points in two colors and a line you can move. Move it and watch how many points fall on the wrong side. That count is what the rest of the week learns to minimize.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why is linear regression a poor choice for binary classification?",
        options: [
          { id: "a", text: "Because its output is unbounded and one outlier can move the decision boundary.", correct: true, why: "Both failures come from fitting a line to 0s and 1s: predictions can leave the range of a probability, and a single far example tilts the line." },
          { id: "b", text: "Because it cannot handle more than one feature.", correct: false, why: "Week 2 handled many features, and it still fails here for a different reason." },
          { id: "c", text: "Because gradient descent does not work on it.", correct: false, why: "Gradient descent works fine on the squared error cost. The model is the problem, not the optimizer." },
          { id: "d", text: "Because the labels are not numbers.", correct: false, why: "They are encoded as 0 and 1, which is exactly what lets a line be fitted badly." },
        ],
      },
      {
        id: "q2",
        prompt: "A line fitted to a classification problem predicts 1.4 for one example. What does that tell you?",
        options: [
          { id: "a", text: "The example is certainly positive.", correct: false, why: "A prediction above 1 is not more certain than 1. It is a sign that the model's range does not match the problem." },
          { id: "b", text: "The model's output is not a probability and cannot be read as one.", correct: true, why: "Probabilities live between 0 and 1. An unbounded output has to be forced into that range somehow, which is the job of the sigmoid." },
          { id: "c", text: "The features are unscaled.", correct: false, why: "Scaling changes the numbers, not the fact that a line is unbounded." },
          { id: "d", text: "The learning rate was too large.", correct: false, why: "This is a property of the model family, not of training." },
        ],
      },
      {
        id: "q3",
        prompt: "One new positive example with a very large input is added, and previously correct classifications become wrong. What is happening?",
        options: [
          { id: "a", text: "The least squares line tilts toward the new point, moving the threshold.", correct: true, why: "Squared error gives the far example a huge penalty, so the line rotates to accommodate it." },
          { id: "b", text: "The dataset is now imbalanced.", correct: false, why: "One example does not change the balance enough to explain a shifted boundary." },
          { id: "c", text: "The cost function is non-convex.", correct: false, why: "Squared error here is convex. The failure is fragility, not optimization." },
          { id: "d", text: "The labels were flipped.", correct: false, why: "Nothing was mislabeled; the model simply moved." },
        ],
      },
      {
        id: "q4",
        prompt: "What should a classifier output before you decide the label?",
        options: [
          { id: "a", text: "An estimate of the probability that the label is 1.", correct: true, why: "A probability between 0 and 1 carries the confidence, and a threshold turns it into a decision." },
          { id: "b", text: "The label itself, with no intermediate number.", correct: false, why: "A hard label throws away the confidence, which matters when the cost of each kind of error differs." },
          { id: "c", text: "A distance from the boundary in feature units.", correct: false, why: "That is not calibrated across features and has no probability meaning." },
          { id: "d", text: "Any real number, with 0.5 as the split.", correct: false, why: "That is the linear regression approach this unit is arguing against." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w3u2",
    title: "Logistic regression and the sigmoid",
    kicker: "Course 1, Week 3, Unit 2",
    minutes: 6,
    summary: "Keep the straight-line score, then squash it into a probability with one function that never leaves 0 and 1.",
    covers: [
      "The sigmoid function",
      "Logistic regression as a weighted sum inside a sigmoid",
      "Reading the output as a probability",
      "The threshold and the cost of moving it",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Logistic regression keeps the weighted sum from week 2 and passes it through one extra step that squeezes any number into the range 0 to 1.",
      },
      {
        kind: "analogy",
        text: "Think of a dimmer switch with soft ends. Turn it far one way and the light is fully on; far the other way, fully off. Near the middle, small turns change the brightness a lot. The sigmoid is that curve: it never overshoots fully on or fully off, and it is most sensitive in the middle.",
      },
      {
        kind: "formula",
        text: "z = w . x + b      g(z) = 1 / (1 + e to the power -z)      f(x) = g(z)",
        caption: "g is the sigmoid. Its output is always strictly between 0 and 1.",
      },
      {
        kind: "figure",
        fig: "sigmoid",
        caption:
          "The sigmoid. Large positive z approaches 1, large negative z approaches 0, and z = 0 gives exactly 0.5. The curve is steepest at the middle and flat at both ends.",
      },
      {
        kind: "p",
        text: "The weighted sum z still does the work. Logistic regression changes only what you do with it: a monotone squash that maps the whole real line into a probability.",
      },
      { kind: "h", text: "Reading the output" },
      {
        kind: "p",
        text: "The output is read as the model's estimate that y is 1. A value of 0.7 means the model thinks a positive label is more likely than not, with the confidence that number implies.",
      },
      {
        kind: "example",
        title: "Three scores through the sigmoid",
        steps: [
          "Take w = 1 and b = 0 with one feature. Then z = x.",
          "At x = 0, z = 0, so g(0) = 1 / (1 + 1) = 0.5. Exactly a coin flip.",
          "At x = 2, z = 2, so g(2) = 1 / (1 + 0.135) = 0.88.",
          "At x = -2, z = -2, so g(-2) = 1 / (1 + 7.39) = 0.12.",
        ],
        result: "The score of 2 became a probability of 0.88, and -2 became 0.12. Symmetric inputs give symmetric probabilities around 0.5.",
      },
      {
        kind: "p",
        text: "Note what the model does not do: it never says 1 or 0. The hard label is a decision you make afterward, by comparing the probability with a threshold.",
      },
      { kind: "h", text: "The threshold is a choice, not a law" },
      {
        kind: "p",
        text: "The default threshold is 0.5, which is right when both kinds of mistake cost the same. They rarely do.",
      },
      {
        kind: "p",
        text: "For a cancer screen, a missed case is far worse than a false alarm, so you lower the threshold and accept more false alarms. For a spam filter that deletes mail, you raise it.",
      },
      {
        kind: "caveat",
        title: "A probability estimate is only as good as its calibration",
        text: "Logistic regression outputs a number in 0 to 1, and it is tempting to read 0.9 as a 90 percent chance. That reading holds only if the model is calibrated, meaning that among all examples scored 0.9, about 90 percent really are positive. Calibration is a separate property from accuracy, it can be checked on held-out data, and it can be fixed afterward. The course does not cover it, and a model can be accurate and badly calibrated at the same time.",
      },
      {
        kind: "p",
        text: "One more thing worth noticing: the sigmoid is the same function used as an activation in course 2's neural networks. It is the same squashing idea, reused.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does the sigmoid do to the weighted sum z?",
        options: [
          { id: "a", text: "Maps it into the interval between 0 and 1.", correct: true, why: "Any real number becomes a number strictly between 0 and 1, which can be read as a probability." },
          { id: "b", text: "Rounds it to 0 or 1.", correct: false, why: "There is no rounding. The output approaches the ends but never reaches them." },
          { id: "c", text: "Squares it to remove the sign.", correct: false, why: "Squaring is a different operation and would not give a probability." },
          { id: "d", text: "Scales it to have mean zero.", correct: false, why: "That is standardization, a data preprocessing step." },
        ],
      },
      {
        id: "q2",
        prompt: "With z = 0, what is the output of logistic regression?",
        options: [
          { id: "a", text: "0", correct: false, why: "That would mean certainly negative, which the sigmoid never outputs." },
          { id: "b", text: "0.5", correct: true, why: "g(0) = 1 / (1 + e to the 0) = 1 / 2. Exactly even odds." },
          { id: "c", text: "1", correct: false, why: "That would mean certainly positive." },
          { id: "d", text: "It depends on the number of features.", correct: false, why: "z already summarizes the features. At z = 0 the answer is always 0.5." },
        ],
      },
      {
        id: "q3",
        prompt: "A screening test must not miss cases. What do you do with the threshold?",
        options: [
          { id: "a", text: "Lower it, so more examples are flagged positive.", correct: true, why: "A lower threshold trades false alarms for fewer missed cases, which is the right trade when a miss is worse." },
          { id: "b", text: "Raise it, so only confident cases are flagged.", correct: false, why: "That increases missed cases, the opposite of what is needed." },
          { id: "c", text: "Leave it at 0.5, since that is the model's output.", correct: false, why: "0.5 is only right when both errors cost the same." },
          { id: "d", text: "Change the sigmoid for a different function.", correct: false, why: "The threshold is a decision setting; the model's probabilities do not need to change." },
        ],
      },
      {
        id: "q4",
        prompt: "Which statement about logistic regression's output is correct?",
        options: [
          { id: "a", text: "It is a probability estimate, and its calibration is a separate question from its accuracy.", correct: true, why: "A model can rank examples well and still produce poorly calibrated numbers." },
          { id: "b", text: "It is a hard label once training finishes.", correct: false, why: "The label comes from applying a threshold to the probability." },
          { id: "c", text: "It is a distance from the decision boundary.", correct: false, why: "The signed distance relates to z, not to the squashed probability." },
          { id: "d", text: "It is guaranteed to be exactly the true probability.", correct: false, why: "It is an estimate from a limited model on limited data. It can be wrong in both directions." },
        ],
      },
      {
        id: "q5",
        prompt: "Why does logistic regression keep the weighted sum rather than replace it?",
        options: [
          { id: "a", text: "Because a weighted sum is the simplest score that combines features, and the sigmoid only changes its range.", correct: true, why: "The model still needs a way to combine features. Squashing is added on top, not instead." },
          { id: "b", text: "Because the weighted sum is already a probability.", correct: false, why: "It is unbounded and can be any real number." },
          { id: "c", text: "Because the sigmoid cannot take more than one input.", correct: false, why: "The sigmoid takes one number, which is exactly why the features are combined first." },
          { id: "d", text: "Because gradient descent needs a linear model.", correct: false, why: "Gradient descent works on the composed function; the cost is not linear in the weights." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w3u3",
    title: "Decision boundaries",
    kicker: "Course 1, Week 3, Unit 3",
    minutes: 5,
    summary: "Where the model changes its mind, and how adding powers turns a straight boundary into a curve.",
    covers: [
      "The boundary as the set where z equals zero",
      "Linear boundaries",
      "Curved boundaries from polynomial features",
      "Why the boundary is not the model",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The decision boundary is the line where the model stops changing its mind. It comes from the parameters, not from the data.",
      },
      {
        kind: "analogy",
        text: "A border on a map. Nobody drew the border by walking the country; it is where one rule stops applying and another begins. The map of the data does not contain the border. The rule does.",
      },
      {
        kind: "p",
        text: "With a threshold of 0.5, the model predicts 1 when its probability is above a half. Since the sigmoid passes 0.5 exactly at z = 0, the boundary is the set of points where the weighted sum is zero.",
      },
      {
        kind: "formula",
        text: "boundary: w . x + b = 0",
        caption: "On one side z is positive, on the other negative, and the probability sits either side of 0.5.",
      },
      { kind: "h", text: "Two features, one line" },
      {
        kind: "p",
        text: "With two features the equation is w1 x1 + w2 x2 + b = 0, which is a straight line in the plane. Points on one side are predicted positive and points on the other negative.",
      },
      {
        kind: "p",
        text: "The boundary is fixed once training picks w and b. New data does not move it. That is why a boundary drawn on a plot is a picture of the model, not a picture of the dataset.",
      },
      { kind: "lab", lab: "boundary" },
      {
        kind: "p",
        text: "In the lab the line is the boundary and the points are the data. Move the line and watch the count of points on the wrong side. Training is the search for the line that makes that count, weighted by the cost, as small as it can be.",
      },
      { kind: "h", text: "Curved boundaries without a new model" },
      {
        kind: "p",
        text: "A straight boundary fails whenever the positive examples sit in the middle of the negatives, or wrap around them. The fix is the one from week 2: add powers and products as features.",
      },
      {
        kind: "formula",
        text: "z = w1 x1 + w2 x2 + w3 x1^2 + w4 x2^2 + b",
        caption: "Still logistic regression. The boundary is now a circle or an ellipse.",
      },
      {
        kind: "example",
        title: "Reading a circular boundary",
        steps: [
          "Take w1 = 0, w2 = 0, w3 = 1, w4 = 1, b = -1, with z = x1^2 + x2^2 - 1.",
          "The boundary is where z = 0, so x1^2 + x2^2 = 1: a circle of radius 1.",
          "A point at (0.6, 0.6) has z = 0.36 + 0.36 - 1 = -0.28, so the probability is below 0.5.",
          "A point at (1.0, 0.8) has z = 1 + 0.64 - 1 = 0.64, so the probability is above 0.5.",
        ],
        result: "The model has no idea what a circle is. It only knows a weighted sum, and the sum happens to be zero on a circle.",
      },
      {
        kind: "caveat",
        title: "A flexible boundary is not automatically better",
        text: "Enough polynomial terms can draw a boundary around any set of points, including the noise. A boundary that threads between individual examples has learned the training set, not the pattern, and it will fail on the next patient or the next email. This is overfitting, the next unit's subject, and the answer to it is regularization two units from now. Until then, the only honest test of a boundary is data the model never saw.",
      },
      {
        kind: "p",
        text: "One more distinction worth keeping. A straight boundary is a property of the model, and a curved one is a property of the features. Nothing about logistic regression changed between them.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "With a 0.5 threshold, what is the decision boundary?",
        options: [
          { id: "a", text: "The set of points where the weighted sum z equals zero.", correct: true, why: "The sigmoid passes 0.5 exactly at z = 0, so the boundary is that equation." },
          { id: "b", text: "The set of points where the probability equals 1.", correct: false, why: "The sigmoid never reaches 1 for a finite z, so no such set exists." },
          { id: "c", text: "The average of the positive and negative examples.", correct: false, why: "The boundary comes from the parameters, not from a computed average of the data." },
          { id: "d", text: "The points closest to the origin.", correct: false, why: "Distance from the origin only matters when the features are exactly that distance." },
        ],
      },
      {
        id: "q2",
        prompt: "You add x1 squared and x2 squared as features. What happens to the boundary?",
        options: [
          { id: "a", text: "It can become curved, while the model stays logistic regression.", correct: true, why: "The weighted sum is still linear in the parameters; the features are curved functions of the inputs." },
          { id: "b", text: "The model stops being a classifier.", correct: false, why: "The output is still a probability with a threshold." },
          { id: "c", text: "The boundary must stay straight.", correct: false, why: "That is the case without the new features." },
          { id: "d", text: "The sigmoid is replaced.", correct: false, why: "The squashing function is unchanged." },
        ],
      },
      {
        id: "q3",
        prompt: "With z = x1^2 + x2^2 - 1, what is the boundary?",
        options: [
          { id: "a", text: "The line x1 + x2 = 1.", correct: false, why: "That ignores the squares, which is what makes this a curve." },
          { id: "b", text: "The circle of radius 1.", correct: true, why: "Setting z to zero gives x1^2 + x2^2 = 1." },
          { id: "c", text: "The point (1, 1).", correct: false, why: "That gives z = 1, which is well inside the positive region." },
          { id: "d", text: "There is no boundary, since squares are positive.", correct: false, why: "The squares are positive but b is negative, so the sum crosses zero." },
        ],
      },
      {
        id: "q4",
        prompt: "New training data arrives. Does the decision boundary move by itself?",
        options: [
          { id: "a", text: "Yes, the boundary follows the data.", correct: false, why: "The boundary is a picture of the current parameters. Until you retrain, it is fixed." },
          { id: "b", text: "No, it stays where the parameters put it until the model is retrained.", correct: true, why: "The boundary is defined by w and b, which only change during training." },
          { id: "c", text: "Yes, but only for polynomial features.", correct: false, why: "Nothing about the boundary is dynamic." },
          { id: "d", text: "Only if the threshold changes.", correct: false, why: "Changing the threshold moves the boundary, but new data alone does not." },
        ],
      },
      {
        id: "q5",
        prompt: "A boundary threads between individual points, classifying every training example correctly. What is the concern?",
        options: [
          { id: "a", text: "It has likely learned the noise and will do worse on new data.", correct: true, why: "A boundary that bends to reach every point is fitting accidents in the training set." },
          { id: "b", text: "Nothing: perfect training accuracy is the goal.", correct: false, why: "Training accuracy is not the goal, and a perfect score is often a warning." },
          { id: "c", text: "The sigmoid must be wrong.", correct: false, why: "The sigmoid is unchanged; the complexity is in the features and weights." },
          { id: "d", text: "The learning rate was too small.", correct: false, why: "This is a model complexity problem, not an optimization one." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w3u4",
    title: "The cost function for logistic regression",
    kicker: "Course 1, Week 3, Unit 4",
    minutes: 6,
    summary: "Squared error makes a wobbly cost here. The fix is a cost built from logarithms that punishes confident mistakes.",
    covers: [
      "Why squared error fails for logistic regression",
      "The log loss for one example",
      "The single-line cost over all examples",
      "The gradient, which looks familiar",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Put the sigmoid inside the squared error cost and the bowl disappears. The cost becomes wobbly, with many dips, and gradient descent can settle in a bad one.",
      },
      {
        kind: "analogy",
        text: "A confident wrong answer should be expensive. Squared error charges almost nothing for a confidently wrong classification, because the sigmoid's output is already near the edge and squaring a small gap is smaller still. Log loss charges a lot, and that difference is what makes the surface smooth enough to descend.",
      },
      { kind: "h", text: "Why the old cost fails" },
      {
        kind: "p",
        text: "The squared error cost is not convex once the sigmoid sits inside it. Convexity was the guarantee that made week 1 easy, and losing it means gradient descent's answer depends on where it started.",
      },
      {
        kind: "p",
        text: "So logistic regression uses a different cost, one built for probabilities. It is called log loss, or cross entropy.",
      },
      { kind: "h", text: "The cost for one example" },
      {
        kind: "formula",
        text: "if y = 1:  loss = -log(f(x))        if y = 0:  loss = -log(1 - f(x))",
        caption: "f(x) is the model's probability. The minus sign makes the loss positive.",
      },
      {
        kind: "example",
        title: "What a confident mistake costs",
        steps: [
          "True label 1, model says 0.99: loss = -log(0.99) = 0.01. Almost free, and correctly so.",
          "True label 1, model says 0.5: loss = -log(0.5) = 0.69. A real but modest charge.",
          "True label 1, model says 0.01: loss = -log(0.01) = 4.61. Expensive, because the model was confident and wrong.",
          "True label 0, model says 0.99: loss = -log(0.01) = 4.61. The same charge, in the other direction.",
        ],
        result: "The cost rises steeply as confidence in the wrong answer grows, and approaches zero when the model is confident and right.",
      },
      {
        kind: "p",
        text: "Two cases are awkward to write twice, so they are combined into one expression using y as a switch. When y is 1 the second term vanishes, and when y is 0 the first does.",
      },
      {
        kind: "formula",
        text: "loss = -y log(f(x)) - (1 - y) log(1 - f(x))",
        caption: "One line, both cases.",
      },
      {
        kind: "p",
        text: "Averaged over the m examples, that is the cost J(w, b). It is convex for logistic regression, so the single-bottom guarantee returns.",
      },
      { kind: "h", text: "The gradient looks familiar" },
      {
        kind: "formula",
        text: "dJ/dw_j = (1/m) * sum of (f(x^(i)) - y^(i)) * x_j^(i)",
        caption: "The same shape as linear regression, with f now the sigmoid.",
      },
      {
        kind: "p",
        text: "The derivative of the sigmoid and the derivative of the log cancel almost completely, which is why the result is this clean. That cancellation is a large part of why logistic regression stayed the default classifier for decades.",
      },
      {
        kind: "caveat",
        title: "Why not just clip the probabilities",
        text: "If the only problem were log(0), clipping the probability to a tiny value would fix the arithmetic. It does not fix the model. Clipping flattens the cost for confidently wrong examples, so the optimizer stops caring about exactly the cases it should care about most, and the surface is no longer convex. The log form is chosen for its shape, not to avoid an error message.",
      },
      {
        kind: "p",
        text: "With a convex cost and a gradient that looks like the one from week 1, the same loop from week 2 trains this model. What changes is the model, not the machinery.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why is squared error a poor cost for logistic regression?",
        options: [
          { id: "a", text: "With the sigmoid inside, the cost is not convex, so gradient descent can settle in a poor dip.", correct: true, why: "Convexity is what guaranteed a single bottom in week 1. The sigmoid destroys it for this cost." },
          { id: "b", text: "Because it cannot be differentiated.", correct: false, why: "It can, and that is exactly why it was tried." },
          { id: "c", text: "Because it gives negative costs.", correct: false, why: "Squares are never negative." },
          { id: "d", text: "Because it only works with one feature.", correct: false, why: "Feature count is irrelevant to the failure." },
        ],
      },
      {
        id: "q2",
        prompt: "True label 1, model outputs 0.01. What is the loss?",
        options: [
          { id: "a", text: "About 0.01", correct: false, why: "That is the loss for a confident correct answer, not this one." },
          { id: "b", text: "About 4.61", correct: true, why: "-log(0.01) is about 4.61. Confident and wrong is expensive." },
          { id: "c", text: "About 0.69", correct: false, why: "That is the loss at a probability of 0.5." },
          { id: "d", text: "Zero, since the model gave a probability.", correct: false, why: "The loss measures how far that probability is from the label." },
        ],
      },
      {
        id: "q3",
        prompt: "In loss = -y log(f) - (1 - y) log(1 - f), what happens when y = 0?",
        options: [
          { id: "a", text: "The first term vanishes and the second remains.", correct: true, why: "Multiplying by y = 0 removes the first term, and (1 - y) = 1 keeps the second." },
          { id: "b", text: "Both terms vanish.", correct: false, why: "The second term stays, and it is the one that matters for a negative label." },
          { id: "c", text: "The loss becomes negative.", correct: false, why: "Both terms carry a minus sign and a logarithm of a number below 1, so the result is positive." },
          { id: "d", text: "The formula is invalid for y = 0.", correct: false, why: "It is written precisely to handle both values." },
        ],
      },
      {
        id: "q4",
        prompt: "How does the logistic regression gradient compare with the linear regression one?",
        options: [
          { id: "a", text: "Same form, with the prediction now coming from the sigmoid.", correct: true, why: "Both are the average of residual times input. The derivative of the sigmoid cancels the log's derivative." },
          { id: "b", text: "It has an extra logarithm in it.", correct: false, why: "The logarithms disappear in the differentiation." },
          { id: "c", text: "It cannot be written in closed form.", correct: false, why: "It is a clean closed form." },
          { id: "d", text: "It has no 1/m factor.", correct: false, why: "The average over examples is still there." },
        ],
      },
      {
        id: "q5",
        prompt: "Why not simply clip a probability of 0 to 0.000001 and keep squared error?",
        options: [
          { id: "a", text: "Clipping flattens the cost for confidently wrong examples, so the optimizer stops correcting them.", correct: true, why: "The clipped region has no slope, which means no gradient and no correction." },
          { id: "b", text: "Clipping is not allowed in Python.", correct: false, why: "It is trivially allowed and is not the issue." },
          { id: "c", text: "It would make the cost convex when it should not be.", correct: false, why: "The problem is the opposite: the surface stays badly shaped." },
          { id: "d", text: "It would change the labels.", correct: false, why: "The labels are untouched by clipping the model's output." },
        ],
      },
      {
        id: "q6",
        prompt: "What does log loss do to a confident correct answer?",
        options: [
          { id: "a", text: "Charges almost nothing.", correct: true, why: "The logarithm of a probability near 1 is near 0, so the loss is small." },
          { id: "b", text: "Charges the maximum.", correct: false, why: "The maximum charge is for confident wrong answers." },
          { id: "c", text: "Charges the same as any other correct answer.", correct: false, why: "The cost depends on the probability, so confident and barely-correct differ." },
          { id: "d", text: "Makes the loss negative.", correct: false, why: "Logarithms of numbers below 1 are negative, and the leading minus sign makes the loss positive." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w3u5",
    title: "Overfitting",
    kicker: "Course 1, Week 3, Unit 5",
    minutes: 5,
    summary: "The model that aces the training set and fails in the world, how to see it, and what to do about it.",
    covers: [
      "Underfitting and overfitting",
      "How a low training error can be bad news",
      "What makes overfitting likely",
      "The three responses",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A model can be too simple or too flexible. The flexible failure is more dangerous, because it looks like success on every number you can easily compute.",
      },
      {
        kind: "analogy",
        text: "A student who memorizes last year's exam answers scores perfectly on last year's paper and freezes on this year's. The knowledge did not transfer; the answers did. A model with too many powers does the same thing with data points.",
      },
      {
        kind: "figure",
        fig: "under-over",
        caption:
          "One feature, three fits. The line on the left is too rigid, the middle curve follows the trend, and the curve on the right passes through every point while swinging wildly between them.",
      },
      { kind: "h", text: "Two failures, one axis" },
      {
        kind: "list",
        items: [
          "Underfitting, or high bias: the model is too simple for the pattern, so it misses on training data and on new data alike.",
          "Overfitting, or high variance: the model is flexible enough to follow the noise, so it fits the training data and misses on new data.",
          "In between: it follows the trend and ignores the accidents.",
        ],
      },
      {
        kind: "p",
        text: "The signature of overfitting is a large gap between training performance and performance on data the model has never seen. Both numbers are needed to see it.",
      },
      {
        kind: "p",
        text: "Training error alone will never reveal it, because overfitting drives training error down. That is why every honest evaluation in this course is done on held-out data.",
      },
      { kind: "h", text: "What makes it likely" },
      {
        kind: "p",
        text: "Too many features relative to the number of examples is the classic cause. A model with more parameters than data points can fit any labels at all, including random ones.",
      },
      {
        kind: "p",
        text: "High-degree polynomials, long lists of engineered features, and deep networks all move in the same direction: more flexibility, more capacity to memorize.",
      },
      {
        kind: "caveat",
        title: "Fitting random labels is a real diagnostic",
        text: "If you replace the labels in your training set with random ones and the model still reaches a very low training error, the model has more capacity than the problem can justify. That experiment is a standard check in practice, and it is worth knowing before you trust a suspiciously good training score. A model that can memorize noise will, given the chance.",
      },
      { kind: "h", text: "The three responses" },
      {
        kind: "steps",
        items: [
          { label: "More data", text: "The most reliable fix, when it is available. More examples make memorizing harder than generalizing." },
          { label: "Fewer features", text: "Drop the ones that are not carrying real signal. Cheaper than collecting data, and it needs judgment." },
          { label: "Regularization", text: "Keep the features and penalize large weights. This is the next unit, and it is the one the course builds toward." },
        ],
      },
      {
        kind: "p",
        text: "Noticing which of the two failures you have comes first, because the fixes point in opposite directions. Adding features to an overfitting model makes it worse; removing them from an underfitting one does too.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "A model has a training error near zero and a much higher error on held-out data. What is this?",
        options: [
          { id: "a", text: "Overfitting, or high variance.", correct: true, why: "The gap between the two errors is the signature. The model fits the training set and does not generalize." },
          { id: "b", text: "Underfitting, or high bias.", correct: false, why: "Underfitting shows as a high training error too." },
          { id: "c", text: "A learning rate that is too large.", correct: false, why: "The optimizer produced these parameters; the problem is the model's flexibility." },
          { id: "d", text: "Feature scaling done incorrectly.", correct: false, why: "Scaling affects convergence, not the gap between training and held-out error." },
        ],
      },
      {
        id: "q2",
        prompt: "Why can a training error of zero never prove that a model is good?",
        options: [
          { id: "a", text: "Because it can be achieved by memorizing, which says nothing about new examples.", correct: true, why: "The question is generalization, and training data cannot answer it." },
          { id: "b", text: "Because zero is mathematically impossible.", correct: false, why: "It is easy to reach with a flexible enough model." },
          { id: "c", text: "Because the cost function must be wrong.", correct: false, why: "The cost is fine; it is being minimized on the wrong question." },
          { id: "d", text: "Because the labels are always noisy.", correct: false, why: "Labels can be clean and the argument still holds." },
        ],
      },
      {
        id: "q3",
        prompt: "Which situation most invites overfitting?",
        options: [
          { id: "a", text: "Many features and few examples.", correct: true, why: "When parameters outnumber informative examples, fitting the noise becomes easy." },
          { id: "b", text: "Few features and many examples.", correct: false, why: "That leans toward underfitting, if anything." },
          { id: "c", text: "A large learning rate.", correct: false, why: "That causes divergence during training, a different problem." },
          { id: "d", text: "Unscaled features.", correct: false, why: "That slows convergence, and does not create capacity." },
        ],
      },
      {
        id: "q4",
        prompt: "Your model overfits. Which change is most likely to help?",
        options: [
          { id: "a", text: "Collect more training examples.", correct: true, why: "More data makes memorizing harder than learning the pattern." },
          { id: "b", text: "Add polynomial features.", correct: false, why: "That increases flexibility, which is the cause of the problem." },
          { id: "c", text: "Train for more iterations.", correct: false, why: "More training fits the training set even more closely." },
          { id: "d", text: "Lower the classification threshold.", correct: false, why: "That trades error types, it does not change the model's capacity." },
        ],
      },
      {
        id: "q5",
        prompt: "A model underfits. What does that mean about adding features?",
        options: [
          { id: "a", text: "Adding the right features is a reasonable fix, since the model is too simple.", correct: true, why: "Underfitting calls for more capacity or better inputs, the opposite of the overfitting response." },
          { id: "b", text: "Adding features will make it worse, as it always does.", correct: false, why: "That is the overfitting case. Here the model cannot even follow the training data." },
          { id: "c", text: "Feature changes never affect underfitting.", correct: false, why: "The choice of features is usually the direct cause." },
          { id: "d", text: "It means the labels are wrong.", correct: false, why: "Underfitting is about model capacity, not label quality." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w3u6",
    title: "Regularization",
    kicker: "Course 1, Week 3, Unit 6",
    minutes: 6,
    summary: "Keep every feature and make the weights pay rent. The one addition that turns a flexible model into a careful one.",
    covers: [
      "The penalty term and lambda",
      "Why the bias is left out",
      "The regularized gradient",
      "Choosing lambda, and what too much does",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Regularization keeps all the features and charges the model for using large weights. The result is a flexible model that is not allowed to become reckless.",
      },
      {
        kind: "analogy",
        text: "Rent on shelf space. A shop can stock anything it likes, but every shelf costs money, so it keeps only what earns its place. The penalty does not forbid a large weight, it makes one expensive, and the fit has to be good enough to be worth the rent.",
      },
      {
        kind: "p",
        text: "The idea is one extra term in the cost. The original cost measures fit; the new term measures size, and lambda decides how much size matters.",
      },
      {
        kind: "formula",
        text: "J(w, b) = original cost + (lambda / 2m) * sum of w_j squared",
        caption: "The sum runs over the weights only. The bias b is not penalized.",
      },
      { kind: "h", text: "Why the bias stays out" },
      {
        kind: "p",
        text: "The bias shifts the whole prediction up or down. Penalizing it would push predictions toward zero for no reason connected to overfitting.",
      },
      {
        kind: "p",
        text: "Overfitting comes from weights responding to individual features. That is what the penalty targets, and it is the only thing it should target.",
      },
      { kind: "h", text: "What lambda does" },
      {
        kind: "list",
        items: [
          "Lambda zero: no penalty, which is the model from the previous units.",
          "Lambda small: large weights become slightly costly, so the fit gets smoother.",
          "Lambda large: weights are driven toward zero and the model flattens toward a constant, which underfits.",
        ],
      },
      {
        kind: "p",
        text: "As lambda grows, the model slides along the same axis as the previous unit, from too flexible toward too rigid. Choosing it is a search, and the search is done on held-out data.",
      },
      {
        kind: "example",
        title: "The gradient, with the penalty",
        steps: [
          "Differentiate the penalty with respect to w_j: you get (lambda / m) times w_j.",
          "Add that to the usual gradient, then apply the update rule from week 1.",
          "Collecting terms gives w_j := w_j * (1 - alpha * lambda / m) - alpha * (usual gradient).",
          "The factor shrinks the weight a little on every step, before the data pulls it back.",
        ],
        result: "That shrinkage on every iteration is why regularization is sometimes called weight decay. The data still decides the fit; the decay stops any weight running away.",
      },
      {
        kind: "caveat",
        title: "Regularization is not a substitute for data",
        text: "A penalty reduces how much the model can memorize, but it does not add information. With very few examples, no value of lambda will produce a model that generalizes well, and the honest move is to collect more data or to simplify the problem. Also note that the penalty is applied to the cost used for training only. Reported performance must still come from held-out data, and the regularization strength itself has to be chosen there too, which is a topic course 2 week 3 makes systematic.",
      },
      {
        kind: "p",
        text: "That completes the core loop of course 1: a model, a cost, an optimizer, a classifier built from the same parts, and one penalty that keeps the whole thing honest. Everything after this reuses these pieces at a larger scale.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does the regularization term add to the cost?",
        options: [
          { id: "a", text: "A penalty proportional to the squared size of the weights.", correct: true, why: "Large weights become expensive, so the fit has to justify them." },
          { id: "b", text: "A penalty on the number of features.", correct: false, why: "Features are not penalized directly; the weights on them are." },
          { id: "c", text: "A penalty on the bias.", correct: false, why: "The bias is deliberately excluded." },
          { id: "d", text: "A penalty on the training error.", correct: false, why: "The training error is the other half of the cost, and it is not penalized." },
        ],
      },
      {
        id: "q2",
        prompt: "Why is the bias b left out of the penalty?",
        options: [
          { id: "a", text: "Because it shifts the whole prediction and does not cause overfitting the way feature weights do.", correct: true, why: "Overfitting comes from weights on features. Shrinking the bias would just move every prediction toward zero." },
          { id: "b", text: "Because b is not a parameter.", correct: false, why: "It is a parameter, just not a penalized one." },
          { id: "c", text: "Because b is always small.", correct: false, why: "It can be any size, depending on the units of the target." },
          { id: "d", text: "Because including it would make the cost non-convex.", correct: false, why: "The cost stays convex either way; the reason is about what overfitting is." },
        ],
      },
      {
        id: "q3",
        prompt: "You set lambda extremely large. What happens?",
        options: [
          { id: "a", text: "The weights shrink toward zero and the model underfits.", correct: true, why: "The penalty dominates, so the fit is sacrificed to keep the weights small." },
          { id: "b", text: "The model overfits more.", correct: false, why: "A larger penalty reduces flexibility, the opposite direction." },
          { id: "c", text: "Training becomes unstable and diverges.", correct: false, why: "The cost stays convex and descent still converges; it converges to a poor fit." },
          { id: "d", text: "The bias is penalized instead.", correct: false, why: "The bias is never in the penalty, whatever lambda is." },
        ],
      },
      {
        id: "q4",
        prompt: "In the regularized update, what does the factor (1 - alpha * lambda / m) do?",
        options: [
          { id: "a", text: "Shrinks the weight slightly on every iteration, before the data's gradient is applied.", correct: true, why: "That shrinkage is why the technique is also called weight decay." },
          { id: "b", text: "Increases the learning rate over time.", correct: false, why: "It multiplies the weight, not the learning rate." },
          { id: "c", text: "Removes features from the model.", correct: false, why: "The features stay; the weights get smaller. Only L1 regularization can drive weights exactly to zero." },
          { id: "d", text: "Applies to the bias as well.", correct: false, why: "The bias update has no such factor." },
        ],
      },
      {
        id: "q5",
        prompt: "How should lambda be chosen?",
        options: [
          { id: "a", text: "By comparing performance on data not used for training.", correct: true, why: "The training cost falls as lambda decreases, so only held-out data can say which value generalizes." },
          { id: "b", text: "By picking the value that minimizes the training cost.", correct: false, why: "That always points toward lambda zero, which is the overfitting end." },
          { id: "c", text: "By using a fixed standard value.", correct: false, why: "The right value depends on the data, the features and the model." },
          { id: "d", text: "By making it as large as possible.", correct: false, why: "Too large underfits, as the previous question shows." },
        ],
      },
      {
        id: "q6",
        prompt: "Which statement about regularization is correct?",
        options: [
          { id: "a", text: "It limits how much the model can memorize, but it cannot create information that is not in the data.", correct: true, why: "It constrains the fit. With too little data, no penalty will rescue generalization." },
          { id: "b", text: "It replaces the need for a test set.", correct: false, why: "Performance still has to be measured on held-out data, including the choice of lambda." },
          { id: "c", text: "It removes the risk of underfitting.", correct: false, why: "It introduces it when lambda is too large." },
          { id: "d", text: "It only applies to logistic regression.", correct: false, why: "It applies to linear regression, logistic regression and neural networks alike." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },
];
