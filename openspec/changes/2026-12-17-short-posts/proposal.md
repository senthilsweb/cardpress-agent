# Short posts and greetings pass the check

**Status:** applied with the agent releases of 2026-11-28. No paid test is recorded.

## Why
On 2026-11-26 a Thanksgiving post asked for as "short, minimal content" failed the check after three revision rounds: the
rubric wanted first-person wording, and the lengths are written for long posts. The rounds cost money and time, and the
person was told the check had not passed.

## What changes
- The post rubric defines a **short post** (asked to be short, brief or minimal, or a greeting or wish). For it the lower
  body length does not apply, and it need not say I or we. The grader never asks for more text than was asked for.
- The `linkedin-post` skill and house style say the same to the writer.

Long posts are checked as before.

## To release
`ant apply`, `scripts/build-manifest.sh`, set the new manifest on the studio, then one paid test: ask for a short greeting
and see that the check passes.
