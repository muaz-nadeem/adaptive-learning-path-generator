import type { Subject, Level } from "./types";

export interface ClassifiedProblem {
  subject: Subject;
  level: Level;
}

/**
 * Very lightweight heuristic classifier for subject + level.
 * Can later be replaced or augmented with an LLM-based classifier.
 */
export function classifyProblem(problemText: string): ClassifiedProblem {
  const text = problemText.toLowerCase();

  let subject: Subject = "other";

  const physicsPatterns =
    /\b(velocity|acceleration|force|mass|energy|momentum|displacement|distance\s*travell?ed|speed|friction|gravity|gravitational|newton|joule|watt|voltage|current|resistance|ohm|circuit|magnetic|electric field|torque|angular|projectile|freefall|free fall|kinetic|potential energy|work done|power|impulse|weight|pulley|incline|pendulum|wave|frequency|wavelength|amplitude|optics|lens|mirror|refraction|reflection|thermal|heat|temperature|pressure|density|buoyancy|specific heat|conservation of energy|conservation of momentum|coulomb|capacitor|inductor|emf)\b/;

  const mathPatterns =
    /\b(equation|solve\s+for|fraction|algebra|integral|derivative|triangle|quadratic|simultaneous|linear|polynomial|factor|factorise|factorize|simplify|expand|percentage|ratio|proportion|probability|mean|median|mode|average|area|perimeter|volume|circumference|radius|diameter|circle|rectangle|square|cube|sphere|cylinder|cone|angle|parallel|perpendicular|congruent|similar|trigonometry|sin|cos|tan|logarithm|exponent|matrix|matrices|determinant|vector|limit|differentiate|differentiation|integration|arithmetic|geometric\s+series|sequence|binomial|inequality|absolute value|graph|slope|intercept|parabola|hyperbola|ellipse|coordinate|midpoint|distance formula|pythagor)\b|[=+\-*/^].*[=+\-*/^]|\b\d+\s*[x-z]\b|\b[x-z]\s*[=+\-*/^]/;

  if (physicsPatterns.test(text)) {
    subject = "physics";
  } else if (mathPatterns.test(text)) {
    subject = "math";
  } else {
    // Default to math for anything that looks like a calculation
    subject = "math";
  }

  let level: Level = "unknown";
  if (/(grade\s*[1-8]|primary|middle|basic|elementary|simple)/.test(text)) {
    level = "primary_middle";
  } else if (/(grade\s*(9|10|11|12)|o\s*level|a\s*level|ssc|hsc|matric|inter|gcse|igcse|secondary|high school)/.test(text)) {
    level = "high_school";
  } else if (/(university|bsc|bachelor|calculus|kinematics|mechanics|differential equation|partial derivative|laplace|fourier|eigenvalue)/.test(text)) {
    level = "intro_university";
  }

  return { subject, level };
}

