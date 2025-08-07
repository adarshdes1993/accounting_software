import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';

export class InvalidSignatureFormatException extends BadRequestException {
  constructor(message: string = 'Invalid signature format provided.') {
    super(message);
    this.name = 'InvalidSignatureFormatException';
  }
}

export class BlockchainNetworkException extends InternalServerErrorException {
  constructor(message: string = 'Failed to connect to blockchain network or network error occurred.') {
    super(message);
    this.name = 'BlockchainNetworkException';
  }
}

export class SignatureVerificationException extends BadRequestException {
  constructor(message: string = 'Signature verification failed.') {
    super(message);
    this.name = 'SignatureVerificationException';
  }
}
import Web3 from 'web3';

@Injectable()
export class BlockchainService {
  private web3: Web3;

  constructor() {
    this.web3 = new Web3(process.env.BLOCKCHAIN_RPC_URL);
  }

  async verifySignature(message: string, signature: string): Promise<string> {
    try {
      const recoveredAddress = this.web3.eth.accounts.recover(
        message,
        signature
      );
      return recoveredAddress;
    } catch (error: any) {
      if (error.message && (error.message.includes('invalid signature format') || error.message.includes('Invalid signature'))) {
        throw new InvalidSignatureFormatException();
      } else if (error.message && (error.message.includes('connection') || error.message.includes('network'))) {
        throw new BlockchainNetworkException();
      } else {
        throw new SignatureVerificationException(error.message || 'Unknown error');
      }
    }
  }
}
