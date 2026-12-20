"""Cooperative network deadline shared by nested readers and retries."""
import time
from contextlib import contextmanager
from contextvars import ContextVar

_deadline = ContextVar("network_deadline", default=None)


def remaining(default=20):
    end = _deadline.get()
    if end is None:
        return default
    left = end - time.monotonic()
    if left <= 0:
        raise TimeoutError("Network collection budget exhausted")
    return min(default, left)


def pause(seconds):
    if remaining(seconds + .01) < seconds:
        raise TimeoutError("Retry would exceed collection budget")
    time.sleep(seconds)


@contextmanager
def budget(seconds):
    outer = _deadline.get()
    end = time.monotonic() + seconds
    token = _deadline.set(min(outer, end) if outer is not None else end)
    try:
        yield
    finally:
        _deadline.reset(token)
