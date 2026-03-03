# MiniBank Pro DApp

A decentralized banking application built with Solidity, Ethers.js, HTML and CSS.

Une application bancaire décentralisée développée avec Solidity, Ethers.js, HTML et CSS.

---

# 🇬🇧 ENGLISH VERSION

## Project Description

MiniBank Pro is a simple decentralized banking application (DApp) that allows users to:

- Deposit ETH
- Withdraw ETH
- Transfer internal balance
- View transaction history

The project demonstrates how to connect a smart contract with a frontend using Ethers.js.

---

## Technologies Used

- Solidity
- Ethereum (Sepolia Testnet)
- Ethers.js
- HTML5
- CSS3
- MetaMask

---

## Project Structure

MiniBank-Pro-DApp/
│
├── index.html
├── style.css
├── app.js
└── README.md

---

## Smart Contract Features

- deposit() payable
- withdraw(uint256 amount)
- transferTo(address to, uint256 amount)
- getBalance()
- Events (Deposit, Withdraw, Transfer)

---

## How to Run the Project

1. Deploy the smart contract using Remix IDE.
2. Deploy it on Sepolia Testnet.
3. Copy the contract address.
4. Replace `YOUR_CONTRACT_ADDRESS` in app.js.
5. Open index.html in your browser.
6. Connect your MetaMask wallet.
7. Start testing deposits, withdrawals and transfers.

---

## Educational Purpose

This project helps to understand:

- Smart contract development
- Mapping and state variables
- Payable functions
- Events in Solidity
- Blockchain transactions
- Integration with Ethers.js
- Reading blockchain event history

---

## Security Note

This project is for educational purposes only.
Not audited for production use.

---

## License

MIT License

---

# 🇫🇷 VERSION FRANÇAISE

## Description du projet

MiniBank Pro est une application bancaire décentralisée (DApp) permettant aux utilisateurs de :

- Déposer de l’ETH
- Retirer de l’ETH
- Transférer un solde interne
- Consulter l’historique des transactions

Ce projet démontre l’intégration entre un smart contract Solidity et une interface web via Ethers.js.

---

## Technologies utilisées

- Solidity
- Ethereum (Testnet Sepolia)
- Ethers.js
- HTML5
- CSS3
- MetaMask

---

## Structure du projet

MiniBank-Pro-DApp/
│
├── index.html
├── style.css
├── app.js
└── README.md

---

## Fonctionnalités du Smart Contract

- deposit() payable
- withdraw(uint256 amount)
- transferTo(address to, uint256 amount)
- getBalance()
- Events (Deposit, Withdraw, Transfer)

---

## Comment exécuter le projet

1. Déployer le smart contract via Remix IDE.
2. Déployer sur le réseau Sepolia.
3. Copier l’adresse du contrat.
4. Remplacer `YOUR_CONTRACT_ADDRESS` dans app.js.
5. Ouvrir index.html dans le navigateur.
6. Connecter MetaMask.
7. Tester les dépôts, retraits et transferts.

---

## Objectif pédagogique

Ce projet permet de comprendre :

- Le développement de smart contracts
- Les variables d’état et mapping
- Les fonctions payable
- Les événements Solidity
- Les transactions blockchain
- L’intégration frontend avec Ethers.js
- La lecture de l’historique des transactions

---

## Remarque de sécurité

Projet à but pédagogique uniquement.
Non destiné à un usage en production sans audit.

---

## Licence

Licence MIT