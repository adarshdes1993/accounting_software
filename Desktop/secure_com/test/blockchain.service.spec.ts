import { Test, TestingModule } from '@nestjs/testing';
import { BlockchainService, InvalidSignatureFormatException, BlockchainNetworkException, SignatureVerificationException } from '../src/auth/blockchain.service';
import Web3 from 'web3';

// Mock Web3.js
jest.mock('web3', () => {
  return jest.fn().mockImplementation(() => {
    return {
      eth: {
        accounts: {
          recover: jest.fn(),
        },
      },
    };
  });
});

describe('BlockchainService', () => {
  let service: BlockchainService;
  let web3Mock: any; // Use 'any' to allow Jest mock methods

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BlockchainService],
    }).compile();

    service = module.get<BlockchainService>(BlockchainService);
    web3Mock = (Web3 as any).mock.results[0].value as jest.Mocked<Web3>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('verifySignature', () => {
    const mockMessage = 'test message';
    const mockSignature = '0x123abc';
    const mockRecoveredAddress = '0xabcdef1234567890abcdef1234567890abcdef12';

    it('should return the recovered address for a valid signature', async () => {
      (web3Mock.eth.accounts.recover as jest.Mock).mockReturnValue(mockRecoveredAddress);

      const result = await service.verifySignature(mockMessage, mockSignature);
      expect(result).toEqual(mockRecoveredAddress);
      expect(web3Mock.eth.accounts.recover).toHaveBeenCalledWith(mockMessage, mockSignature);
    });

    it('should throw InvalidSignatureFormatException for invalid signature format', async () => {
      (web3Mock.eth.accounts.recover as jest.Mock).mockImplementation(() => {
        throw new Error('invalid signature format');
      });

      await expect(service.verifySignature(mockMessage, mockSignature)).rejects.toThrow(InvalidSignatureFormatException);
    });

    it('should throw BlockchainNetworkException for network errors', async () => {
      (web3Mock.eth.accounts.recover as jest.Mock).mockImplementation(() => {
        throw new Error('connection error');
      });

      await expect(service.verifySignature(mockMessage, mockSignature)).rejects.toThrow(BlockchainNetworkException);
    });

    it('should throw SignatureVerificationException for general verification failures', async () => {
      (web3Mock.eth.accounts.recover as jest.Mock).mockImplementation(() => {
        throw new Error('some other verification error');
      });

      await expect(service.verifySignature(mockMessage, mockSignature)).rejects.toThrow(SignatureVerificationException);
    });
  });
});
