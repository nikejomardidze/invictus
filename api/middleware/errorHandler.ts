import type { ErrorRequestHandler } from 'express'
import { ZodError } from 'zod'
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    const issue = error.issues[0]
    const field = issue?.path.join('.')
    res.status(400).json({
      error:
        field === 'handle'
          ? 'Use 3–24 letters, numbers or underscores for your handle.'
          : (field ? field + ' — ' : '') + (issue?.message || 'Invalid input'),
    })
    return
  }
  if (error.status === 400 || error.status === 413) {
    res.status(error.status).json({ error: 'Invalid request body.' })
    return
  }
  if (error.code === '23505' || error.cause?.code === '23505') {
    res.status(409).json({ error: 'That handle or email is already in use.' })
    return
  }
  res
    .status(500)
    .json({ error: 'Could not complete the request. Please try again.' })
}
