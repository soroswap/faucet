export interface Token {
  name: string;
  contract: string;
  code: string;
  icon: string;
  decimals: number;
  issuer?: string;
}

export interface NetworkTokens {
  network: string;
  assets: Token[];
}
