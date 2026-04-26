"""Simple CLI calculator."""

from calculator import calculate


def main() -> None:
    print("简单计算器（支持 + - * /）")
    expr = input("请输入表达式（例如: 3 + 5）: ").strip()
    parts = expr.split()

    if len(parts) != 3:
        print("输入格式错误，请使用: 数字 运算符 数字")
        return

    left_raw, operator, right_raw = parts

    try:
        left = float(left_raw)
        right = float(right_raw)
        result = calculate(left, operator, right)
        print(f"结果: {result}")
    except ValueError as error:
        print(f"错误: {error}")


if __name__ == "__main__":
    main()
