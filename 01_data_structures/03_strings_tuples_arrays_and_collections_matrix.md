# 01.3 · Python Data Structures: Strings, Lists, Tuples, Dicts, Sets & Arrays

Choosing the right structure gives you cleaner code and **100× faster lookups**!

| Data Structure | Ordered? | Mutable? | Duplicates? | Best Operations & Methods |
|---|---|---|---|---|
| **String (`str`)** | Yes | **No** | Yes | Slicing `s[::-1]`, `.strip()`, `.split(",")`, `",".join(parts)`, f-strings |
| **List (`list`)** | Yes | **Yes** | Yes | `.append(x)` (`O(1)`), `.extend()`, `.pop()`, slicing, `[x*2 for x in nums]` |
| **Tuple (`tuple`)** | Yes | **No** | Yes | Fixed records `(lat, lon)`, `a, b = pair` unpacking, valid `dict` keys |
| **Dictionary (`dict`)** | Yes (3.7+) | **Yes** | Keys: **No** | `O(1)` lookup `d.get("k", 0)`, `.items()`, `.setdefault()`, `{k: v for ...}` |
| **Set (`set` / `frozenset`)** | No | `set`: **Yes**<br>`frozenset`: No | **No** | `O(1)` membership `x in s`, union `a \| b`, intersection `a & b`, diff `a - b` |
| **Array (`array.array` / NumPy)** | Yes | **Yes** | Yes | Single homogeneous C-type (`array('i', [1,2,3])`), dense numeric memory |

### Lists vs `array.array` vs `numpy.ndarray`
```python
from array import array

py_list = [1, "mixed", True]          # Flexible pointers to arbitrary Python objects
c_array = array("d", [1.5, 2.5, 3.5]) # Compact homogeneous C floats (~3x smaller RAM)
# For matrix math / ML vectorization, use numpy.ndarray (C-contiguous + SIMD ops)
```
