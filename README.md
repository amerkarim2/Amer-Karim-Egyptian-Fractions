# Amer Karim | Egyptian Fractions

An Arabic worksheet for writing a positive proper fraction as a sum of distinct fractions with numerator 1. At each step choose denominator `ceil(d/n)`, subtract the resulting unit fraction and reduce the remainder. The example is `4/13 = 1/4 + 1/18 + 1/468`. Exact integer arithmetic avoids rounding; a 15-step display limit keeps the interface usable and explicitly reports an unfinished decomposition if reached. It does not seek the shortest decomposition.

Open `index.html` or run `npm test`. No dependencies. MIT.
