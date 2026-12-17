"""Compare model spend on matched tickets. All sample prices are fictional."""
import argparse
import csv
import io
import sys
from decimal import Decimal, InvalidOperation

SAMPLE = """policy,ticket,request,usd,outcome
A,T01,a1,0.002,correct
A,T02,a2,0.002,retry
A,T02,a3,0.002,correct
A,T03,a4,0.002,retry
A,T03,a5,0.002,miss
A,T06,a6,0.002,correct
B,T01,b1,0.003,correct
B,T02,b2,0.003,correct
B,T03,b3,0.003,correct
B,T06,b4,0.003,correct
"""


def summarize(source, pilot=False):
    rows = csv.DictReader(source)
    if rows.fieldnames != SAMPLE.splitlines()[0].split(","):
        raise ValueError("Use the CSV header from --sample")
    requests = set()
    policies = {}
    for row in rows:
        if not row.get("usd") or not row.get("request"):
            raise ValueError(f"Reconcile the request ID and USD charge on line {rows.line_num}")
        if None in row or not all(value and value.strip() == value for value in row.values()):
            raise ValueError(f"Missing or malformed fields on line {rows.line_num}")
        request = row["request"]
        if request in requests:
            raise ValueError(f"Duplicate request: {request}")
        requests.add(request)
        cost = Decimal(row["usd"])
        if not cost.is_finite() or cost < 0:
            raise ValueError(f"Invalid USD cost: {request}")
        tickets = policies.setdefault(row["policy"], {})
        calls = tickets.setdefault(row["ticket"], [])
        if row["outcome"] not in ("correct", "miss", "retry"):
            raise ValueError(f"Invalid outcome: {request}")
        if calls and calls[-1][0] != "retry":
            raise ValueError(f"Call after final outcome: {request}")
        calls.append((row["outcome"], cost))
    if not policies:
        raise ValueError("No requests to price")
    demo = [request.startswith("demo-") for request in requests]
    if any(demo) and not all(demo):
        raise ValueError("Do not mix fictional demo rows with other requests")
    if all(demo):
        print("Offline example: fictional charges, not a Vectoree bill.")
    cohort = set(next(iter(policies.values())))
    if pilot and (set(policies) != {"baseline", "candidate"}
                  or cohort != {"T01", "T02", "T03", "T06"} or len(requests) != 8):
        raise ValueError("Expected the eight specialist requests from one complete grade.py run")
    for name, tickets in policies.items():
        if set(tickets) != cohort:
            raise ValueError(f"{name}: policies must cover the same ticket IDs")
        if any(calls[-1][0] == "retry" for calls in tickets.values()):
            raise ValueError(f"{name}: missing final outcome")
    for name, tickets in policies.items():
        costs = [usd for calls in tickets.values() for _, usd in calls]
        wins = sum(calls[-1][0] == "correct" for calls in tickets.values())
        total = sum(costs)
        unit = f"${total / wins:.6f}" if wins else "n/a"
        print(f"{name}: {len(costs)} calls, {wins}/{len(tickets)} correct, "
              f"${total:.6f} total, {unit} per correct ticket")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv_file", nargs="?", type=argparse.FileType("r", encoding="utf-8-sig"))
    parser.add_argument("--sample", action="store_true")
    parser.add_argument("--pilot", action="store_true", help="Check the grade.py specialist cohort")
    args = parser.parse_args()
    if args.sample and args.csv_file:
        parser.error("Choose --sample or an input CSV, not both")
    if args.pilot and (not args.csv_file or args.sample):
        parser.error("--pilot requires a completed requests.csv from grade.py")
    if args.sample:
        sys.stdout.write(SAMPLE)
    else:
        try:
            summarize(args.csv_file or io.StringIO(SAMPLE), args.pilot)
        except InvalidOperation:
            parser.error("Use decimal USD amounts without currency symbols")
        except (ValueError, csv.Error) as exc:
            parser.error(str(exc))
