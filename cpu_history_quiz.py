"""
CPU History Quiz

Shows a timeline of important processors, from the Intel 4004 in 1971
to modern chips, then quizzes you on what you learned.

Run it with:
    python3 cpu_history_quiz.py
"""

import random

# (year, name, maker, why it mattered)
TIMELINE = [
    (1971, "Intel 4004", "Intel",
     "The first commercial microprocessor. It put a whole CPU on one chip."),
    (1974, "Intel 8080", "Intel",
     "Powered early home computers like the Altair 8800."),
    (1975, "MOS 6502", "MOS Technology",
     "A cheap chip used in the Apple II, Commodore 64, and NES."),
    (1978, "Intel 8086", "Intel",
     "The start of the x86 family that most PCs still use today."),
    (1979, "Motorola 68000", "Motorola",
     "Used in the original Apple Macintosh, Amiga, and Sega Genesis."),
    (1985, "Intel 80386", "Intel",
     "Intel's first 32-bit x86 processor."),
    (1993, "Pentium", "Intel",
     "Intel's first chip to use the Pentium name instead of a number."),
    (1999, "Athlon", "AMD",
     "AMD's challenger to the Pentium, and the chip that pushed the race to 1 GHz."),
    (2003, "Athlon 64", "AMD",
     "Brought 64-bit computing to regular desktop PCs."),
    (2006, "Core 2 Duo", "Intel",
     "A big jump in performance and efficiency over the Pentium 4, and it was used in Intel-based Macs."),
    (2017, "Ryzen", "AMD",
     "AMD's comeback, bringing more cores to mainstream PCs."),
    (2020, "Apple M1", "Apple",
     "Apple's first own-designed chip for Macs, replacing Intel processors."),
]


def show_timeline():
    print("\n=== CPU Timeline ===\n")
    for year, name, maker, note in TIMELINE:
        print(f"{year}  {name} ({maker})")
        print(f"      {note}\n")


def ask(question, answer):
    """Ask one question. Returns True if the answer is correct."""
    reply = input(question + " ").strip().lower()
    if reply == str(answer).lower():
        print("Correct!\n")
        return True
    print(f"Not quite. The answer is {answer}.\n")
    return False


def run_quiz(rounds=5):
    print("\n=== Quiz ===")
    print("Type the answer and press Enter.\n")
    score = 0
    picks = random.sample(TIMELINE, min(rounds, len(TIMELINE)))

    for year, name, maker, note in picks:
        kind = random.choice(["year", "maker", "name"])
        if kind == "year":
            correct = ask(f"What year was the {name} released?", year)
        elif kind == "maker":
            correct = ask(f"Which company made the {name}?", maker)
        else:
            correct = ask(f"Which chip: {note}", name)
        if correct:
            score += 1

    print(f"You scored {score} out of {len(picks)}.")
    if score == len(picks):
        print("Perfect score!")
    elif score >= len(picks) / 2:
        print("Nice work!")
    else:
        print("Look through the timeline again and try once more.")


def main():
    print("CPU History Quiz")
    while True:
        print("\n1) See the timeline")
        print("2) Take the quiz")
        print("3) Quit")
        choice = input("Choose 1, 2, or 3: ").strip()
        if choice == "1":
            show_timeline()
        elif choice == "2":
            run_quiz()
        elif choice == "3":
            print("Bye!")
            break
        else:
            print("Please type 1, 2, or 3.")


if __name__ == "__main__":
    main()
