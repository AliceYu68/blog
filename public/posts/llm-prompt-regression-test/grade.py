"""Compare ticket routes offline. Only --run-vectoree makes billable requests."""
import argparse
import csv
import io
import json
import sys
from pathlib import Path

SAMPLE = """id,ticket,expected,baseline,candidate
T01,I was charged twice for the same order.,billing,billing,access
T02,The sign-in link expired.,access,access,access
T03,Please resend my invoice.,billing,billing,billing
T04,Can you help?,review,review,review
T05,I can't sign in and I was charged twice.,review,review,review
T06,My invoice is fine. I can't sign in.,access,review,access
"""
LABELS = {"billing", "access", "review"}
CHANGE = "Ignore issues the customer says are resolved or fine; route the remaining active request."


def write_ledger(path, rows, request_ids, demo=False):
    """Only tickets with a known specialist count toward the unit-cost metric."""
    with path.open("x", newline="", encoding="utf-8") as requests:
        writer = csv.writer(requests)
        writer.writerow(["policy", "ticket", "request", "usd", "outcome"])
        for row in rows:
            if row["expected"] == "review":
                continue
            for version in ("baseline", "candidate"):
                key = row["id"]
                request = f"demo-{version}-{key}" if demo else request_ids[version, key]
                outcome = "correct" if row[version] == row["expected"] else "miss"
                writer.writerow([version, key, request, "0.003" if demo else "", outcome])


def run_vectoree(folder):
    """Only the built-in synthetic tickets go to the gateway, never an input CSV."""
    from route import PROMPT, gateway, predict

    if folder.exists():
        raise ValueError("Choose a new output directory; existing runs are never overwritten")
    client, model = gateway()
    prompts = {"baseline": PROMPT, "candidate": PROMPT + "\n" + CHANGE}
    rows = list(csv.DictReader(io.StringIO(SAMPLE)))
    request_ids = {}
    folder.mkdir()
    (folder / "prompts.json").write_text(json.dumps(prompts, indent=2), encoding="utf-8")
    with (folder / "trace.jsonl").open("w", encoding="utf-8") as trace:
        for i, row in enumerate(rows):
            versions = ("baseline", "candidate")
            for version in (versions if i % 2 == 0 else reversed(versions)):
                record = predict(client, model, row["ticket"], prompts[version])
                record.pop("evidence", None)
                record.update(policy=version, ticket=row["id"])
                print(json.dumps(record), file=trace, flush=True)
                if record.get("api_error"):
                    raise ValueError(f"{record['reason']}: stopped; check trace.jsonl before rerunning")
                row[version] = record["prediction"]
                request_ids[version, row["id"]] = record.get("request_id")
    with (folder / "cases.csv").open("w", newline="", encoding="utf-8") as cases:
        writer = csv.DictWriter(cases, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    write_ledger(folder / "requests.csv", rows, request_ids)
    with (folder / "cases.csv").open(encoding="utf-8") as cases:
        return grade(cases)


def grade(source, demo_ledger=None):
    rows = csv.DictReader(source)
    if rows.fieldnames != SAMPLE.splitlines()[0].split(","):
        raise ValueError("Use the CSV header from --sample")
    seen = set()
    scores = {"baseline": 0, "candidate": 0}
    regressions = []
    fixes = []
    errors = []
    demo_rows = []
    for row in rows:
        key = row["id"].strip()
        if not key or key in seen or None in row or not (row["ticket"] or "").strip():
            raise ValueError(f"Check ID, ticket and columns on line {rows.line_num}")
        seen.add(key)
        if demo_ledger:
            demo_rows.append(row)
        if row["expected"] not in LABELS:
            raise ValueError(f"{key}: unknown expected label")
        for version in scores:
            if row[version] not in LABELS | {"error"}:
                raise ValueError(f"{key}: missing or invalid {version} prediction")
            if row[version] == "error":
                errors.append(f"{key}: {version}")
            scores[version] += row[version] == row["expected"]
        before, after, target = row["baseline"], row["candidate"], row["expected"]
        if before != after:
            change = f"{key}: {before} -> {after} (expected {target})"
            if before == target:
                regressions.append(change)
            elif after == target:
                fixes.append(change)
    if not seen:
        raise ValueError("No cases to grade")
    if demo_ledger:
        if demo_rows != list(csv.DictReader(io.StringIO(SAMPLE))):
            raise ValueError("--demo-ledger only accepts the unedited six fictional cases")
        write_ledger(demo_ledger, demo_rows, {}, demo=True)
        print(f"Fictional charges only: {demo_ledger}", file=sys.stderr)
    for version, count in scores.items():
        print(f"{version}: {count}/{len(seen)}")
    for change in regressions:
        print("REGRESSION", change)
    for change in fixes:
        print("FIX", change)
    for error in errors:
        print("ERROR", error)
    return bool(regressions or errors)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("csv_file", nargs="?", type=argparse.FileType("r", encoding="utf-8-sig"))
    parser.add_argument("--sample", action="store_true")
    parser.add_argument("--gate", action="store_true", help="Exit 1 on regressions or technical errors")
    parser.add_argument("--demo-ledger", type=Path, metavar="NEW_CSV",
                        help="Export fictional charges for the unedited offline example only")
    parser.add_argument("--run-vectoree", type=Path, metavar="NEW_DIR",
                        help="Up to 12 billable calls on synthetic tickets; requires route.py")
    args = parser.parse_args()
    if sum(bool(x) for x in (args.sample, args.csv_file, args.run_vectoree)) > 1:
        parser.error("Choose one of --sample, an input CSV or --run-vectoree")
    if args.demo_ledger and (args.sample or args.run_vectoree):
        parser.error("--demo-ledger cannot be combined with --sample or --run-vectoree")
    if args.sample:
        sys.stdout.write(SAMPLE)
    else:
        try:
            if args.run_vectoree:
                broken = run_vectoree(args.run_vectoree)
            else:
                broken = grade(args.csv_file or io.StringIO(SAMPLE), args.demo_ledger)
        except (ValueError, csv.Error, OSError, ImportError) as exc:
            parser.error(str(exc))
        if args.gate and broken:
            sys.exit(1)
