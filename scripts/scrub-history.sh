#!/usr/bin/env bash
# Membersihkan data pribadi dan tautan internal dari SELURUH riwayat Git.
#
# Jalankan HANYA pada clone penuh (bukan salinan kerja biasa), setelah semua
# perubahan di-commit. Skrip ini menulis ulang hash commit.
#
# Pemakaian:
#   bash scripts/scrub-history.sh
#
# Setelah selesai:
#   git remote add origin <url-repo>
#   git push --force --all
#   git push --force --tags
#
set -euo pipefail

cd "$(dirname "$0")/.."

if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "Bukan repositori Git." >&2
  exit 1
fi

if ! python -c "import git_filter_repo" >/dev/null 2>&1; then
  echo "Memasang git-filter-repo..."
  python -m pip install --quiet git-filter-repo
fi

if [ -n "$(git status --porcelain)" ]; then
  echo "Masih ada perubahan yang belum di-commit. Commit dulu, lalu jalankan ulang." >&2
  exit 1
fi

PATTERNS="$(mktemp)"
trap 'rm -f "$PATTERNS"' EXIT

echo "Mengumpulkan NIP dari seluruh riwayat..."
git rev-list --all | while read -r rev; do
  git grep -h -E 'nip:[[:space:]]*"[0-9]{8,}"' "$rev" -- '*.js' 2>/dev/null || true
done | sed -E 's/.*nip:[[:space:]]*"([0-9]+)".*/\1/' | sort -u | awk '{print $0 "==>REDACTED_NIP"}' >> "$PATTERNS"

# Path lokal, tautan pemendek, dan folder Drive internal.
cat >> "$PATTERNS" <<'EOF'
folder-lokal==>folder-lokal
portal-internal==>portal-internal
tautan-internal==>tautan-internal
drive-internal==>drive-internal
EOF

echo "Menulis ulang riwayat (replace-text + hapus berkas lama)..."
python -m git_filter_repo \
  --force \
  --replace-text "$PATTERNS" \
  --invert-paths \
  --path assets/data/telegram.js \
  --path absensi.html

echo
echo "Selesai. Verifikasi:"
echo "  git log --all --oneline"
echo "  git grep -n 'nip:' \$(git rev-list --all) -- '*.js' | head"
echo
echo "Remote 'origin' dihapus oleh filter-repo. Tambahkan kembali sebelum push:"
echo "  git remote add origin https://github.com/sdn22pontianakbarat/sdn22pontianakbarat.github.io.git"
echo "  git push --force --all && git push --force --tags"
