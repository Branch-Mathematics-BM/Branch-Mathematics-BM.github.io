#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p source/android/util source/com/android/internal/util
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT HUP INT TERM
tag=android-4.0.4_r2.1
fetch() {
    rel=$1
    digest=$2
    if curl -fsSL --max-time 20 "https://android.googlesource.com/platform/frameworks/base/+/refs/tags/$tag/core/java/$rel?format=TEXT" >"$tmp"; then
        base64 -d "$tmp" >"source/$rel"
    else
        curl -fsSL --max-time 20 "https://raw.githubusercontent.com/aosp-mirror/platform_frameworks_base/$tag/core/java/$rel" >"source/$rel"
    fi
    printf '%s  %s\n' "$digest" "source/$rel" | sha256sum -c -
}
fetch android/util/SparseBooleanArray.java 8ae8deabb2cea179d31c100573465bf8080c76dca1e3b8f14e276e0cab05d0b7
fetch com/android/internal/util/ArrayUtils.java e65d62ae53d947573b44a2d2617fe40625eabdf24daee7ae0fa6bab076fc97a3
