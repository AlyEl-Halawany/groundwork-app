import type { Track } from "./types";
import { week1 } from "./ml/week1";
import { week2 } from "./ml/week2";
import { week3 } from "./ml/week3";
import { week4 } from "./ml/week4";
import { week5 } from "./ml/week5";
import { week6 } from "./ml/week6";

const C1 = "https://www.coursera.org/learn/machine-learning";
const C2 = "https://www.coursera.org/learn/advanced-learning-algorithms";
const C3 =
  "https://www.coursera.org/learn/unsupervised-learning-recommenders-reinforcement-learning";

export const mlSpecialization: Track = {
  id: "ml-specialization",
  name: "Machine Learning Specialization",
  provider: "DeepLearning.AI and Stanford Online, taught by Andrew Ng",
  intro:
    "Three courses, ten weeks. Course 1 is complete, and course 2 is three weeks in: thirty units of five or six minutes each, with a hundred and sixty questions and six interactive labs.",
  sourceUrl: "https://www.deeplearning.ai/courses/machine-learning-specialization/",
  courses: [
    {
      id: "c1",
      number: 1,
      title: "Supervised Machine Learning: Regression and Classification",
      subtitle:
        "The core loop: a model, a cost, and gradient descent, then logistic regression and regularization.",
      url: C1,
      weeks: [
        {
          id: "c1w1",
          number: 1,
          title: "Introduction to machine learning, regression and gradient descent",
          topics: [
            "What machine learning is",
            "Supervised and unsupervised learning",
            "The linear regression model",
            "The cost function",
            "Gradient descent and the learning rate",
          ],
          units: week1,
        },
        {
          id: "c1w2",
          number: 2,
          title: "Regression with multiple input variables",
          topics: [
            "Multiple linear regression and vector notation",
            "Vectorization",
            "Feature scaling",
            "Checking gradient descent for convergence",
            "Choosing the learning rate",
            "Feature engineering",
            "Polynomial regression",
          ],
          units: week2,
        },
        {
          id: "c1w3",
          number: 3,
          title: "Classification",
          topics: [
            "Why linear regression fails at classification",
            "Logistic regression and the sigmoid",
            "Decision boundaries",
            "The cost function for logistic regression",
            "Gradient descent for logistic regression",
            "Overfitting and regularization",
            "Regularized linear and logistic regression",
          ],
          units: week3,
        },
      ],
    },
    {
      id: "c2",
      number: 2,
      title: "Advanced Learning Algorithms",
      subtitle:
        "Neural networks built and trained, then the practical craft of making a model good, then decision trees.",
      url: C2,
      weeks: [
        {
          id: "c2w1",
          number: 1,
          title: "Neural networks",
          topics: [
            "Neurons and layers",
            "Forward propagation",
            "TensorFlow implementation",
            "Matrix multiplication and vectorization",
            "Why nonlinear activations are required",
          ],
          units: week4,
        },
        {
          id: "c2w2",
          number: 2,
          title: "Neural network training",
          topics: [
            "Training in TensorFlow",
            "Activation functions: ReLU, sigmoid, linear, softmax",
            "Multiclass classification",
            "Adam optimizer",
            "Convolutional layers as a special case",
          ],
          units: week5,
        },
        {
          id: "c2w3",
          number: 3,
          title: "Advice for applying machine learning",
          topics: [
            "Evaluating a model on held-out data",
            "Model selection with train, validation and test sets",
            "Bias and variance",
            "Regularization and the bias-variance tradeoff",
            "Baseline performance",
            "Learning curves",
            "Error analysis",
            "Transfer learning",
            "Fairness, bias and ethics",
          ],
          units: week6,
        },
        {
          id: "c2w4",
          number: 4,
          title: "Decision trees",
          topics: [
            "The decision tree model",
            "The learning process",
            "Entropy and information gain",
            "One-hot encoding of categorical features",
            "Continuous valued features",
            "Regression trees",
            "Tree ensembles and random forests",
          ],
        },
      ],
    },
    {
      id: "c3",
      number: 3,
      title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
      subtitle:
        "Learning without labels, then two systems that ship in the real world: recommenders and reinforcement learning.",
      url: C3,
      weeks: [
        {
          id: "c3w1",
          number: 1,
          title: "Unsupervised learning",
          topics: [
            "K-means clustering",
            "The K-means cost and its optimization",
            "Choosing the number of clusters",
            "Anomaly detection with a Gaussian model",
            "Density estimation and threshold choice",
            "When to use anomaly detection instead of supervised classification",
          ],
        },
        {
          id: "c3w2",
          number: 2,
          title: "Recommender systems",
          topics: [
            "Collaborative filtering",
            "The recommender cost function",
            "Mean normalization",
            "Finding related items",
            "Content-based filtering with user and item features",
            "TensorFlow implementation",
            "Ethical use of recommender data",
          ],
        },
        {
          id: "c3w3",
          number: 3,
          title: "Reinforcement learning",
          topics: [
            "What reinforcement learning is",
            "The return and the discount factor",
            "Markov decision processes",
            "The state-action value function",
            "Bellman equations",
            "Continuous state spaces",
          ],
        },
      ],
    },
  ],
};
