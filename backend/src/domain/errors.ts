export class WalletNotFoundError extends Error {
  constructor(walletId: string) {
    super(`Wallet ${walletId} not found`)
    this.name = 'WalletNotFoundError'
  }
}

export class InvestmentNotFoundError extends Error {
  constructor(investmentId: string) {
    super(`Investment ${investmentId} not found`)
    this.name = 'InvestmentNotFoundError'
  }
}

export class InvestmentTransactionsNotSupportedError extends Error {
  constructor(investmentId: string) {
    super(`Investment ${investmentId} does not support transactions`)
    this.name = 'InvestmentTransactionsNotSupportedError'
  }
}

export class InvestmentTypeChangeNotSupportedError extends Error {
  constructor(investmentId: string) {
    super(`Investment ${investmentId} cannot change its type`)
    this.name = 'InvestmentTypeChangeNotSupportedError'
  }
}

export class InsufficientFundsError extends Error {
  constructor(investmentId: string) {
    super(`Investment ${investmentId} has insufficient funds`)
    this.name = 'InsufficientFundsError'
  }
}

export class NegativeBalanceError extends Error {
  constructor(investmentId: string) {
    super(`Investment ${investmentId} would have a negative balance`)
    this.name = 'NegativeBalanceError'
  }
}
