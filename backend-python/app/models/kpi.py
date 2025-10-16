class KPI:
    def __init__(self, name, value, target, period):
        self.name = name
        self.value = value
        self.target = target
        self.period = period

    def is_on_target(self):
        return self.value >= self.target

    def __repr__(self):
        return f"KPI(name={self.name}, value={self.value}, target={self.target}, period={self.period})"