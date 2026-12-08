import type { Unit } from "../types";

const C1 = "https://www.coursera.org/learn/machine-learning";

export const week2: Unit[] = [
  {
    id: "c1w2u1",
    title: "Many features at once",
    kicker: "Course 1, Week 2, Unit 1",
    minutes: 5,
    summary: "One input becomes n inputs. The model barely changes, and the notation does most of the work.",
    covers: [
      "Multiple linear regression",
      "The notation for n features and m examples",
      "The dot product form",
      "What a weight does and does not tell you",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Week 1 predicted from one number. Real problems come with a dozen, and the model barely changes: one weight per input, plus the bias.",
      },
      {
        kind: "analogy",
        text: "A house price is not set by size alone. Bedrooms, floors and age each add their own amount per unit, and the estimate is the sum of those contributions plus a base. That is the whole idea: one rate per feature, added up.",
      },
      {
        kind: "p",
        text: "With n inputs the model is a weighted sum plus b. Each weight says how much the prediction moves per unit of its feature, holding the others fixed.",
      },
      {
        kind: "formula",
        text: "f(x) = w1 x1 + w2 x2 + ... + wn xn + b",
        caption: "Same straight line as week 1, in n dimensions instead of two.",
      },
      { kind: "h", text: "The notation, and why it is worth the trouble" },
      {
        kind: "table",
        head: ["Symbol", "Means"],
        rows: [
          ["x1 ... xn", "the n features of one example"],
          ["w1 ... wn", "one weight per feature"],
          ["b", "the bias, one number"],
          ["n", "how many features"],
          ["m", "how many training examples"],
          ["x^(i) sub j", "feature j of example i"],
        ],
      },
      {
        kind: "p",
        text: "So x^(2) sub 3 is the third feature of the second training example. The superscript indexes the row, the subscript indexes the column. Once that reads naturally, the rest of the week is arithmetic.",
      },
      { kind: "h", text: "A prediction with three features" },
      {
        kind: "example",
        title: "One house, three contributions",
        steps: [
          "Features: size 1.2 thousand square feet, 3 bedrooms, age 10 years.",
          "Weights: 200 per thousand square feet, 15 per bedroom, minus 1 per year of age. Bias 100.",
          "Size: 200 times 1.2 = 240. Bedrooms: 15 times 3 = 45. Age: -1 times 10 = -10.",
          "Sum with the bias: 240 + 45 - 10 + 100 = 375.",
        ],
        result: "The prediction is 375 thousand dollars, and each term tells you which feature moved it. That audit trail is why linear models stay popular.",
      },
      {
        kind: "formula",
        text: "f(x) = w . x + b",
        caption: "The dot product: multiply matching entries, add the results. Week 2 writes it this way everywhere.",
      },
      {
        kind: "figure",
        fig: "dot-product",
        caption:
          "The dot product pairs each feature with its weight, multiplies, and adds. Reading it as a single operation instead of a loop is what makes the vectorized code in the next unit possible.",
      },
      {
        kind: "caveat",
        title: "A weight is not an importance score",
        text: "It is tempting to rank features by the size of their weights. That fails because weights carry units. A weight of 200 for size in thousands of square feet and a weight of 15 per bedroom are not comparable numbers. Change a feature's units, say from dollars to thousands of dollars, and its weight rescales by a thousand while the model is unchanged. To compare features you have to put them on a common scale first, which is exactly what the third unit of this week does.",
      },
      {
        kind: "p",
        text: "Everything from week 1 survives: the cost is still the average squared miss, and gradient descent still walks downhill. Only the number of parameters changed, from two to n plus one.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "A model has 8 features. How many parameters does it have, counting the bias?",
        options: [
          { id: "a", text: "8", correct: false, why: "That counts the weights only. The bias is a parameter too." },
          { id: "b", text: "9", correct: true, why: "One weight per feature plus one bias: 8 + 1." },
          { id: "c", text: "16", correct: false, why: "There is one weight per feature, not two." },
          { id: "d", text: "It depends on the number of training examples.", correct: false, why: "m sets how much data you have, not how many dials the model has." },
        ],
      },
      {
        id: "q2",
        prompt: "With w = (200, 15, -1), b = 100, and x = (1.2, 3, 10), what is f(x)?",
        options: [
          { id: "a", text: "375", correct: true, why: "240 + 45 - 10 + 100 = 375." },
          { id: "b", text: "275", correct: false, why: "That drops the bias." },
          { id: "c", text: "385", correct: false, why: "That treats the age weight as plus 1 instead of minus 1." },
          { id: "d", text: "290", correct: false, why: "That adds the features before weighting them, which is not what the model does." },
        ],
      },
      {
        id: "q3",
        prompt: "What does x^(4) sub 2 mean?",
        options: [
          { id: "a", text: "The fourth power of the second feature.", correct: false, why: "The superscript is an index into the examples, not an exponent. The parentheses are the giveaway." },
          { id: "b", text: "Feature 2 of training example 4.", correct: true, why: "Row index above, column index below." },
          { id: "c", text: "The second example of the fourth feature.", correct: false, why: "That reverses the two indices." },
          { id: "d", text: "The weight of feature 2 in example 4.", correct: false, why: "Weights are w, and they are shared across examples." },
        ],
      },
      {
        id: "q4",
        prompt: "Feature size has weight 200 in thousands of square feet. You switch size to plain square feet. What happens to the weight?",
        options: [
          { id: "a", text: "It becomes 200,000.", correct: false, why: "That scales the wrong way. A unit is now a thousand times smaller, so the weight per unit is a thousand times smaller." },
          { id: "b", text: "It becomes 0.2.", correct: true, why: "200 per thousand square feet is 0.2 per square foot. Predictions are identical." },
          { id: "c", text: "It stays 200 and the predictions change.", correct: false, why: "The predictions do not change, so the weight must." },
          { id: "d", text: "It becomes negative.", correct: false, why: "Only a sign flip in the feature's effect would do that." },
        ],
      },
      {
        id: "q5",
        prompt: "Which statement about weights as importance scores is right?",
        options: [
          { id: "a", text: "The largest weight marks the most important feature.", correct: false, why: "Weights carry units, so their sizes are not comparable across features." },
          { id: "b", text: "Weights cannot be compared until the features share a scale.", correct: true, why: "After scaling, a weight reflects effect per standard deviation, which is a fair comparison." },
          { id: "c", text: "The smallest weight is always noise.", correct: false, why: "A small weight on a wide-range feature can dominate the prediction." },
          { id: "d", text: "Importance cannot be studied at all in a linear model.", correct: false, why: "It can, once you account for scale, and week 3's regularization adds another useful view." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w2u2",
    title: "Vectorization",
    kicker: "Course 1, Week 2, Unit 2",
    minutes: 5,
    summary: "The same arithmetic, written once instead of m times, runs far faster. Why that matters as data grows.",
    covers: [
      "Why a Python loop over examples is slow",
      "Vectorized dot products and matrix-vector products",
      "The gradient in vector form",
      "What vectorization does not change",
    ],
    blocks: [
      {
        kind: "lead",
        text: "The same arithmetic written as a Python loop and written as one array operation gives the same answer at very different speeds.",
      },
      {
        kind: "analogy",
        text: "Unloading a truck box by box by hand works. A forklift takes the whole pallet in one movement. Both move the same boxes; one spends almost no time on the handling. A vectorized operation is the forklift: the hardware processes many numbers per instruction instead of one.",
      },
      {
        kind: "p",
        text: "In a Python loop, most of the time goes on interpreting each line, not on multiplying. NumPy's dot calls compiled code that loops in C, uses the processor's vector instructions, and often uses tuned linear algebra libraries.",
      },
      {
        kind: "p",
        text: "So the rule for this course: write the loop once to understand it, then write the vectorized version and never run the loop on real data.",
      },
      { kind: "h", text: "Two forms of the same thing" },
      {
        kind: "formula",
        text: "f(x) = w . x + b, and for all examples at once: f = X w + b",
        caption: "X has one row per example and one column per feature.",
      },
      {
        kind: "code",
        title: "Loop, then vectorized",
        text: "import numpy as np\n\n# loop over examples\nf = 0.0\nfor j in range(n):\n    f += w[j] * x[j]\nf += b\n\n# the same thing, one call\nf = np.dot(w, x) + b",
      },
      {
        kind: "figure",
        fig: "loop-vs-vector",
        caption:
          "One box at a time on the left, a whole pallet on the right. The arithmetic is identical; the number of interpreter round trips is not.",
      },
      { kind: "h", text: "Why the gradient gets the same treatment" },
      {
        kind: "p",
        text: "The gradient is a sum over all m examples for every one of the n features. Written as loops that is a double loop, which is why an unvectorized week 2 implementation feels slow on a few thousand rows.",
      },
      {
        kind: "formula",
        text: "errors = X w + b - y      dJ/dw = (1/m) X-transpose errors",
        caption: "One matrix-vector product replaces the loop over examples.",
      },
      {
        kind: "example",
        title: "Four examples, three features",
        steps: [
          "X is 4 by 3: four rows, three features each. w is a vector of three weights.",
          "X w multiplies each row by w and adds the three products: four predictions in one operation.",
          "Adding b broadcasts the single number to all four rows.",
          "Subtracting y gives four residuals at once. The next product, X-transpose times residuals, gives three gradient entries at once.",
        ],
        result: "No loop over examples appears anywhere, so the cost per iteration stops growing with m in the interpreter and starts growing only in compiled arithmetic.",
      },
      {
        kind: "caveat",
        title: "Vectorization changes the speed, not the math",
        text: "The answer is the same up to floating point rounding, and even that can differ in the last digits because the additions happen in a different order. That is not a bug in either version. What vectorization does not do is reduce the amount of arithmetic: it still multiplies every feature by every example. When m is in the millions, the honest fix is fewer iterations, a subset of the data per step (mini-batch), or a different solver, and course 2 covers those.",
      },
      {
        kind: "p",
        text: "One practical habit: when a vectorized implementation gives a wrong answer, check shapes first. Most bugs are a transposed matrix or a bias that broadcast along the wrong axis.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why is a vectorized dot product faster than a Python loop over the same numbers?",
        options: [
          { id: "a", text: "It does less arithmetic.", correct: false, why: "The same multiplications and additions happen. The difference is where they run." },
          { id: "b", text: "The loop runs in compiled code with vector instructions instead of the Python interpreter.", correct: true, why: "Interpreter overhead per element disappears, and the processor handles several numbers per instruction." },
          { id: "c", text: "It caches the answer from a previous call.", correct: false, why: "There is no such cache. The first call is already faster." },
          { id: "d", text: "It uses lower precision.", correct: false, why: "NumPy uses the dtype you give it, normally 64-bit floats, the same as Python floats." },
        ],
      },
      {
        id: "q2",
        prompt: "X is m by n and w is n by 1. What does X w give?",
        options: [
          { id: "a", text: "One number.", correct: false, why: "That would need a row vector times w, a single example." },
          { id: "b", text: "m predictions, one per example.", correct: true, why: "Each row of X meets w and produces one weighted sum." },
          { id: "c", text: "n predictions, one per feature.", correct: false, why: "The features are summed over, not kept separate." },
          { id: "d", text: "An m by n matrix.", correct: false, why: "Multiplying an m by n matrix by an n by 1 vector collapses the n." },
        ],
      },
      {
        id: "q3",
        prompt: "In dJ/dw = (1/m) X-transpose times errors, what is the shape of the result?",
        options: [
          { id: "a", text: "A single number.", correct: false, why: "There is one gradient entry per feature." },
          { id: "b", text: "n by 1, one entry per weight.", correct: true, why: "X-transpose is n by m, errors is m by 1, so the product is n by 1." },
          { id: "c", text: "m by 1, one entry per example.", correct: false, why: "The examples are summed over here, not kept." },
          { id: "d", text: "m by n.", correct: false, why: "That is the shape of X itself." },
        ],
      },
      {
        id: "q4",
        prompt: "Your vectorized cost differs from the loop version in the twelfth decimal place. What is going on?",
        options: [
          { id: "a", text: "A bug in the vectorized code.", correct: false, why: "A real bug shows up in the first digits, not the twelfth." },
          { id: "b", text: "Floating point addition is not associative, so a different order of summing gives a slightly different result.", correct: true, why: "This is expected and harmless at that size." },
          { id: "c", text: "NumPy is using integer arithmetic.", correct: false, why: "It follows the dtype, which is float64 here." },
          { id: "d", text: "The learning rate is wrong.", correct: false, why: "The cost is computed before any update." },
        ],
      },
      {
        id: "q5",
        prompt: "Vectorization made each iteration faster, but training still takes hours on 10 million rows. What is the right next step?",
        options: [
          { id: "a", text: "Write the loop in Python again.", correct: false, why: "That makes it slower, not faster." },
          { id: "b", text: "Use a subset of the data per step, or a solver that does not need many passes.", correct: true, why: "The remaining cost is the number of full passes over the data. Mini-batch gradient descent and direct solvers attack that, and both appear later in the course." },
          { id: "c", text: "Increase the learning rate until it converges.", correct: false, why: "Too large a rate diverges, and it does not change the cost per pass." },
          { id: "d", text: "Add more features.", correct: false, why: "That increases the work per pass." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w2u3",
    title: "Feature scaling",
    kicker: "Course 1, Week 2, Unit 3",
    minutes: 6,
    summary: "Why gradient descent crawls when one feature is in thousands and another in units, and the two standard fixes.",
    covers: [
      "Why scale changes the shape of the cost surface",
      "Dividing by the range",
      "Mean normalization and z-score standardization",
      "When scaling does not matter",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Gradient descent takes one step size for every parameter. If one feature is measured in thousands and another in single units, that single step size is wrong for both.",
      },
      {
        kind: "analogy",
        text: "Two dials control the cost: one turns in millimeters, the other in kilometers. A step that feels right for the second is invisible on the first, and a step that moves the first properly sends the second off the dial. Putting both on the same scale lets one step size suit both.",
      },
      { kind: "h", text: "Why the scale leaks into the gradient" },
      {
        kind: "p",
        text: "Look at the derivative from week 1: each residual is multiplied by its input. A feature that ranges in the thousands produces a derivative in the thousands, so its weight moves in huge jumps while a feature ranging from 1 to 5 barely moves.",
      },
      {
        kind: "p",
        text: "The consequence is visible in the shape of the cost. Unscaled, the contour plot is a long thin ellipse, and gradient descent zigzags across the narrow direction. Scaled, the contours become circles and the walk heads almost straight for the bottom.",
      },
      {
        kind: "figure",
        fig: "scaling",
        caption:
          "Left: features on their original scales, so the cost surface is a narrow ellipse and each step overshoots across it. Right: the same problem after scaling, where the contours are circular and descent takes the direct route.",
      },
      { kind: "h", text: "Two standard rescales" },
      {
        kind: "formula",
        text: "divide by range: x = x / max      mean normalization: x = (x - mean) / (max - min)      z-score: x = (x - mean) / standard deviation",
        caption: "All three are applied per feature, using statistics from the training set only.",
      },
      {
        kind: "example",
        title: "Two features, before and after",
        steps: [
          "Size ranges from 300 to 2,000 square feet. Bedrooms range from 1 to 5.",
          "Divide by the maximum: size becomes 0.15 to 1.0, bedrooms becomes 0.2 to 1.0.",
          "Both features now live in the same small interval, so their gradients are the same order of magnitude.",
          "A learning rate that works for one now works for the other, and descent takes far fewer iterations.",
        ],
        result: "Aim for roughly -1 to 1 after scaling. Ranges from -3 to 3 are fine. A feature running from 0 to 2,000 is not.",
      },
      {
        kind: "p",
        text: "Two rules that catch most mistakes. Fit the mean and standard deviation on the training set, then apply the same numbers to validation and test data, otherwise you leak information. And store the scaling parameters with the model, since a prediction on new data has to be scaled the same way.",
      },
      {
        kind: "caveat",
        title: "Scaling is not always needed, and it changes what weights mean",
        text: "Scaling exists to help iterative optimizers. A model solved in closed form does not care, and decision trees in course 2 do not either, because they only compare a feature against a threshold. Neural networks care a great deal. Also note what scaling does to interpretation: after standardizing, a weight is the effect of one standard deviation of that feature, not one unit, so the original units are gone unless you convert back.",
      },
      {
        kind: "p",
        text: "The lab in the next unit shows the difference directly: the same data, the same learning rate, and a cost curve that either falls steadily or wobbles.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why does an unscaled feature slow gradient descent down?",
        options: [
          { id: "a", text: "Because its gradient is much larger, so one learning rate cannot suit every parameter.", correct: true, why: "The derivative includes the input, so a feature in the thousands produces a gradient in the thousands." },
          { id: "b", text: "Because large numbers take longer to multiply.", correct: false, why: "Multiplication cost does not depend on magnitude on modern hardware." },
          { id: "c", text: "Because the cost becomes non-convex.", correct: false, why: "It stays convex. The contours just become a narrow ellipse." },
          { id: "d", text: "Because the bias stops updating.", correct: false, why: "The bias has its own gradient and is unaffected by feature scale." },
        ],
      },
      {
        id: "q2",
        prompt: "A feature ranges from 20 to 220. After mean normalization, roughly what range does it have?",
        options: [
          { id: "a", text: "-1 to 1", correct: true, why: "Subtract the mean of 120 and divide by the range of 200: the ends map to about -0.5 and 0.5, well within -1 to 1." },
          { id: "b", text: "0 to 1", correct: false, why: "That is dividing by the maximum. Mean normalization centers on zero." },
          { id: "c", text: "20 to 220", correct: false, why: "Nothing changed in that case." },
          { id: "d", text: "0 to 200", correct: false, why: "That is subtracting the minimum only." },
        ],
      },
      {
        id: "q3",
        prompt: "You standardize the training set. What must you do to the test set?",
        options: [
          { id: "a", text: "Standardize it with its own mean and standard deviation.", correct: false, why: "That makes the test set a different scale from the model's, and it leaks information about the test data." },
          { id: "b", text: "Apply the training set's mean and standard deviation.", correct: true, why: "The model learned weights for the training scale, so new data must be put on that same scale." },
          { id: "c", text: "Leave it unscaled.", correct: false, why: "The model would then see inputs far outside the range it was fitted on." },
          { id: "d", text: "Rescale the weights instead.", correct: false, why: "The weights are already fixed; scaling the input is the correct step." },
        ],
      },
      {
        id: "q4",
        prompt: "Which model does not benefit from feature scaling?",
        options: [
          { id: "a", text: "Linear regression trained with gradient descent.", correct: false, why: "This is the case where scaling matters most." },
          { id: "b", text: "A neural network trained with gradient descent.", correct: false, why: "Scaling is standard practice there, and course 2 depends on it." },
          { id: "c", text: "A decision tree.", correct: true, why: "A tree compares a feature with a threshold, and the order of values does not change under a monotone rescale." },
          { id: "d", text: "Logistic regression trained with gradient descent.", correct: false, why: "Same optimizer, same sensitivity to scale." },
        ],
      },
      {
        id: "q5",
        prompt: "After scaling, a weight on size is 40 and a weight on bedrooms is 6. What can you conclude?",
        options: [
          { id: "a", text: "Size matters about seven times more.", correct: false, why: "Only if both features were standardized. With divide-by-max the units still differ." },
          { id: "b", text: "Not much yet, unless both features were standardized the same way.", correct: true, why: "Comparability needs a common scale such as standard deviations. Otherwise the weights are still in different units." },
          { id: "c", text: "The model is broken.", correct: false, why: "Different weights are normal and expected." },
          { id: "d", text: "Size has a larger range in the data.", correct: false, why: "After scaling, ranges are similar by construction." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w2u4",
    title: "Is it converging, and how fast",
    kicker: "Course 1, Week 2, Unit 4",
    minutes: 5,
    summary: "Reading the learning curve, the automatic convergence test, and how to hunt for a learning rate that works.",
    covers: [
      "The learning curve: cost against iterations",
      "Three shapes and what each one means",
      "The automatic convergence test",
      "Searching for a learning rate",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Training prints one number per iteration. That number is the only feedback you get, so reading it is the whole skill of this unit.",
      },
      {
        kind: "analogy",
        text: "It is the temperature gauge on a long drive. A needle that creeps down and settles means the engine is fine. A needle that climbs means something is wrong now, not later. You do not need to understand the engine to act on the gauge.",
      },
      {
        kind: "p",
        text: "Plot the cost against the iteration number and you have a learning curve. For a correct implementation with a small enough learning rate, it falls on every iteration.",
      },
      { kind: "h", text: "Three shapes, three diagnoses" },
      {
        kind: "list",
        items: [
          "Falls and flattens: converging. The flat part means further iterations buy almost nothing.",
          "Falls, then rises: the learning rate is too large, so each step overshoots further than the last.",
          "Falls, spikes, falls again: also too large. Some steps survive the overshoot and some do not.",
        ],
      },
      {
        kind: "p",
        text: "A cost that never falls at all is usually a bug rather than a tuning problem. A wrong sign in the update, a derivative missing its 1/m, or the update applied before both gradients are computed all look like this.",
      },
      { kind: "h", text: "Deciding when to stop" },
      {
        kind: "p",
        text: "You could watch the plot until it looks flat. The automatic version is a threshold: stop when the cost falls by less than some small number, say 0.001, in a single iteration.",
      },
      {
        kind: "p",
        text: "The threshold is a judgment call. Too tight and training runs long after the parameters have stopped mattering. Too loose and it stops while the cost is still dropping.",
      },
      { kind: "lab", lab: "gradient" },
      {
        kind: "p",
        text: "Run the lab at 0.01 and watch the curve settle. Then run it at 0.4 and watch it leave the plot. That divergence is not a rendering bug: the update rule really does produce larger and larger parameters.",
      },
      { kind: "h", text: "Finding a rate that works" },
      {
        kind: "p",
        text: "There is no formula for the right learning rate, so you search. Try a few values spanning powers of ten, each about three times the last: 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1.",
      },
      {
        kind: "p",
        text: "Find the largest one that still makes the cost fall on every iteration, then use a value a little below it. Scaling the features first widens the range of rates that work, which is why the previous unit came before this one.",
      },
      { kind: "lab", lab: "lr" },
      {
        kind: "example",
        title: "Same data, three rates",
        steps: [
          "Rate 0.01: the cost falls smoothly and is still falling after 200 iterations. Too slow to be useful here.",
          "Rate 0.3: the cost drops fast and flattens within about 30 iterations. This is the one to keep.",
          "Rate 0.4: the cost falls for a few steps, then grows without limit. Discard it and move down a factor of three.",
        ],
        result: "Choosing a rate is comparison, not calculation. The lab exists so the comparison takes seconds.",
      },
      {
        kind: "caveat",
        title: "A flat curve is not proof of a good model",
        text: "Convergence only says the optimizer finished. It says nothing about whether the model predicts well on data it has not seen, and nothing about whether the features were the right ones. A converged model can still be badly wrong. The tools for that question arrive in course 2, week 3, along with held-out data. Keep the two ideas apart: this curve is about optimization, that one is about generalization.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "The cost falls on every iteration and has flattened out. What does that tell you?",
        options: [
          { id: "a", text: "The model has converged and further iterations will change little.", correct: true, why: "A flat cost means the gradient is near zero, so the steps barely move the parameters." },
          { id: "b", text: "The model will predict new data well.", correct: false, why: "Convergence is about the optimizer, not about generalization." },
          { id: "c", text: "The learning rate was too small.", correct: false, why: "A rate that is too small shows as a curve still falling slowly, not a flat one." },
          { id: "d", text: "The features are scaled.", correct: false, why: "Scaling affects how fast it converges, not whether the curve is flat." },
        ],
      },
      {
        id: "q2",
        prompt: "The cost falls for ten iterations, then climbs steadily. What is the most likely cause?",
        options: [
          { id: "a", text: "The learning rate is too large.", correct: true, why: "Each overshoot lands on a steeper slope, so the next step is bigger. This is divergence." },
          { id: "b", text: "The learning rate is too small.", correct: false, why: "Small rates give slow, monotone progress." },
          { id: "c", text: "The model has converged.", correct: false, why: "Convergence is a flat curve, not a rising one." },
          { id: "d", text: "The cost function is not convex.", correct: false, why: "Linear regression with squared error is convex. A rising curve points at the step size." },
        ],
      },
      {
        id: "q3",
        prompt: "What is the automatic convergence test?",
        options: [
          { id: "a", text: "Stop when the cost falls by less than a small threshold in one iteration.", correct: true, why: "A threshold such as 0.001 replaces watching the plot by eye." },
          { id: "b", text: "Stop when the parameters stop being negative.", correct: false, why: "Parameters can be negative and that is not a stopping rule." },
          { id: "c", text: "Stop after exactly 1,000 iterations.", correct: false, why: "A fixed count is a fallback, not a test of convergence." },
          { id: "d", text: "Stop when the training accuracy reaches 100 percent.", correct: false, why: "That would encourage overfitting and is not the rule here." },
        ],
      },
      {
        id: "q4",
        prompt: "You try learning rates 0.001, 0.003 and 0.01. All converge, and each is faster than the last. What next?",
        options: [
          { id: "a", text: "Try 0.03 and 0.1, and keep the largest that still converges cleanly.", correct: true, why: "Roughly triple each time until it breaks, then step back below the break." },
          { id: "b", text: "Keep 0.001 for safety.", correct: false, why: "It works but wastes iterations when larger rates are stable." },
          { id: "c", text: "Try 100.", correct: false, why: "Jumping far past the working range tells you nothing about where the edge is." },
          { id: "d", text: "Change the cost function.", correct: false, why: "The cost is not the problem; you have not finished searching the rate." },
        ],
      },
      {
        id: "q5",
        prompt: "The cost never decreases, from the first iteration, at any learning rate. What should you suspect?",
        options: [
          { id: "a", text: "A bug in the gradient or the update step.", correct: true, why: "A correct gradient with a small enough rate always decreases the cost. No decrease at all suggests a wrong sign, a missing factor, or a stale value." },
          { id: "b", text: "The dataset is too small.", correct: false, why: "Small data still produces a decreasing curve." },
          { id: "c", text: "The features are unscaled.", correct: false, why: "Unscaled features slow convergence down; they do not stop it at every rate." },
          { id: "d", text: "The bias should be removed.", correct: false, why: "Removing the bias constrains the model, but a correct implementation would still decrease the cost." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w2u5",
    title: "Feature engineering",
    kicker: "Course 1, Week 2, Unit 5",
    minutes: 5,
    summary: "The most reliable way to improve a model is to hand it a better input, not a bigger one.",
    covers: [
      "Building new features from old ones",
      "Why a product of two features carries what neither does",
      "Domain knowledge as a feature source",
      "Features you cannot compute at prediction time",
    ],
    blocks: [
      {
        kind: "lead",
        text: "Before reaching for a more complicated model, try giving the same model a better column. That is usually the largest gain available for the least work.",
      },
      {
        kind: "analogy",
        text: "A cook given only the weight of a cake cannot tell you its shape. Hand over the pan's length and width and the answer becomes obvious from the two numbers together. The information was always there; it was not in a form the recipe could use.",
      },
      {
        kind: "p",
        text: "Feature engineering means computing new inputs from the ones you have. You are not adding data, you are adding a view of it that makes the pattern easier to fit.",
      },
      { kind: "h", text: "The standard example" },
      {
        kind: "example",
        title: "Two measurements become one",
        steps: [
          "A plot of land is described by frontage 20 meters and depth 10 meters. Price depends on area, but the model only sees the two lengths.",
          "Create area = frontage times depth = 200 square meters.",
          "Now the model can put a single weight on area, in dollars per square meter, instead of splitting the effect across two weights that each depend on the other.",
          "The fit improves without changing the model family at all.",
        ],
        result: "Same linear regression, same optimizer, better inputs. That is the whole technique.",
      },
      {
        kind: "p",
        text: "The same idea covers ratios and differences: price per square foot, days since the last purchase, distance between two points. Anything you would compute by hand to make the problem easier is a candidate feature.",
      },
      { kind: "h", text: "Where the ideas come from" },
      {
        kind: "p",
        text: "Domain knowledge is the main source. A doctor knows that a ratio of two blood measurements matters more than either alone. An engineer knows that a difference between two timestamps is the interesting quantity.",
      },
      {
        kind: "p",
        text: "This is also where the work is least glamorous and most valuable. A careful conversation with someone who knows the field beats another week of tuning.",
      },
      {
        kind: "caveat",
        title: "A feature must exist at prediction time",
        text: "The rule that catches most disasters: every feature has to be computable at the moment you make a prediction, using only information available then. A value recorded after the outcome is leakage, and it produces a model that looks excellent in testing and fails in use. Cancellation date as a feature for predicting cancellations is the classic form. Leakage is hard to see in a spreadsheet and easy to see if you ask, for every column, when exactly this value becomes known.",
      },
      {
        kind: "p",
        text: "Once features can be built by hand, the obvious next question is whether they can be built mechanically. Polynomial features do exactly that, which is the last unit of this week.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "A model has frontage and depth. What does adding area = frontage times depth do?",
        options: [
          { id: "a", text: "It gives the model a quantity price depends on directly, so one weight can capture the effect.", correct: true, why: "Area is the physically relevant quantity. One well-chosen column beats two the model has to combine itself." },
          { id: "b", text: "It adds information that was not in the data.", correct: false, why: "Area is computed from existing columns. No new data was collected." },
          { id: "c", text: "It makes the model nonlinear.", correct: false, why: "Area is a fixed number per example, so the model stays a weighted sum of features." },
          { id: "d", text: "It replaces the need for a bias.", correct: false, why: "The bias still shifts the whole prediction." },
        ],
      },
      {
        id: "q2",
        prompt: "Which of these is feature engineering rather than feature scaling?",
        options: [
          { id: "a", text: "Dividing a size by its standard deviation.", correct: false, why: "That is scaling: the shape of the distribution is unchanged." },
          { id: "b", text: "Computing price per square foot from price and area.", correct: true, why: "A new quantity built from existing ones is a new feature." },
          { id: "c", text: "Subtracting the mean from a feature.", correct: false, why: "Also scaling." },
          { id: "d", text: "Clamping a feature to its 1st and 99th percentile.", correct: false, why: "That is a transformation for outliers, not a new feature." },
        ],
      },
      {
        id: "q3",
        prompt: "You add a feature recording the date a customer cancelled, to predict cancellations. What is wrong?",
        options: [
          { id: "a", text: "Nothing, if it improves the score.", correct: false, why: "It improves the score because it contains the answer. In use, the value does not exist yet." },
          { id: "b", text: "It is leakage: the value is only known after the outcome you are predicting.", correct: true, why: "At prediction time the column would be empty, so the model cannot be used." },
          { id: "c", text: "Dates cannot be features.", correct: false, why: "Dates are usable once converted to something numeric, such as days since signup." },
          { id: "d", text: "It will make gradient descent diverge.", correct: false, why: "Leakage does not affect optimization, only the honesty of the result." },
        ],
      },
      {
        id: "q4",
        prompt: "What is the most reliable way to find good engineered features?",
        options: [
          { id: "a", text: "Try every product of every pair of columns.", correct: false, why: "That multiplies the column count, invites overfitting, and ignores what the quantities mean." },
          { id: "b", text: "Ask someone who knows the domain what quantity they would compute by hand.", correct: true, why: "Domain knowledge finds the ratio or difference that actually drives the outcome." },
          { id: "c", text: "Use whichever features have the largest weights.", correct: false, why: "Weights depend on the features you already have, so this cannot propose new ones." },
          { id: "d", text: "Add more rows of data instead.", correct: false, why: "More rows help, but they do not supply a quantity the columns cannot express." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },

  {
    id: "c1w2u6",
    title: "Polynomial regression",
    kicker: "Course 1, Week 2, Unit 6",
    minutes: 5,
    summary: "Curves built from a straight-line model, and the scaling and overfitting problems that come with them.",
    covers: [
      "Powers of a feature as extra features",
      "Why this is still linear regression",
      "Why scaling becomes mandatory",
      "Choosing the degree, and what goes wrong at each end",
    ],
    blocks: [
      {
        kind: "lead",
        text: "A straight line cannot bend. But a straight line through the right extra columns can trace a curve, which is how this model handles relationships that are not linear.",
      },
      {
        kind: "analogy",
        text: "Mixing paint. One straight stroke cannot make a curve, but three colors blended can. The model is still adding weighted pieces; the pieces are powers of the same input instead of the input itself.",
      },
      {
        kind: "p",
        text: "Take one feature x and hand the model x, x squared and x cubed as three separate columns. It fits one weight to each, exactly as it fitted one weight per feature before.",
      },
      {
        kind: "formula",
        text: "f(x) = w1 x + w2 x^2 + w3 x^3 + b",
        caption: "Three features, three weights, one bias. The model itself did not change.",
      },
      {
        kind: "figure",
        fig: "poly",
        caption:
          "One feature, three models. A line underfits a curved pattern, a quadratic follows it, and a high-degree curve chases every point including the noise.",
      },
      {
        kind: "p",
        text: "This is the point the name hides: linear regression is linear in the parameters, not in the input. Each weight still enters as a plain multiplier.",
      },
      { kind: "h", text: "The scaling problem" },
      {
        kind: "example",
        title: "Why powers force scaling",
        steps: [
          "Size ranges from 0.5 to 3 thousand square feet. Squared, that is 0.25 to 9. Cubed, 0.125 to 27.",
          "The ranges differ by a factor of about 100 across the three columns, so their gradients differ by the same factor.",
          "Unscaled, gradient descent zigzags and needs a tiny learning rate that suits the largest column.",
          "After scaling each column, all three behave alike and descent converges quickly.",
        ],
        result: "Adding powers makes feature scaling mandatory rather than optional.",
      },
      { kind: "h", text: "Choosing the degree" },
      {
        kind: "list",
        items: [
          "Too low: the curve cannot follow the data, so it misses on both training and new data.",
          "About right: it follows the trend and ignores the noise.",
          "Too high: it passes through every training point and swings wildly between them.",
        ],
      },
      {
        kind: "caveat",
        title: "A perfect training fit is a warning",
        text: "A high-degree polynomial can drive the training cost to near zero and still be a bad model, because it has learned the noise. That is overfitting, and the honest way to see it is a held-out set the model never trained on. Course 1 week 3 introduces regularization, which keeps the extra powers but shrinks their weights, and course 2 week 3 turns this into a systematic method. Until then, treat the choice of degree as something you check on data you did not fit.",
      },
      {
        kind: "p",
        text: "With feature engineering and polynomial features in hand, the linear model covers far more than straight lines. What it still cannot do is choose its own features, and that is where the rest of the specialization goes.",
      },
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Why is f(x) = w1 x + w2 x^2 + b still called linear regression?",
        options: [
          { id: "a", text: "Because the prediction is linear in the weights, even though it is curved in x.", correct: true, why: "Each weight is a plain multiplier, so the model is a weighted sum of features. The features happen to be powers." },
          { id: "b", text: "Because the curve is nearly straight for small x.", correct: false, why: "That is a property of the data, not the reason for the name." },
          { id: "c", text: "Because it uses a straight line somewhere inside.", correct: false, why: "There is no hidden line; the model sums three weighted columns." },
          { id: "d", text: "Because it is fitted with a linear solver.", correct: false, why: "The name is about the form of the model, not the solver." },
        ],
      },
      {
        id: "q2",
        prompt: "You add x squared and x cubed as features and gradient descent becomes erratic. What should you do first?",
        options: [
          { id: "a", text: "Scale the features.", correct: true, why: "The three columns have wildly different ranges, so their gradients do too. Scaling fixes the conditioning." },
          { id: "b", text: "Remove the bias.", correct: false, why: "The bias is not the cause of the instability." },
          { id: "c", text: "Increase the learning rate.", correct: false, why: "That makes overshoot worse." },
          { id: "d", text: "Add a fourth power.", correct: false, why: "That widens the range further." },
        ],
      },
      {
        id: "q3",
        prompt: "A degree-8 polynomial reaches a training cost of almost zero. What is the likely problem?",
        options: [
          { id: "a", text: "Overfitting: it is fitting the noise.", correct: true, why: "A near-zero training cost with many powers usually means the curve bends to pass through every point." },
          { id: "b", text: "Underfitting.", correct: false, why: "Underfitting shows as a high training cost." },
          { id: "c", text: "The learning rate is too small.", correct: false, why: "That would leave the cost high, not near zero." },
          { id: "d", text: "The data is too large.", correct: false, why: "More data makes overfitting less likely, not more." },
        ],
      },
      {
        id: "q4",
        prompt: "How do you tell whether a degree-2 or a degree-4 curve is the better model?",
        options: [
          { id: "a", text: "Pick whichever has the lower training cost.", correct: false, why: "The higher degree almost always wins on training data, by fitting noise." },
          { id: "b", text: "Compare them on data the models were not trained on.", correct: true, why: "Held-out performance is the only evidence about which one generalizes." },
          { id: "c", text: "Pick the higher degree, since it is more flexible.", correct: false, why: "Flexibility is exactly what overfits." },
          { id: "d", text: "Compare their learning rates.", correct: false, why: "The learning rate is a training setting, not a measure of model quality." },
        ],
      },
      {
        id: "q5",
        prompt: "What does polynomial regression add that feature engineering does not?",
        options: [
          { id: "a", text: "Nothing conceptually: it is feature engineering with a systematic rule.", correct: true, why: "Powers of the input are new columns built from existing data, which is exactly what engineering is." },
          { id: "b", text: "A different cost function.", correct: false, why: "The cost is still the average squared miss." },
          { id: "c", text: "The ability to use categorical features.", correct: false, why: "That needs encoding, which course 2 covers." },
          { id: "d", text: "A guarantee against overfitting.", correct: false, why: "It makes overfitting easier, not harder." },
        ],
      },
    ],
    source: { label: "Watch the week on Coursera", url: C1 },
  },
];
