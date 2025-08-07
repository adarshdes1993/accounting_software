#!/bin/bash
# Backup blockchain chaindata for both miners
set -e
mkdir -p backup
tar czf backup/miner1_chaindata_$(date +%F_%T).tar.gz -C ./blockchain/miner1 geth
tar czf backup/miner2_chaindata_$(date +%F_%T).tar.gz -C ./blockchain/miner2 geth
echo "Backup complete: see ./backup/"