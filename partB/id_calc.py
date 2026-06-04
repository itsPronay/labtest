

def sum_of_odds_from_id(student_id):

    split = student_id.split()
    cleaned = "".join(split)

    if not cleaned or not cleaned.isdigit():
        return 0

    digit_sum = sum(int(digit) for digit in cleaned)


    cumulative_sum = 0
    for i in range(1, digit_sum + 1):
        if i % 2 != 0:
            cumulative_sum += i

    print(cumulative_sum)
    return cumulative_sum

if __name__ == "__main__":
    sum_of_odds_from_id("2023100000376")