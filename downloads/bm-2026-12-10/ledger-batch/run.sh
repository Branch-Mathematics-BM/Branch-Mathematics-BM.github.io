#!/bin/sh
set -eu
cd "$(dirname "$0")"
bin=$(mktemp)
trap 'rm -f "$bin"' EXIT HUP INT TERM
"${CXX:-c++}" -std=c++20 -O3 -Wall -Wextra -Wpedantic ledger.cpp -o "$bin"
"$bin" "$@"
