def climb_stairs(n):
    prev, current = 1, 1
    for _ in range(n - 1):
        prev, current = current, prev + current
    return current
