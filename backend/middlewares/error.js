class ErrorHandler extends Error {
  constructor(message,statusCode=400) { super(message); this.statusCode=statusCode; }
}
export const errorMiddleware = (err,req,res,next) => {
  if (res.headersSent) return next(err);
  if (err.code === 11000) return res.status(409).json({message:"That record already exists."});
  if (["TokenExpiredError","JsonWebTokenError"].includes(err.name)) return res.status(401).json({message:"Please sign in again."});
  if (err.name==="CastError") return res.status(400).json({message:"Invalid input."});
  if (err.name==="ValidationError") return res.status(400).json({message:Object.values(err.errors)[0]?.message || "Invalid form."});
  if (err instanceof ErrorHandler) return res.status(err.statusCode).json({message:err.message});
  res.status(500).json({message:"Could not complete your request. Please try again."});
};
export default ErrorHandler;
