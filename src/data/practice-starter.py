"""Starter for the OpenFloor Academy practice data.

Needs Python 3.9 or later and nothing else. Put this file in the same folder as
openfloor-sim-trend-market.csv, then run:

    python openfloor_practice.py

It repeats the worked test of the lesson "Backtesting basics": own the index while its 10-day
average is above its 50-day average, and hold cash otherwise. All prices are simulated.

This script is free to use, change and share under the MIT License.
Copyright (c) 2026 NexWave Capital LLC
"""

import csv
from pathlib import Path

DATA = Path(__file__).with_name("openfloor-sim-trend-market.csv")
FAST, SLOW = 10, 50  # days in the two averages
COST = 0.001         # 0.10% of the account at each position change
START = 50           # the 51st day, because Python counts from 0


def load_closes(path):
    with open(path, newline="", encoding="utf-8") as file:
        return [float(row["Close"]) for row in csv.DictReader(file)]


def average(prices, day, length):
    """Average of the last `length` closes, up to and including `day`."""
    return sum(prices[day - length + 1 : day + 1]) / length


def signal(prices, day):
    """1 to own the index, 0 to hold cash. Uses only prices known at the close of `day`."""
    return 1 if average(prices, day, FAST) > average(prices, day, SLOW) else 0


def run(prices, rule, cost=COST):
    """Each close decides the position held from that close to the next one."""
    account, peak, drawdown, changes, held = 10_000.0, 10_000.0, 0.0, 0, 0
    for day in range(START, len(prices) - 1):
        position = rule(prices, day)
        change = abs(position - held)
        account *= 1 + position * (prices[day + 1] / prices[day] - 1) - change * cost
        changes += change
        held = position
        peak = max(peak, account)
        drawdown = max(drawdown, 1 - account / peak)
    return account, drawdown, changes


def report(name, result):
    account, drawdown, changes = result
    print(f"{name:<28} ${account:>9,.0f}   largest drawdown {drawdown:4.0%}   changes {changes:>3}")


if __name__ == "__main__":
    closes = load_closes(DATA)
    print(f"{len(closes):,} simulated days, starting with $10,000 on day {START + 1}\n")
    report("Buy and hold", run(closes, lambda prices, day: 1, cost=0))
    report(f"{FAST}/{SLOW}-day rule, no costs", run(closes, signal, cost=0))
    report(f"{FAST}/{SLOW}-day rule, after costs", run(closes, signal))
    # Next: set FAST, SLOW = 3, 15 and run it again. Then write a rule of your own.
