#!/usr/bin/env bash
# Tests run-trigger-evals.py with a fake claude: no model, no account.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

cat > "$tmp/claude" <<'F'
#!/usr/bin/env python3
import json, os, sys, time
mode = os.environ["FAKE"]
with open(os.environ["FAKE_LOG"], "a") as log:
    log.write(json.dumps({"args": sys.argv[1:], "files": sorted(os.listdir("."))}) + "\n")
prompt = sys.argv[sys.argv.index("-p") + 1]
def say(value):
    print(json.dumps(value), flush=True)
say({"type": "system", "subtype": "init"})
if mode == "signed-out":
    say({"type": "result", "is_error": True, "result": "Not logged in"})
elif mode == "none":
    say({"type": "result", "is_error": False, "result": "An answer"})
elif mode == "hang":
    time.sleep(30)
elif mode == "crash":
    sys.exit("broken install")
else:
    data = json.load(open(os.environ["EVALS"]))
    item = next(e for e in data["evals"] + data["answers"] if e["prompt"] == prompt)
    skill = item["expect"]
    if mode == "wrong" and prompt == "Set up Stripe payments":
        skill = "evtivity-csms"
    prefix = "evtivity:" if mode == "plugin" else ""
    call = {"type": "tool_use", "name": "Skill", "input": {"skill": prefix + skill}}
    say({"type": "assistant", "message": {"content": [{"type": "text", "text": "x"}, call]}})
    if "facts" in item:
        text = "I do not know" if mode == "bad-answer" else " and ".join(item["facts"])
        say({"type": "result", "is_error": False, "result": f"It is **{text}**."})
    else:
        time.sleep(30)  # the runner stops here, it never waits for the answer
F
chmod +x "$tmp/claude"
export CLAUDE_BIN="$tmp/claude" EVALS="$PWD/scripts/trigger-evals.json" FAKE_LOG="$tmp/log"

check() { # <mode> <exit code> <text in the output> [options]
  local mode=$1 code=$2 text=$3 got=0 out
  shift 3
  : > "$FAKE_LOG"
  out=$(FAKE=$mode python3 scripts/run-trigger-evals.py "$@" 2>&1) || got=$?
  if [ "$got" != "$code" ] || ! grep -qF -- "$text" <<< "$out"; then
    printf 'FAIL %s %s: exit %s, expected %s with "%s"\n%s\n' "$mode" "$*" "$got" "$code" "$text" "$out"
    exit 1
  fi
  echo "ok $mode $*"
}
calls() { [ "$(wc -l < "$FAKE_LOG" | tr -d ' ')" = "$1" ] || { echo "FAIL: expected $1 calls"; exit 1; }; }

total=$(python3 -c 'import json; d = json.load(open("scripts/trigger-evals.json")); print(len(d["evals"]) + len(d["answers"]))')
skills=$(find skills -name SKILL.md | wc -l | tr -d ' ')
answers=$(python3 -c 'import json; print(len(json.load(open("scripts/trigger-evals.json"))["answers"]))')
check right 0 "$total of $total prompts passed, $skills skills tested"
calls "$total"
grep -qF '"--tools", "Skill"' "$FAKE_LOG" || { echo "FAIL: a trigger run gets more than the Skill tool"; exit 1; }
if grep -E '"--tools", "[^"]*(Bash|Write|Edit|Web)' "$FAKE_LOG"; then echo "FAIL: an agent can change something"; exit 1; fi
grep -qF '"files": [".claude"]' "$FAKE_LOG" || { echo "FAIL: the project holds more than the skills"; exit 1; }
check right 0 "$answers of $answers prompts passed" --only answers
check bad-answer 1 "the answer lacks EXPO_PUBLIC_API_URL" --only answers
check plugin 0 "prompts passed" --skill evtivity-billing
check wrong 1 "expected evtivity-billing, got evtivity-csms" --only triggers
check right 0 "2 of 2 prompts passed" --skill evtivity-portal --only triggers --runs 3
calls 6
check right 0 "2 of 2 prompts passed" --skill evtivity-portal --only triggers --checkout
grep -qF 'AGENTS.md' "$FAKE_LOG" || { echo "FAIL: --checkout has no AGENTS.md"; exit 1; }
check none 1 "got no skill" --skill evtivity-portal
check signed-out 2 "Not logged in"
calls 1
check crash 2 "broken install"
check hang 2 "no answer in 1 seconds" --timeout 1
check right 2 "No prompt for the skills" --skill evtivity-nothing

# A copy of the repo whose list misses a skill, and one whose skill no longer states a fact.
mkdir "$tmp/repo" && cp -R scripts skills "$tmp/repo/"
stale() { # <text in the output>
  local got=0 out
  out=$(FAKE=right python3 "$tmp/repo/scripts/run-trigger-evals.py" 2>&1) || got=$?
  { [ "$got" = 2 ] && grep -qF -- "$1" <<< "$out"; } || { printf 'FAIL stale list: %s\n%s\n' "$1" "$out"; exit 1; }
}
find "$tmp/repo/skills/evtivity-mobile-app" -name '*.md' -exec sed -i.bak 's/EXPO_PUBLIC_API_URL/OTHER/g' {} +
stale "evtivity-mobile-app no longer states 'EXPO_PUBLIC_API_URL'"
mkdir "$tmp/repo/skills/evtivity-new" && echo "# New" > "$tmp/repo/skills/evtivity-new/SKILL.md"
stale "evtivity-new has no prompt in"
echo "run-trigger-evals tests passed"
