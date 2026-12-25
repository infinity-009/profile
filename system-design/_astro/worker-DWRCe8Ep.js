(function(){"use strict";const m=String.raw`
import ast, builtins, contextlib, difflib, importlib.util, io, json, math, random, re, sys, time, warnings
import numpy as np

YOURS = 'your code'

class Wrong(Exception):
    """A test did not get what it needed. The words are for the reader."""


# ---------------------------------------------------------------- saying values in words

def say(v):
    if v is None or isinstance(v, (bool, np.bool_)): return str(v)
    if isinstance(v, (int, np.integer)): return str(int(v))
    if isinstance(v, (float, np.floating)):
        v = float(v)
        if math.isnan(v): return 'nan'
        if math.isinf(v): return 'infinity' if v > 0 else 'minus infinity'
        if v == round(v) and abs(v) < 1e6: return str(int(v))
        if v and (abs(v) >= 1e12 or abs(v) < 1e-4): return f'{v:.2e}'
        return f'{v:.0f}' if abs(v) >= 1e4 else f'{v:.4g}'
    if isinstance(v, str): return '"' + v + '"'
    if isinstance(v, np.ndarray):
        if v.ndim == 0: return say(v.item())
        if v.size <= 8 and v.ndim <= 2: return say(v.tolist())
        return f'an array of shape {v.shape}'
    if isinstance(v, (list, tuple)):
        inside = ', '.join(say(x) for x in v[:8]) + (f', and {len(v) - 8} more' if len(v) > 8 else '')
        return f'[{inside}]' if isinstance(v, list) else f'({inside},)' if len(v) == 1 else f'({inside})'
    if isinstance(v, dict): return '{' + ', '.join(f'{say(k)}: {say(x)}' for k, x in list(v.items())[:6]) + '}'
    if isinstance(v, (set, frozenset)): return '{' + ', '.join(sorted(say(x) for x in v)[:8]) + '}' if v else 'an empty set'
    if callable(v): return f'the function {getattr(v, "__name__", "?")}'
    return f'a {type(v).__name__}'


def kind(v):
    if v is None: return 'nothing'
    if isinstance(v, np.ndarray): return f'an array of shape {v.shape}'
    if isinstance(v, (list, tuple)): return f'a {type(v).__name__} of {len(v)}'
    return say(v)


# ---------------------------------------------------------------- what a test may use

def check(ok, message):
    if not ok: raise Wrong(message)


def exact(want):
    """Must this be equal, rather than close? Words, True and False, sets, and lists that are not a tidy table of numbers."""
    if isinstance(want, (str, bool, np.bool_, dict, set, frozenset)) or want is None: return True
    if not isinstance(want, (list, tuple)): return False
    if any(isinstance(x, (str, bool, tuple, dict, set)) or x is None for x in want): return True
    return len({len(x) for x in want if isinstance(x, list)}) > 1 or any(exact(x) for x in want if isinstance(x, list))


def same(got, want, what, tol=1e-6):
    """what is a noun phrase: 'The error for guesses 2, 2, 2'."""
    if got is None and want is not None: raise Wrong(f'{what} should be {say(want)}. You gave back nothing. Is a return missing?')
    if exact(want):
        got = got.tolist() if isinstance(got, np.ndarray) else got
        if type(want) in (list, tuple) and isinstance(got, (list, tuple)): got = type(want)(got)
        if got != want: raise Wrong(f'{what} should be {say(want)}. Yours is {say(got)}.')
        return
    if isinstance(got, (list, tuple)) and any(x is None for x in got): raise Wrong(f'{what} should be {say(want)}. Yours is {say(got)}. Is a return missing?')
    w = np.asarray(want, dtype=float)
    try:
        g = np.asarray(got, dtype=float)
    except (TypeError, ValueError):
        raise Wrong(f'{what} should be {say(want)}. You gave back {kind(got)}.')
    if g.shape != w.shape and g.ndim == w.ndim == 1 and max(g.size, w.size) <= 8: raise Wrong(f'{what} should be {say(w)}. Yours is {say(g)}.')
    if g.shape != w.shape:
        need = 'one number' if w.shape == () else f'an array of shape {w.shape}'
        raise Wrong(f'{what} should be {need}. You gave back {"one number" if g.shape == () else f"an array of shape {g.shape}"}.')
    if np.isnan(g).any() and not np.isnan(w).any():
        raise Wrong(f'{what} should be {say(w) if w.size <= 8 else "plain numbers"}. Yours has nan in it. nan means “not a number”, and it comes from 0 divided by 0, or from infinity minus infinity.')
    off = ~np.isclose(g, w, rtol=tol, atol=tol)
    if not off.any(): return
    if w.size <= 8: raise Wrong(f'{what} should be {say(w)}. Yours is {say(g)}.')
    at = tuple(int(i) for i in np.unravel_index(np.argmax(off), w.shape))
    raise Wrong(f'{what} should be right in all {w.size} places, and {int(off.sum())} of yours are not. At {list(at)} the number should be {say(w[at])}. Yours is {say(g[at])}.')


def parts(got, *names):
    """Take apart a function's answer when it should hold several things."""
    names_ = ', '.join(names[:-1]) + ' and ' + names[-1]
    if not isinstance(got, (tuple, list)) or len(got) != len(names):
        raise Wrong(f'Give back {["no", "one", "two", "three", "four", "five"][len(names)]} things, in this order: {names_}. You gave back {kind(got)}.')
    return got


def gradient_by_nudging(f, w, e=1e-5):
    """Move each number of w a little and watch f. Slow, simple, and hard to get wrong."""
    w = np.asarray(w, dtype=float)
    out = np.zeros_like(w)
    for i in np.ndindex(w.shape):
        up, down = w.copy(), w.copy()
        up[i] += e
        down[i] -= e
        out[i] = (f(up) - f(down)) / (2 * e)
    return out


# ---------------------------------------------------------------- several files

FILES = {}   # the project that was loaded last: its names and its texts

class Shelf:
    """Lets the files of a small project import each other, without a disk."""
    def find_spec(self, name, path=None, target=None):
        return importlib.util.spec_from_loader(name, self) if f'{name}.py' in FILES else None
    def create_module(self, spec): return None
    def exec_module(self, module):
        name = f'{module.__name__}.py'
        exec(compile(FILES[name], name, 'exec'), module.__dict__)


def project(files):
    """Every file as a module, by its name, loaded afresh."""
    if not any(isinstance(f, Shelf) for f in sys.meta_path): sys.meta_path.insert(0, Shelf())
    for name in [*FILES, *files]: sys.modules.pop(name[:-3], None)
    files = dict(files)
    FILES.clear()
    FILES.update(files)
    return {name[:-3]: importlib.import_module(name[:-3]) for name in files}


TOOLS = {'project': project, 'np': np, 'math': math, 'random': random, 'Wrong': Wrong, 'say': say, 'kind': kind, 'check': check, 'same': same, 'parts': parts, 'gradient_by_nudging': gradient_by_nudging}


# ---------------------------------------------------------------- turning Python's errors into help

def near(word, known):
    found = difflib.get_close_matches(str(word), [str(k) for k in known], 1, 0.6)
    return f' Did you mean {found[0]}?' if found else ''


SAID = [
    (r"unsupported operand type\(s\) for (.+): '(\w+)' and '(\w+)'", lambda m, e: f'Python cannot use {m[1]} between {a(m[2])} and {a(m[3])}.' + (' For sums on every number at once, turn a list into an array first: np.asarray(...).' if 'list' in m[0] else ' Something is None here. A function with no return gives back None.' if 'None' in m[0] else '')),
    (r"'NoneType' object", lambda m, e: 'Something here is None. A function with no return gives back None, and so does a list method such as sort or append.'),
    (r"'(\w+)' object is not callable", lambda m, e: f'Something here is {a(m[1])}, and it is being called with round brackets as if it were a function. Did you mean square brackets, or forget a multiplication sign?'),
    (r"'(\w+)' object is not (subscriptable|iterable)", lambda m, e: f'Something here is {a(m[1])}, which has no items inside to take out.'),
    (r"'(\w+)' object has no attribute '(\w+)'", lambda m, e: f'This is {a(m[1])}, and it has no {m[2]}.' + (' Turn it into an array first: np.asarray(...).' if m[1] in ('list', 'tuple') and hasattr(np.ndarray, m[2]) else near(m[2], dir(getattr(e, 'obj', None))))),
    (r"module '(\w+)' has no attribute '(\w+)'", lambda m, e: f'There is no {m[2]} in {m[1]}.' + near(m[2], dir(sys.modules.get(m[1])))),
    (r"operands could not be broadcast together with shapes (\([\d,]*\)) (\([\d,]*\))", lambda m, e: f'NumPy cannot line up an array of shape {m[1]} with one of shape {m[2]}. Counting from the right, each pair of sizes must be equal, or one of them must be 1. keepdims=True often helps.'),
    (r"matmul: .*size (\d+) is different from (\d+)", lambda m, e: f'A @ B needs the last size of A to equal the second to last size of B. Here they are {m[2]} and {m[1]}. Is one of them the wrong way round?'),
    (r"shapes (\([\d,]*\)) and (\([\d,]*\)) not aligned", lambda m, e: f'These two do not fit together for a dot product: {m[1]} and {m[2]}. The last size of the first must equal the second to last size of the second.'),
    (r"truth value of an array", lambda m, e: 'An if, an and, or an or is looking at a whole array, and it needs one True or False. To choose number by number, use np.where(...) or np.maximum(...).'),
    (r"cannot reshape array of size (\d+) into shape (\([\d,-]*\))", lambda m, e: f'{m[1]} numbers cannot be rearranged into shape {m[2]}. The sizes must multiply to {m[1]}.'),
    (r"index (-?\d+) is out of bounds for axis (\d+) with size (\d+)", lambda m, e: f'This asks for place {m[1]}, but there are only {m[3]} places there, numbered 0 to {int(m[3]) - 1}.'),
    (r"(list|string|tuple) index out of range", lambda m, e: f'This asks for a place past the end of a {m[1]}. Places are numbered from 0, so the last one is the length minus 1.'),
    (r"not enough values to unpack \(expected (\d+), got (\d+)\)|too many values to unpack \(expected (\d+)", lambda m, e: 'The number of names on the left is not the number of things on the right.'),
    (r"missing (\d+) required (?:positional|keyword-only) arguments?: (.+)", lambda m, e: f'A function was called without {m[2]}. If it is yours, keep the def line as it was.'),
    (r"takes (?:from )?(\d+)(?: to \d+)? positional arguments? but (\d+)", lambda m, e: f'A function was given {m[2]} things and it takes {m[1]}. If it is yours, keep the def line as it was.'),
    (r"only (?:length-1|integer scalar|0-dimensional) arrays can be converted", lambda m, e: 'One number was needed here, and this is a whole array. For example, math.exp takes one number and np.exp takes an array.'),
    (r"inhomogeneous shape|setting an array element with a sequence", lambda m, e: 'These rows do not all have the same length, so NumPy cannot put them into one table.'),
    (r"iterable argument is empty|zero-size array to reduction", lambda m, e: 'This asks for the largest or the smallest of nothing at all. The list is empty.'),
    (r"kth\(=(-?\d+)\) out of bounds \((\d+)\)", lambda m, e: f'np.argpartition was asked for place {m[1]}, and there are only {m[2]} numbers.'),
    (r"'(.+)' not supported between instances of '(\w+)' and '(\w+)'", lambda m, e: f'Python cannot compare {a(m[2])} with {a(m[3])}.'),
    (r"must be real number, not (\w+)", lambda m, e: f'One number was needed here, and this is {a(m[1])}. The functions in math take one number. The ones in np take arrays.'),
    (r"can only be applied to|_UFuncOutputCastingError|Cannot cast ufunc '(\w+)' output from dtype\('(\w+)'\) to dtype\('(\w+)'\)", lambda m, e: 'This tries to put numbers with a decimal part into an array of whole numbers. Start from np.asarray(x, dtype=float), or make a new array.'),
    (r"could not convert string to float: (.+)", lambda m, e: f'{m[1]} is text, and a number was needed.'),
    (r"division by zero|float division by zero", lambda m, e: 'This divides by zero.'),
    (r"maximum recursion depth", lambda m, e: 'This function keeps calling itself and never stops.'),
]

def a(name):
    return {'list': 'a list', 'int': 'a whole number', 'float': 'a number', 'str': 'text', 'NoneType': 'None', 'ndarray': 'an array', 'tuple': 'a tuple', 'dict': 'a dictionary', 'builtin_function_or_method': 'a function', 'function': 'a function', 'numpy': 'an array'}.get(name, f'a {name}')


# What Python says when it cannot read a line, and the same thing for somebody who is new to it.
UNREADABLE = {
    'expected an indented block': 'the lines inside a def, an if or a loop start four spaces further to the right, and there has to be at least one',
    'unexpected indent': 'it starts further to the right than the line above, and nothing was opened there',
    'unindent does not match': 'it starts between two levels, so line it up with one of the lines above',
    "expected ':'": 'a colon is missing at the end',
    "'return' outside function": 'it belongs inside the def above it, so start it four spaces further to the right',
    'unterminated string literal': 'a piece of text begins here with a quotation mark and never ends with one',
}

def explain(e, ns=None):
    """An error as a line number, a sentence in plain words, and what Python said."""
    raw = f'{type(e).__name__}: {e}'
    if isinstance(e, SyntaxError):
        said = str(e.msg)
        if isinstance(e, TabError): said = 'some lines are pushed in with tabs and some with spaces'
        said = next((plain for start, plain in UNREADABLE.items() if said.startswith(start)), said)
        text = f'Python could not read this line: {said}.'
        if said.startswith('invalid syntax'):
            hint = said.partition('. ')[2]
            text = f'Python could not read this line. {hint}' if hint else 'Python could not read this line: something is missing or out of place, here or on the line above.'
        return {'line': e.lineno, 'text': text, 'raw': raw, **in_file(e.filename)}
    line = file = None
    tb = e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename in (YOURS, *FILES): line, file = tb.tb_lineno, tb.tb_frame.f_code.co_filename
        tb = tb.tb_next
    said = str(e)
    text = None
    if isinstance(e, ModuleNotFoundError):
        text = f'{e.name} is not here. These exercises need NumPy and nothing else.'
    elif isinstance(e, UnboundLocalError):
        text = f'{e.name} is used before it has been given a value.'
    elif isinstance(e, NameError) and getattr(e, 'name', None):
        known = [k for k in [*local_names(e), *(ns or {}), *vars(builtins)] if not k.startswith('_')]
        text = f'Nothing here is called {e.name}.' + near(e.name, known)
    elif isinstance(e, KeyError):
        text = f'The dictionary has no entry for {say(e.args[0]) if e.args else "that"}.'
    elif isinstance(e, StopIteration):
        text = 'next(...) was asked for one more thing, and there was nothing left.'
    elif isinstance(e, (SystemExit, KeyboardInterrupt)):
        text = 'The code asked Python to stop. Take out exit() or quit().'
    elif isinstance(e, MemoryError):
        text = 'This asked for more memory than there is. Is something growing that should not?'
    else:
        for pattern, words in SAID:
            m = re.search(pattern, said)
            if m:
                text = words(m, e)
                break
    if text is None: text = f'Python stopped here. It says: {said or type(e).__name__}.'
    return {'line': line, 'text': text, 'raw': raw, **in_file(file)}


def in_file(name):
    """In a project, which file? With only one there is nothing to say."""
    return {'file': name} if name in FILES else {}


def local_names(e):
    tb, names = e.__traceback__, []
    while tb:
        if tb.tb_frame.f_code.co_filename == YOURS: names = list(tb.tb_frame.f_locals)
        tb = tb.tb_next
    return names


# ---------------------------------------------------------------- running things

class Heard(io.StringIO):
    """Keeps what was printed, up to a limit, so that printing in a loop cannot fill the memory."""
    room, full = 6000, False
    def write(self, s):
        if not self.full:
            left = self.room - self.tell()
            self.full = len(s) > left
            super().write(s[:left] + '\n(and more, not shown)' if self.full else s)
        return len(s)


def gather(given):
    """Functions from earlier exercises. Each may use the ones before it, as attention uses softmax."""
    have = {}
    for g in given:
        ns = {'__name__': 'given', **have}
        exec(compile(g['code'], 'given', 'exec'), ns)
        have.update({n: ns[n] for n in g['names']})
    return have


def load(code, given=()):
    if isinstance(code, dict): return {'__name__': 'gym', **gather(given), **project(code), 'FILES': dict(code)}
    FILES.clear()
    ns = {'__name__': 'gym', **gather(given)}
    exec(compile(code, YOURS, 'exec'), ns)
    return ns


def guard(f, name):
    def ran(*a, **k):
        out = f(*a, **k)
        if out is None: raise Wrong(f'{name} gave back nothing. Its last line should start with return.')
        return out
    ran.__name__ = name
    return ran


def one(test, ns, names):
    g = {**ns, **{n: guard(ns[n], n) if callable(ns[n]) and not isinstance(ns[n], type) else ns[n] for n in names}, **TOOLS}
    g['rng'] = np.random.default_rng(7)
    random.seed(7)
    np.random.seed(7)
    heard, out = Heard(), {'name': test['name'], 'ok': True}
    with contextlib.redirect_stdout(heard), warnings.catch_warnings(record=True) as warned:
        warnings.simplefilter('always')
        try:
            exec(compile(test['code'], 'test', 'exec'), g)
        except Wrong as e:
            out.update(ok=False, text=str(e))
        except BaseException as e:
            told = explain(e, ns)
            if told['line'] is None: told['text'] = f'The test could not use what you gave back. {told["text"]}'
            out.update(ok=False, **told)
    if heard.tell(): out['printed'] = heard.getvalue()
    if warned and not out['ok']: out['warned'] = str(warned[0].message)
    return out


def marks(results):
    return [(r['ok'], r.get('text'), r.get('line')) if not r['ok'] else True for r in results]


def cause(results, job):
    """Which known mistake fails in exactly the same way?"""
    mine = [(r['ok'], r.get('text')) for r in results]
    for w in job.get('wrong', ()):
        try:
            ns = load(w['code'], job.get('given', ()))
            if all((r['ok'], r.get('text')) == m for r, m in zip((one(t, ns, job['names']) for t in job['tests']), mine)): return w['says']
        except Exception:
            continue
    return None


# ---------------------------------------------------------------- what each line made

def brief(v):
    if isinstance(v, np.ndarray): return say(v) if v.size <= 4 and v.ndim <= 1 else str(v.shape)
    if isinstance(v, (bool, int, float, np.number, np.bool_)): return say(v)
    if isinstance(v, str): return say(v) if len(v) <= 24 else f'{len(v)} letters'
    if isinstance(v, (list, tuple, dict)): return say(v) if len(v) <= 4 and len(say(v)) <= 40 else f'{len(v)} items'
    return None


def given_a_value(code):
    """Which names does each line of the code set? For self.n it is 'self.n'."""
    def base(t):
        if isinstance(t, ast.Name): return [t.id]
        if isinstance(t, ast.Attribute) and isinstance(t.value, ast.Name): return [f'{t.value.id}.{t.attr}']
        if isinstance(t, (ast.Tuple, ast.List)): return [n for x in t.elts for n in base(x)]
        return base(t.value) if hasattr(t, 'value') else []
    names = {}
    for node in ast.walk(ast.parse(code)):
        for t in getattr(node, 'targets', None) or [getattr(node, 'target', None)]:
            if t is not None and hasattr(node, 'lineno'): names.setdefault(node.lineno, []).extend(base(t))
    return names


def watch(code, given, call):
    """Run one small example and note what every line of the reader's code made, the first time it ran.
    In a loop the first time round is the one that can be checked by hand."""
    ns, sets = load(code, given), given_a_value(code)
    made, last, seen, steps = {}, {}, {}, [0]
    def look(frame, name):
        first, _, rest = name.partition('.')
        v = frame.f_locals.get(first)
        return brief(getattr(v, rest, None) if rest else v)
    def note(frame, line):
        key = id(frame)
        now = {k: b for k, v in frame.f_locals.items() if not k.startswith('_') and (b := brief(v))}
        if key in last:
            changed = sets.get(last[key]) or [k for k in now if seen.get(key, {}).get(k) != now[k]]
            fresh = [f'{k} {b}' for k in dict.fromkeys(changed) if k[0] != '_' and (b := look(frame, k))]
            if fresh: made.setdefault(last[key], ', '.join(fresh[:3]))
        seen[key], last[key] = now, line
    def step(frame, event, arg):
        if frame.f_code.co_filename != YOURS or frame.f_code.co_name.startswith('<'): return None
        if event == 'call':
            seen[id(frame)] = {k: b for k, v in frame.f_locals.items() if (b := brief(v))}
            last.pop(id(frame), None)
            return step
        steps[0] += 1
        if steps[0] > 4000: raise TimeoutError
        note(frame, frame.f_lineno)
        if event == 'return' and arg is not None:
            text = brief(arg) if not isinstance(arg, tuple) else ' and '.join(filter(None, map(brief, arg[:4])))
            if text: made.setdefault(frame.f_lineno, f'gives back {text}')
        return step
    old = sys.gettrace()
    try:
        with contextlib.redirect_stdout(Heard()), warnings.catch_warnings():
            warnings.simplefilter('ignore')
            sys.settrace(step)
            exec(compile(call, 'example', 'exec'), {**ns, **TOOLS, 'rng': np.random.default_rng(7)})
    except BaseException:
        pass
    finally:
        sys.settrace(old)
    return made


# ---------------------------------------------------------------- pictures

def plain(v):
    """Anything a picture holds, as something JSON can carry."""
    if isinstance(v, dict): return {k: plain(x) for k, x in v.items()}
    if isinstance(v, (list, tuple)): return [plain(x) for x in v]
    if isinstance(v, np.ndarray): return plain(v.tolist())
    if isinstance(v, (np.bool_, bool)): return bool(v)
    if isinstance(v, (int, np.integer)): return int(v)
    if isinstance(v, (float, np.floating)): return float(f'{float(v):.4g}') if math.isfinite(v) else None
    return v


def draw(job, ns):
    """Every show(...) in the picture's code is one panel. Drawn side by side, they make the picture."""
    shown = []
    def show(what, **data): shown.append(plain({'kind': what, **data}))
    random.seed(7)
    np.random.seed(7)
    with contextlib.redirect_stdout(Heard()), warnings.catch_warnings():
        warnings.simplefilter('ignore')
        try:
            exec(compile(job['picture'], 'picture', 'exec'), {**ns, **TOOLS, 'show': show, 'rng': np.random.default_rng(7)})
        except BaseException as e:
            if job.get('strict'): raise
            return None
    return shown or None


# ---------------------------------------------------------------- one press of Run

def run(job):
    code, names = job['code'], job['names']
    out = {'printed': '', 'tests': [], 'error': None, 'cause': None, 'lines': {}, 'picture': None}
    heard = Heard()
    ns = None
    with contextlib.redirect_stdout(heard), warnings.catch_warnings():
        warnings.simplefilter('ignore')
        try:
            ns = load(code, job.get('given', ()))
        except BaseException as e:
            out['error'] = explain(e)
    out['printed'] = heard.getvalue()
    if out['error']: return out
    lost = [n for n in names if not callable(ns.get(n))]
    if lost:
        out['error'] = {'line': None, 'text': f'I could not find {" or ".join(lost)}. Keep the line that starts with def or class as it was.', 'raw': ''}
        return out
    out['tests'] = [one(t, ns, names) for t in job['tests']]
    if not all(t['ok'] for t in out['tests']): out['cause'] = cause(out['tests'], job)
    if job.get('watch'): out['lines'] = watch(code, job.get('given', ()), job['watch'])
    if job.get('picture'): out['picture'] = draw(job, ns)
    return out


# ---------------------------------------------------------------- other Python, such as a tracer

LOADED = {}

def call(work):
    """Load some Python once, in a space of its own, and call one function in it: name(given)."""
    ns = LOADED.get(work['source'])
    if ns is None:
        ns = LOADED[work['source']] = {'__name__': 'loaded'}
        exec(compile(work['source'], 'loaded', 'exec'), ns)
    return ns[work['name']](work.get('given'))


# ---------------------------------------------------------------- steps that remember each other

class Path:
    """Twelve steps that share one memory, like the cells of a notebook."""
    def __init__(self, given, send):
        self.send, self.ns = send, {'__name__': 'gpt', 'np': np, 'math': math, 'time': time}
        self.ns['show'] = lambda what, **data: send('picture', json.dumps(plain({'kind': what, **data})))
        self.ns.update(gather(given))
    def step(self, code):
        send = self.send
        class Tell(io.StringIO):
            said = 0
            def write(self, s):
                self.said += len(s)
                if self.said < 20000: send('print', s)
                return len(s)
        with contextlib.redirect_stdout(Tell()), warnings.catch_warnings():
            warnings.simplefilter('ignore')
            try:
                exec(compile(code, YOURS, 'exec'), self.ns)
            except BaseException as e:
                return explain(e, self.ns)
        return None
`;let n,l,d,f,i;const a=(e,t)=>self.postMessage({type:e,...t});async function u({base:e}){const t=self.fetch.bind(self);self.fetch=async(...r)=>{const o=await t(...r);return o.body&&c(o.clone().body.getReader()),o};const{loadPyodide:s}=await import(`${e}pyodide.mjs`);n=await s({indexURL:e,packages:["numpy"]}),self.fetch=t,n.runPython(m),l=n.runPython("lambda job: json.dumps(run(json.loads(job)))"),d=n.runPython("lambda work: json.dumps(call(json.loads(work)))"),f=n.runPython("lambda path, code: json.dumps(path.step(code))"),a("ready")}async function c(e){try{for(let t=await e.read();!t.done;t=await e.read())a("bytes",{bytes:t.value.length})}catch{}}const h={start:u,exercise:({job:e})=>JSON.parse(l(JSON.stringify(e))),call:({source:e,name:t,given:s})=>JSON.parse(d(JSON.stringify({source:e,name:t,given:s}))),open({given:e}){i?.destroy();const t=(s,r)=>a("said",{kind:s,text:r});i=n.runPython("lambda given, send: Path(json.loads(given), send)")(JSON.stringify(e),t)},step:({code:e})=>({error:JSON.parse(f(i,e))})};self.onmessage=async({data:e})=>{try{const t=await h[e.type](e);e.id&&a("done",{id:e.id,result:t})}catch(t){a("failed",{id:e.id,why:String(t?.message??t).split(`
`).slice(-3).join(`
`)})}}})();
