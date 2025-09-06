function runMiddleware(req, res, middlewares) {
  let i = 0;
  function next() {
    const fn = middlewares[i++];
    if (fn) fn(req, res, next);
  }
  next();
}


const req = {};
const res = {};
const middlewares = [
  (req, res, next) => { console.log("mw1"); next(); },
  (req, res, next) => { console.log("mw2"); next(); },
];

runMiddleware(req, res, middlewares);
