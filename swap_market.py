"""Validated all-pool market totals and primary-pool OHLCV; raw chain proofs stay separate."""
import copy
import math
import re
from urllib.parse import urlencode
from assets import MASTER
from pools import swap_request
from scripts.project_runtime import canonical_address

PRIMARY = 'EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2'
DAY = 86400
WINDOWS = {'minute': (60, 6*3600), 'hour': (3600, 30*DAY), 'day': (DAY, 366*DAY)}


def finite(value, *, integer=False, positive=False):
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value) or value < 0 or (positive and value == 0) or (integer and int(value) != value):
        raise ValueError('Invalid market number')
    return value


def stats(value, now):
    source = value['stats']
    result = {k: finite(source[k], integer=k.startswith(('trades_', 'unique_'))) for k in (
        'volume_total', 'volume_buy', 'volume_sell', 'trades_total', 'trades_buy', 'trades_sell',
        'unique_traders', 'unique_buyers', 'unique_sellers')}
    if result['trades_total'] != result['trades_buy'] + result['trades_sell'] or not math.isclose(result['volume_total'], result['volume_buy'] + result['volume_sell'], rel_tol=1e-8, abs_tol=1e-6):
        raise ValueError('Inconsistent market totals')
    return {**result, 'asOf': now, 'from': now-DAY, 'to': now}


def candles(value, now, resolution, duration):
    if canonical_address(value['pool']) != canonical_address(PRIMARY):
        raise ValueError('Unexpected chart pool')
    rows = value['candles']
    if not rows or len(rows) > 5000:
        raise ValueError('Empty or oversized candles')
    previous = None
    for row in rows:
        time = finite(row['time'], integer=True)
        if time % resolution or time < (now-duration)//resolution*resolution or time > now or (previous is not None and time != previous + resolution):
            raise ValueError('Invalid candle continuity')
        values = [finite(row[k], positive=True) for k in ('open', 'high', 'low', 'close')]
        if not values[2] <= min(values[0], values[3]) <= max(values[0], values[3]) <= values[1]:
            raise ValueError('Invalid OHLC range')
        finite(row['volume']); finite(row['trades'], integer=True)
        previous = time
    if rows[-1]['time'] < now//resolution*resolution-resolution:
        raise ValueError('Stale candles')
    return {**value, 'asOf': now, 'from': now-duration, 'to': now, 'resolution': resolution}


def recent(value, now):
    rows = []
    for row in value:
        time = finite(row['time'], integer=True)
        if time > now or time < now-7*DAY or not isinstance(row['is_buy'], bool) or not re.fullmatch('[0-9a-fA-F]{64}', row['tx']):
            raise ValueError('Invalid market trade')
        finite(row['price_usd'], positive=True); finite(row['volume_usd'], positive=True)
        canonical_address(row['wallet']); canonical_address(row['pool'])
        rows.append(row)
    if not rows: raise ValueError('Empty market trades')
    return {'asOf': now, 'rows': rows}


def collect(previous, now):
    result = copy.deepcopy(previous) if previous else {}
    result.update(schema=1, token=MASTER, primaryPool=PRIMARY, source='Swap.coffee DEX Trades API')
    failed, succeeded = [], []
    prefix = '/v1/dextrades/' + MASTER
    def component(name, path, validate, target, key):
        try:
            value = validate(swap_request(path))
            target[key] = value
            succeeded.append(now)
        except (OSError, ValueError, KeyError, TypeError, RuntimeError):
            failed.append(name)
    component('stats', prefix+'/stats?'+urlencode({'from': now-DAY, 'to': now}), lambda v: stats(v, now), result, 'stats')
    component('recent', prefix+'/trades?limit=100&offset=0', lambda v: recent(v, now), result, 'recent')
    for currency in ('usd', 'ton'):
        target = result.setdefault('candles', {}).setdefault(currency, {})
        for name, (resolution, duration) in WINDOWS.items():
            query = urlencode({'pool': PRIMARY, 'currency': currency, 'resolution': resolution, 'from': now-duration, 'to': now})
            component(currency+'/'+name, prefix+'/candles?'+query, lambda v, r=resolution, d=duration: candles(v, now, r, d), target, name)
    if not succeeded: raise ValueError('No market component refreshed')
    result.update(asOf=now, failed=failed)
    return result


def apply_seed(previous, seed):
    if seed.get('token') != MASTER or seed.get('primaryPool') != PRIMARY:
        raise ValueError('Market seed identity mismatch')
    result = copy.deepcopy(previous) if previous else {k: seed[k] for k in ('schema', 'token', 'primaryPool', 'source')}
    for key in ('stats', 'recent'):
        item = seed[key]; now = item['asOf']
        checked = stats({'stats': item}, now) if key == 'stats' else recent(item['rows'], now)
        if result.get(key, {}).get('asOf', 0) < now: result[key] = checked
    for currency, groups in seed['candles'].items():
        if currency not in ('usd', 'ton'): raise ValueError('Invalid candle currency')
        target = result.setdefault('candles', {}).setdefault(currency, {})
        for name, item in groups.items():
            resolution, duration = WINDOWS[name]
            # Accept a longer original MCP query after trimming its leading bars.
            checked = candles(item, item['asOf'], resolution, duration)
            if target.get(name, {}).get('asOf', 0) < item['asOf']: target[name] = checked
    result['asOf'] = max(seed['asOf'], result.get('asOf', 0))
    return result
