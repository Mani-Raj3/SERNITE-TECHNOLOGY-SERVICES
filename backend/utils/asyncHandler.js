// Express 5 forwards rejected async promises automatically; this keeps
// controller intent explicit and remains compatible if downgraded to Express 4.
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
