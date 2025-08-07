#!/bin/bash
set -e

# Node.js (LTS) check
if ! command -v node &> /dev/null || [ "$(node -v | cut -d. -f1 | tr -d 'v')" -lt 18 ]; then
    echo "Please install Node.js LTS (>=18.x) for best compatibility."
    exit 1
fi

# Foundry
if ! command -v foundryup &> /dev/null; then
    echo "Installing Foundry..."
    curl -L https://foundry.paradigm.xyz | bash
    foundryup
else
    echo "Foundry already installed."
fi

# React Native CLI
if ! command -v react-native &> /dev/null; then
    echo "Installing React Native CLI..."
    npm install -g react-native-cli
else
    echo "React Native CLI already installed."
fi

# React Native project (TypeScript)
if [ ! -d "VaultCommMobile" ]; then
    echo "Creating React Native project (TypeScript template)..."
    npx react-native init VaultCommMobile --template react-native-template-typescript
else
    echo "VaultCommMobile project already exists."
fi

# Hardhat
if ! command -v hardhat &> /dev/null; then
    echo "Installing Hardhat..."
    npm install -g hardhat
else
    echo "Hardhat already installed."
fi

echo "All tools installed and project initialized."
