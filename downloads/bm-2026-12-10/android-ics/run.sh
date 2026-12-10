#!/bin/sh
set -eu
cd "$(dirname "$0")"
build=$(mktemp -d)
trap 'rm -rf "$build"' EXIT HUP INT TERM
if command -v javac >/dev/null 2>&1; then
  javac -d "$build" source/android/util/SparseBooleanArray.java source/com/android/internal/util/ArrayUtils.java ChoiceBenchmark.java
else
  java --module jdk.compiler/com.sun.tools.javac.Main -d "$build" source/android/util/SparseBooleanArray.java source/com/android/internal/util/ArrayUtils.java ChoiceBenchmark.java
fi
java -cp "$build" ChoiceBenchmark "$@"
