
#
# pytest doesn't recognize this file 
# if we put the code in any other file for some rason
#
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


def test_valid_id_sequence():
    # Example: "1234"
    # digit sum = 1+2+3+4 = 10
    # odd sum from 1..10 = 1+3+5+7+9 = 25
    assert sum_of_odds_from_id("1234") == 25


def test_empty_or_spaced_input():
    assert sum_of_odds_from_id("") == 0
    assert sum_of_odds_from_id("     ") == 0


def test_invalid_characters():
    assert sum_of_odds_from_id("12A34") == 0
    assert sum_of_odds_from_id("98@21") == 0