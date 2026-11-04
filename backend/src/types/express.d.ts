declare global {
  namespace Express {
    interface Locals {
      userId: string
      asOf: Date
    }
  }
}
export {}
