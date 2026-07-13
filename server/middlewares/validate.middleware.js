import { ZodError } from 'zod';
import ApiError from '../utils/ApiError.js';

/**
 * validate(schema)
 * ----------------
 * schema = { body?, params?, query? }, each a Zod schema. Parses each
 * present part of the request and replaces it with the parsed (and
 * coerced/defaulted) value, or forwards a 400 with field-level errors.
 */
export function validate(schema) {
  return (req, _res, next) => {
    try {
      if (schema.body) req.body = schema.body.parse(req.body);

      // req.params is a plain object the router sets once — safe to mutate.
      if (schema.params) Object.assign(req.params, schema.params.parse(req.params));

      // req.query in Express 5 is a *live getter* that re-parses req.url on
      // every access rather than caching — mutating the object it returns
      // has no effect on the next read. Replace the getter itself with the
      // validated (coerced/defaulted) object so every later `req.query`
      // read in controllers/services sees it.
      if (schema.query) {
        const parsedQuery = schema.query.parse(req.query);
        Object.defineProperty(req, 'query', {
          value: parsedQuery,
          writable: true,
          configurable: true,
          enumerable: true,
        });
      }

      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const errors = err.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        }));
        return next(ApiError.badRequest('Validation failed', errors));
      }
      next(err);
    }
  };
}

export default validate;
