export const StrategyRegistryAbi = [
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "_strategistNFT",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "_vaultFactory",
        "type": "address"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      }
    ],
    "name": "LeaderboardUpdated",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "previousOwner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "OwnershipTransferred",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "strategist",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "rank",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "averageROI",
        "type": "uint256"
      }
    ],
    "name": "StrategistRanked",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "getEcosystemStats",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "totalStrategists",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalVaults",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalTVL",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "averageROI",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "limit",
        "type": "uint256"
      }
    ],
    "name": "getLeaderboard",
    "outputs": [
      {
        "components": [
          {
            "internalType": "address",
            "name": "strategist",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "averageROI",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalTVL",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "vaultCount",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "rank",
            "type": "uint256"
          }
        ],
        "internalType": "struct StrategyRegistry.StrategistRank[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "strategist",
        "type": "address"
      }
    ],
    "name": "getStrategistDetails",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "rank",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "averageROI",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "totalTVL",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "vaultCount",
        "type": "uint256"
      },
      {
        "internalType": "address[]",
        "name": "vaults",
        "type": "address[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "strategist",
        "type": "address"
      }
    ],
    "name": "getStrategistRank",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getTotalEligibleStrategists",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "strategist",
        "type": "address"
      }
    ],
    "name": "isEligibleForRanking",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "minTVLForRanking",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "minVaultsForRanking",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "renounceOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newVaultFactory",
        "type": "address"
      }
    ],
    "name": "setVaultFactory",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "strategistNFT",
    "outputs": [
      {
        "internalType": "contract StrategistNFT",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "minVaults",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "minTVL",
        "type": "uint256"
      }
    ],
    "name": "updateRankingRequirements",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "updateRegistry",
    "outputs": [
      {
        "components": [
          {
            "internalType": "address",
            "name": "strategist",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "averageROI",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "totalTVL",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "vaultCount",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "rank",
            "type": "uint256"
          }
        ],
        "internalType": "struct StrategyRegistry.StrategistRank[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "vaultFactory",
    "outputs": [
      {
        "internalType": "contract VaultFactory",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] as const