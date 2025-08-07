#!/bin/bash
# Restore blockchain chaindata for a miner
# Usage: ./restore.sh miner1 path/to/backup.tar.gz
set -e
if [ $# -ne 2 ]; then
  echo "Usage: $0 <miner1|miner2> <backup_file>"
  exit 1
fi
tar xzf "$2" -C "./blockchain/$1"
echo "Restore complete for $1"