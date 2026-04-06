import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (err) {
    res.status(400);
    if (err instanceof ZodError) {
      const formattedErrors = err.issues.map((issue) => ({
        msg: issue.message,
      }));

      return res.json({
        success: false,
        errors: formattedErrors,
      });
    }

    return next(err);
  }
};
