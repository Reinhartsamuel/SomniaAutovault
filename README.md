# Somnia AutoVaults 🌀

*On-chain strategy vaults with strategist clout, auto-compounding, and
transparent performance tracking --- built on Somnia.*

------------------------------------------------------------------------

## 🚀 Vision

DeFi today has **too much noise, too little signal**. Users face
hundreds of protocols, strategies, and self-proclaimed "gurus," but:\
- No **trustless way** to verify a strategist's track record.\
- No **easy UX** to deposit into curated strategies.\
- No **identity layer** for strategists beyond Twitter threads.

**Somnia AutoVaults** is a **painkiller**:\
- Users get **plug-and-play vaults** with transparent ROI.\
- Strategists get **on-chain clout** + revenue share.\
- Communities get a **leaderboard of verified strategists**.

It transforms strategist reputation from **off-chain hype → on-chain
performance**.

------------------------------------------------------------------------

## 🌉 How It Works

-   **VaultFactory**: Deploys new vaults linked to a strategist.\
-   **Vault**: Holds stablecoins, simulates yield via mock
    auto-compound.\
-   **StrategyRegistry**: Tracks vaults, ROI, and ranks strategists.\
-   **Strategist Badge (NFT)**: Minted on first vault creation, proof of
    identity + clout.\
-   **Leaderboard**: Ranks strategists by ROI % (mock yields for demo).

------------------------------------------------------------------------

## 🔑 Contracts Layer

### 1. `VaultFactory`

-   Deploys new `Vault` contracts.\
-   Links vault to strategist wallet.\
-   Mints Strategist NFT on first vault creation.

### 2. `Vault`

-   Accepts **stablecoin deposits** (e.g., USDC mock on Somnia
    testnet).\
-   Allows **withdrawals** at any time.\
-   Contains a **mock auto-compounder** (for demo, simulates yield
    growth).\
-   Optional **strategist fee** param (e.g., 5% of yield).

### 3. `StrategyRegistry`

-   Maps strategist address → all vaults deployed.\
-   Tracks vault ROI over time.\
-   Exposes leaderboard ranking function (ROI-based).

### 4. `Strategist NFT`

-   ERC-721 "Strategist Badge" minted once per strategist.\
-   Metadata includes strategist wallet + vault stats.\
-   Displayed in frontend profiles.

------------------------------------------------------------------------

## 🖥️ Frontend UX

Built in **Next.js + Tailwind (dark mode)** with **wagmi** for wallet
connection.

### Pages & Flows

#### 1. **Home → Vaults List**

-   Grid of vault cards.\
-   Each card shows: Strategist name, ROI %, TVL, deposits.\
-   CTA: "Deposit" button.

#### 2. **Vault Detail Page**

-   Vault info: ROI chart, deposit stats, strategist profile link.\
-   Deposit form:
    -   Input stablecoin amount.\
    -   Connect wallet + confirm transaction.\
-   Withdraw form:
    -   Input amount to withdraw.\
    -   Confirm transaction.

#### 3. **Strategist Profile Page**

-   Displays Strategist Badge NFT (fetched from chain).\
-   Vaults created by strategist.\
-   ROI summary + leaderboard rank.

#### 4. **Leaderboard Page**

-   Table of Top 10 Strategists.\
-   Columns: Rank, Name, ROI %, Vault count, TVL.\
-   Click strategist → go to profile.

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   **Contracts**: Solidity, Hardhat, Somnia Testnet.\
-   **Frontend**: Next.js, TailwindCSS, wagmi.\
-   **Storage**: On-chain state (no off-chain DB required).\
-   **Identity**: Strategist NFT (ERC-721).

------------------------------------------------------------------------

## 📦 Setup

``` bash
# Clone repo
git clone https://github.com/YOUR-ORG/somnia-autovaults.git
cd somnia-autovaults

# Install deps
npm install

# Compile + test contracts
npx hardhat test

# Run local frontend
npm run dev
```

------------------------------------------------------------------------

## 📸 Demo Flow (for judges)

1.  Strategist connects wallet → clicks **Create Vault**.
    -   VaultFactory deploys vault, mints Strategist NFT.\
2.  User goes to Vaults List → sees strategist's vault card.\
3.  User deposits stablecoin → vault auto-compounds (mock yield).\
4.  Strategist ROI appears in **Leaderboard**.\
5.  Community can explore Strategist profiles, vaults, and rank them.

------------------------------------------------------------------------

## 🏆 Hackathon Fit

-   **Creativity**: Turns DeFi strategy into an identity + game.\
-   **Technical Excellence**: Fully on-chain vaults + strategist
    registry.\
-   **UX**: Clean, one-click deposit/withdraw + social layer.\
-   **Ecosystem Impact**: Gives Somnia an **identity layer** for DeFi
    strategists.

------------------------------------------------------------------------

## 🤝 Contributing

We welcome forks, strategist modules, and frontend improvements.\
Pull requests → auto-deploy preview via Vercel.
