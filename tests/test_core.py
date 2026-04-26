from calculator.core import calculate


def test_add() -> None:
    assert calculate(1, "+", 2) == 3


def test_subtract() -> None:
    assert calculate(5, "-", 2) == 3


def test_multiply() -> None:
    assert calculate(3, "*", 4) == 12


def test_divide() -> None:
    assert calculate(8, "/", 2) == 4
