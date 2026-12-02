"""
Menu-Driven App with PDF Export
Programming for Data Science - Seyran Gurbanov

One program with 23 small coding tasks.
The user picks a task from the menu, enters the inputs, sees the result
and can save the Task Name, Inputs and Result to a PDF file.

The same file runs in three places:
  * terminal:            python menu_app.py
  * Google Colab/Jupyter: run the file in a cell, then:  await main()
  * web browser:         the portfolio page runs it with Pyodide
"""

import asyncio
import random
import string
import sys
from datetime import datetime

IN_BROWSER = sys.platform == "emscripten"

TASKS = [
    "Extract the first and last characters of a string",
    "Reverse a string using slicing",
    "Extract every third character from a string",
    "Remove the first two and last two characters from a string",
    "Return the middle three characters of a string (function)",
    "Find the second lowest and second highest numbers in a list",
    "Find the length of a string using len()",
    "Input 10 values and display the highest and lowest",
    "Display a diamond pattern using loops",
    "Print the multiplication table of an entered number using loops",
    "Calculate the area of a rectangle",
    "Check if a number is prime (function)",
    "Simple calculator (+, -, *, /)",
    "Generate a random password",
    "Convert temperatures between Celsius and Fahrenheit",
    "Count the frequency of words in a text",
    "Format a float to two decimal places",
    "Print a formatted table of names and ages",
    "Create a greeting with name and age using f-strings",
    "Format a large number with comma separators",
    "Convert a date (YYYY-MM-DD) to Month Day, Year",
    "Multiplication table (1-10) of a number using a for loop",
    "While loop: first number divisible by a divisor in a range",
]
EXIT_OPTION = len(TASKS) + 1  # 24


# ------------------------------------------------------------------
# input helpers (async, so the same code works in the browser)
# ------------------------------------------------------------------
if IN_BROWSER:
    from js import askInput  # provided by the web page

    async def ask(prompt):
        return str(await askInput(prompt))
else:
    async def ask(prompt):
        return input(prompt)


async def ask_text(prompt, min_len=1):
    while True:
        value = (await ask(prompt)).strip()
        if len(value) >= min_len:
            return value
        print(f"Please enter at least {min_len} character(s).")


async def ask_int(prompt, minimum=None, maximum=None):
    while True:
        raw = (await ask(prompt)).strip()
        try:
            value = int(raw)
        except ValueError:
            print("Please enter a whole number.")
            continue
        if minimum is not None and value < minimum:
            print(f"Please enter a number of at least {minimum}.")
            continue
        if maximum is not None and value > maximum:
            print(f"Please enter a number not bigger than {maximum}.")
            continue
        return value


async def ask_float(prompt, positive=False):
    while True:
        raw = (await ask(prompt)).strip().replace(",", ".")
        try:
            value = float(raw)
        except ValueError:
            print("Please enter a number, for example 12.5")
            continue
        if positive and value <= 0:
            print("Please enter a number bigger than 0.")
            continue
        return value


async def ask_choice(prompt, options):
    options = [o.lower() for o in options]
    while True:
        value = (await ask(prompt)).strip().lower()
        if value in options:
            return value
        print("Please type one of: " + ", ".join(options))


# ------------------------------------------------------------------
# helper functions used by the tasks
# ------------------------------------------------------------------
def middle_three(text):
    """Return the middle three characters of a string."""
    mid = len(text) // 2
    return text[mid - 1: mid + 2]


def is_prime(n):
    """Return True if n is a prime number."""
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def diamond(rows):
    """Return a diamond pattern as text."""
    lines = []
    for i in range(1, rows + 1):
        lines.append(" " * (rows - i) + "*" * (2 * i - 1))
    for i in range(rows - 1, 0, -1):
        lines.append(" " * (rows - i) + "*" * (2 * i - 1))
    return "\n".join(lines)


# ------------------------------------------------------------------
# the 23 tasks: each returns (inputs, result)
# ------------------------------------------------------------------
async def task1():
    s = await ask_text("Enter a string: ")
    return {"String": s}, f"First character: {s[0]}\nLast character: {s[-1]}"


async def task2():
    s = await ask_text("Enter a string: ")
    return {"String": s}, f"Reversed: {s[::-1]}"


async def task3():
    s = await ask_text("Enter a string: ")
    return {"String": s}, f"Every third character (s[::3]): {s[::3]}"


async def task4():
    s = await ask_text("Enter a string (at least 5 characters): ", 5)
    return {"String": s}, f"Without first two and last two: {s[2:-2]}"


async def task5():
    s = await ask_text("Enter a string (at least 3 characters): ", 3)
    note = "" if len(s) % 2 else "\n(The length is even, so the middle is shifted one step left.)"
    return {"String": s}, f"Middle three characters: {middle_three(s)}{note}"


async def task6():
    while True:
        raw = await ask_text("Enter numbers separated by spaces: ")
        try:
            numbers = [float(x) for x in raw.replace(",", " ").split()]
        except ValueError:
            print("Please enter only numbers, for example: 4 8 1 9 3")
            continue
        unique = sorted(set(numbers))
        if len(unique) < 2:
            print("Please enter at least two different numbers.")
            continue
        break
    show = lambda x: int(x) if x == int(x) else x
    return ({"Numbers": raw},
            f"Sorted unique values: {[show(x) for x in unique]}\n"
            f"Second lowest: {show(unique[1])}\nSecond highest: {show(unique[-2])}")


async def task7():
    s = await ask("Enter a string: ")
    return {"String": s}, f"Length of the string: {len(s)}"


async def task8():
    values = []
    for i in range(1, 11):
        values.append(await ask_float(f"Value {i}/10: "))
    show = lambda x: int(x) if x == int(x) else x
    return ({"Values": ", ".join(str(show(v)) for v in values)},
            f"Highest: {show(max(values))}\nLowest: {show(min(values))}")


async def task9():
    rows = await ask_int("Enter the number of rows for half of the diamond (1-15): ", 1, 15)
    return {"Rows": rows}, "Diamond pattern:\n" + diamond(rows)


async def task10():
    n = await ask_int("Enter a number: ")
    limit = await ask_int("Up to which multiplier? (for example 10): ", 1, 50)
    lines = []
    i = 1
    while i <= limit:  # a while loop here, task 22 uses a for loop
        lines.append(f"{n} x {i} = {n * i}")
        i += 1
    return {"Number": n, "Up to": limit}, "\n".join(lines)


async def task11():
    length = await ask_float("Enter the length: ", positive=True)
    width = await ask_float("Enter the width: ", positive=True)
    return {"Length": length, "Width": width}, f"Area = {length} x {width} = {length * width:.2f}"


async def task12():
    n = await ask_int("Enter a whole number: ")
    word = "is a prime number" if is_prime(n) else "is not a prime number"
    return {"Number": n}, f"{n} {word}."


async def task13():
    a = await ask_float("Enter the first number: ")
    op = await ask_choice("Enter an operator (+, -, *, /): ", ["+", "-", "*", "/"])
    b = await ask_float("Enter the second number: ")
    if op == "+":
        result = a + b
    elif op == "-":
        result = a - b
    elif op == "*":
        result = a * b
    elif b == 0:
        return {"Expression": f"{a} / {b}"}, "Error: cannot divide by zero."
    else:
        result = a / b
    return {"Expression": f"{a} {op} {b}"}, f"{a} {op} {b} = {round(result, 4)}"


async def task14():
    length = await ask_int("Password length (6-64): ", 6, 64)
    pool = string.ascii_letters + string.digits + "!@#$%&*?"
    rng = random.SystemRandom()
    # make sure there is at least one of each kind
    chars = [rng.choice(string.ascii_lowercase), rng.choice(string.ascii_uppercase),
             rng.choice(string.digits), rng.choice("!@#$%&*?")]
    chars += [rng.choice(pool) for _ in range(length - 4)]
    rng.shuffle(chars)
    return {"Length": length}, "Password: " + "".join(chars)


async def task15():
    way = await ask_choice("Convert from (C) Celsius or (F) Fahrenheit? ", ["c", "f"])
    t = await ask_float("Enter the temperature: ")
    if way == "c":
        return {"Celsius": t}, f"{t} °C = {t * 9 / 5 + 32:.2f} °F"
    return {"Fahrenheit": t}, f"{t} °F = {(t - 32) * 5 / 9:.2f} °C"


async def task16():
    text = await ask_text("Enter a text: ")
    words = [w.strip(string.punctuation).lower() for w in text.split()]
    freq = {}
    for w in words:
        if w:
            freq[w] = freq.get(w, 0) + 1
    rows = sorted(freq.items(), key=lambda kv: (-kv[1], kv[0]))
    lines = [f"{w:<15} {c}" for w, c in rows]
    return {"Text": text}, "Word frequency:\n" + "\n".join(lines)


async def task17():
    x = await ask_float("Enter a decimal number: ")
    return {"Number": x}, f"Two decimals: {x:.2f}"


async def task18():
    n = await ask_int("How many people? (1-10): ", 1, 10)
    people = []
    for i in range(1, n + 1):
        name = await ask_text(f"Name {i}: ")
        age = await ask_int(f"Age of {name}: ", 0, 130)
        people.append((name, age))
    width = max(4, max(len(p[0]) for p in people))
    line = "+" + "-" * (width + 2) + "+-----+"
    rows = [line, f"| {'Name':<{width}} | Age |", line]
    rows += [f"| {name:<{width}} | {age:>3} |" for name, age in people]
    rows.append(line)
    return {"People": ", ".join(f"{a} ({b})" for a, b in people)}, "\n".join(rows)


async def task19():
    name = await ask_text("Enter your name: ")
    age = await ask_int("Enter your age: ", 0, 130)
    return {"Name": name, "Age": age}, f"Hello, {name}! You are {age} years old. Nice to meet you."


async def task20():
    while True:
        raw = (await ask_text("Enter a large number: ")).replace(",", "").replace(" ", "")
        try:
            value = int(raw)
            text = f"{value:,}"
        except ValueError:
            try:
                value = float(raw)
                text = f"{value:,.2f}"
            except ValueError:
                print("Please enter a number, for example 1000000")
                continue
        return {"Number": raw}, f"Formatted: {text}"


async def task21():
    while True:
        raw = await ask_text("Enter a date (YYYY-MM-DD): ")
        try:
            d = datetime.strptime(raw, "%Y-%m-%d")
            break
        except ValueError:
            print("Wrong format. Example: 2026-12-02")
    return {"Date": raw}, f"Formatted date: {d.strftime('%B')} {d.day}, {d.year}"


async def task22():
    n = await ask_int("Enter a number: ")
    lines = [f"{n} x {i} = {n * i}" for i in range(1, 11)]
    return {"Number": n}, "\n".join(lines)


async def task23():
    start = await ask_int("Range start: ")
    end = await ask_int("Range end: ")
    divisor = await ask_int("Divisor (not 0): ")
    while divisor == 0:
        divisor = await ask_int("Divisor cannot be 0. Enter again: ")
    if start > end:
        start, end = end, start
    n = start
    found = None
    while n <= end:
        if n % divisor == 0:
            found = n
            break
        n += 1
    inputs = {"Range": f"{start} to {end}", "Divisor": divisor}
    if found is None:
        return inputs, f"No number between {start} and {end} is divisible by {divisor}."
    return inputs, f"First number divisible by {divisor}: {found}"


RUNNERS = [task1, task2, task3, task4, task5, task6, task7, task8, task9, task10, task11, task12,
           task13, task14, task15, task16, task17, task18, task19, task20, task21, task22, task23]


# ------------------------------------------------------------------
# PDF export
# ------------------------------------------------------------------
SAVED = []          # every result the user decided to store
PDF_NAME = "menu_app_results.pdf"


def save_pdf_python(records, filename=PDF_NAME):
    """Write all stored results to one PDF (terminal / Colab) with reportlab."""
    try:
        from reportlab.lib.pagesizes import A4
        from reportlab.pdfgen import canvas
        from reportlab.lib.utils import simpleSplit
    except ImportError:
        import subprocess
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "reportlab"])
        from reportlab.lib.pagesizes import A4
        from reportlab.pdfgen import canvas
        from reportlab.lib.utils import simpleSplit

    w, h = A4
    pdf = canvas.Canvas(filename, pagesize=A4)
    y = h - 50

    def line(text, font="Helvetica", size=10, gap=4):
        nonlocal y
        for part in simpleSplit(str(text).replace("°", ""), font, size, w - 100) or [""]:
            if y < 50:
                pdf.showPage()
                y = h - 50
            pdf.setFont(font, size)
            pdf.drawString(50, y, part)
            y -= size + gap

    line("Menu-Driven App - Saved Results", "Helvetica-Bold", 16, 8)
    line("Seyran Gurbanov - Programming for Data Science", size=10, gap=10)
    for r in records:
        y -= 8
        line(f"Task {r['no']}: {r['name']}", "Helvetica-Bold", 12, 6)
        for k, v in r["inputs"].items():
            line(f"Input - {k}: {v}")
        for row in r["result"].split("\n"):
            line(row, "Courier", 10, 3)
        line(r["time"], "Helvetica-Oblique", 8)
    pdf.save()
    return filename


def store_result(no, name, inputs, result):
    SAVED.append({"no": no, "name": name, "inputs": {k: str(v) for k, v in inputs.items()},
                  "result": result, "time": datetime.now().strftime("%d.%m.%Y %H:%M")})
    if IN_BROWSER:
        import json
        from js import savePdf  # jsPDF on the web page
        savePdf(json.dumps(SAVED))
        return "the PDF file was downloaded"
    path = save_pdf_python(SAVED)
    return f"saved to {path}"


# ------------------------------------------------------------------
# main loop
# ------------------------------------------------------------------
def show_menu():
    print("\n================ MENU ================")
    for i, name in enumerate(TASKS, start=1):
        print(f"{i:>2}. {name}")
    print(f"{EXIT_OPTION:>2}. Exit")
    print("======================================")


async def main():
    print("Welcome! This program runs 23 small coding tasks.")
    while True:
        show_menu()
        choice = await ask_int("Please select which task you want to run: ", 1, EXIT_OPTION)
        if choice == EXIT_OPTION:
            print("Goodbye!")
            break
        name = TASKS[choice - 1]
        print(f"\n--- Task {choice}: {name} ---")
        inputs, result = await RUNNERS[choice - 1]()
        print("\nResult:")
        print(result)
        answer = await ask_choice("\nDo you want to store the result in a PDF? (yes/no): ", ["yes", "no", "y", "n"])
        if answer in ("yes", "y"):
            print("Stored: " + store_result(choice, name, inputs, result) + ".")
        print("Back to the menu...")


if __name__ == "__main__" and not IN_BROWSER:
    try:
        asyncio.get_running_loop()
        print("Notebook detected: run  await main()  in the next cell.")
    except RuntimeError:
        asyncio.run(main())
