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
