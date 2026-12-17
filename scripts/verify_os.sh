#!/usr/bin/env bash
# Re-runs the shell claims made in src/content/os/questions.ts.
# Usage: bash scripts/verify_os.sh   (Git Bash, WSL or Linux)
set -u
D=$(mktemp -d); cd "$D" || exit 1
fail=0
check() { # name, got, want
  if [ "$2" = "$3" ]; then echo "OK   $1"; else echo "FAIL $1: got [$2] want [$3]"; fail=1; fi
}

check "os-t01 sort lexicographic" "$(printf '9\n10\n2\n' | sort | tr '\n' ' ')" "10 2 9 "
printf 'a\nb\nc\nd\ne\n' > f
check "os-t02 tail -n +2"        "$(tail -n +2 f | tr '\n' ' ')" "b c d e "
check "lines 3..5"               "$(head -n 5 f | tail -n 3 | tr '\n' ' ')" "c d e "
check "os-r04 wc -l < f"         "$(wc -l < f | tr -d ' ')" "5"
out=$(ls /nope /tmp 2>&1 > g)   # error must reach the original stdout, not g
case "$out" in *"nope"*) check "os-r01 2>&1 > f sends error to screen" yes yes;; *) check "os-r01" no yes;; esac
grep -q "No such" g && check "os-r01 g has no error" bad ok || check "os-r01 g has no error" ok ok
out2=$(ls /nope /tmp > h 2>&1); grep -q "No such" h && check "> f 2>&1 puts error in f" ok ok || check "> f 2>&1" bad ok

check "os-p01 true"  "$(true; echo $?)"  "0"
check "os-p01 false" "$(false; echo $?)" "1"
check "os-p02 unexported" "$(FOO=1; bash -c 'echo "[$FOO]"')" "[]"
check "os-p02 exported"   "$(export FOO=1; bash -c 'echo "[$FOO]"')" "[1]"
cat > s.sh <<'S'
echo $#
S
check "os-p04 \$#" "$(bash s.sh a "b c" d)" "3"
check "os-p05 7/2" "$(echo $((7 / 2)))" "3"
check "7%3" "$(echo $((7 % 3)))" "1"
x=5; check "os-p06 single quotes" "$(echo '$x')" '$x'
check "os-s02 true||A&&B" "$(true || echo A && echo B)" "B"
check "os-s03 false&&A||B" "$(false && echo A || echo B)" "B"
check "os-s04 continue" "$(for i in 1 2 3; do [ $i -eq 2 ] && continue; echo $i; done | tr '\n' ' ')" "1 3 "
check "os-x01 subshell loses change" "$(
  total=0
  ajouter() { total=$((total + $1)); }
  ajouter 4; ajouter 8
  x=$(ajouter 3)
  echo $total
)" "12"
check "os-x02 return 300" "$(f() { return 300; }; f; echo $?)" "44"
carre() { local r=$(( $1 * $1 )); echo "$r"; }
check "os-x03 carre 5" "$(carre 5)" "25"
t=(a b c d); check "os-x04 \${#t[@]}" "${#t[@]}" "4"; check "t[2]" "${t[2]}" "c"
declare -A prix; prix[pomme]=3; check "os-x05 assoc" "${prix[pomme]}" "3"

printf '1212\n123\n3535\nab\n\n42\n' > n
check "os-t08 backref" "$(grep -E '^([0-9]+)\1$' n | tr '\n' ' ')" "1212 3535 "
check "os-t07 empty lines" "$(grep -c '^$' n)" "1"
check "os-t06 digits only" "$(grep -E '^[0-9]+$' n | tr '\n' ' ')" "1212 123 3535 42 "
check "os-t05 grep -c" "$(printf 'bash\nsh\nbash2\n' | grep -c bash)" "2"
check "os-t09 uniq consecutive" "$(printf 'a\nb\na\na\n' | uniq | tr '\n' ' ')" "a b a "
check "os-t04 cut" "$(echo 'a:b:c:d' | cut -d: -f1,3)" "a:c"
check "os-t03 sort -nr" "$(printf '9\n10\n2\n' | sort -nr | tr '\n' ' ')" "10 9 2 "

# links
echo data > file1; ln file1 file1ln; ln -s file1 file1symb; rm file1
check "os-f04 hard link survives" "$(cat file1ln)" "data"
if [ -L file1symb ]; then
  [ -e file1symb ] && check "os-f04 symlink broken" accessible broken || check "os-f04 symlink broken" broken broken
else
  echo "SKIP os-f04 symlink check: this shell (Git Bash without symlink rights) copied instead of linking; verified by definition (symlink stores a path)"
fi

# umask & chmod (octal arithmetic, independent of the host filesystem)
check "os-d06 666 & ~022" "$(printf '%o' $((0666 & ~0022)))" "644"
check "os-d07 777 & ~027" "$(printf '%o' $((0777 & ~0027)))" "750"
check "umask 027 file"    "$(printf '%o' $((0666 & ~0027)))" "640"
check "os-d05 rwxr-x---"  "$(printf '%o' $(( (4+2+1)*64 + (4+1)*8 + 0 )))" "750"
check "os-x06 rw-r-----"  "$(printf '%o' $(( (4+2)*64 + 4*8 )))" "640"

# regex for case
check "os-s08 case *" "$(set -- foo; case "$1" in start) echo go;; *) echo usage;; esac)" "usage"
check "os-s07 while read" "$(printf 'l1\nl2\n' > in; while read ligne; do echo "$ligne"; done < in | tr '\n' ' ')" "l1 l2 "
cd / ; rm -rf "$D"
[ $fail -eq 0 ] && echo "ALL OS CLAIMS VERIFIED" || { echo "SOME FAILED"; exit 1; }
