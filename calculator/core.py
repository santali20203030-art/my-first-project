"""Calculator core logic."""


def calculate(left: float, operator: str, right: float) -> float:
    """Calculate an expression with two operands and one operator.

    Supported operators: +, -, *, /
    """
    if operator == "+":
        return left + right
    if operator == "-":
        return left - right
    if operator == "*":
        return left * right
    if operator == "/":
        if right == 0:
            raise ValueError("除数不能为 0")
        return left / right
    raise ValueError(f"不支持的运算符: {operator}")
