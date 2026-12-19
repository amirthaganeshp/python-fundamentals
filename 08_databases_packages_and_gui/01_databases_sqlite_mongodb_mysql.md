# 08.1 · Python Databases: SQLite (`sqlite3`), MongoDB & MySQL

```mermaid
flowchart LR
  PY["Python Application"] --> SQLT["sqlite3 (Built-in File SQL)\nZero server; great for local apps & tests"]
  PY --> MY["MySQL (mysql-connector / SQLAlchemy)\nMulti-user transactional Relational SQL"]
  PY --> MG["MongoDB (pymongo)\nFlexible JSON-like Document NoSQL"]
```

---

## 1. Built-In Relational DB: `sqlite3` (DB-API 2.0 Pattern)
Every Python SQL driver follows the same **5-step lifecycle**: `connect()` → `cursor()` → `execute(parameterized_sql, params)` → `commit()` → `close()`.

```python
import sqlite3

with sqlite3.connect(":memory:") as conn:
    cur = conn.cursor()
    cur.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)")
    # ALWAYS pass parameters as tuples (?) — NEVER f-strings (prevents SQL injection!)
    cur.execute("INSERT INTO users (name, role) VALUES (?, ?)", ("Ada", "Engineer"))
    rows = cur.execute("SELECT id, name, role FROM users WHERE role = ?", ("Engineer",)).fetchall()
```

---

## 2. MySQL (`mysql-connector-python`)
Uses **`%s` placeholders** instead of `?` and supports connection pooling for concurrent web APIs:

```python
# pip install mysql-connector-python
import mysql.connector

conn = mysql.connector.connect(host="localhost", user="app", password="...", database="analytics")
cur = conn.cursor(dictionary=True)
cur.execute("SELECT id, email FROM customers WHERE country = %s", ("US",))
records = cur.fetchall()
conn.close()
```

---

## 3. MongoDB (`pymongo` Document NoSQL)
Stores flexible **BSON/JSON documents** inside **Collections** instead of rigid tables/schemas:

```python
# pip install pymongo
from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
users = client["app_db"]["users"]

users.insert_one({"name": "Ada", "skills": ["Python", "SQL"], "active": True})
active_devs = list(users.find({"active": True}, {"_id": 0, "name": 1}))
users.update_one({"name": "Ada"}, {"$push": {"skills": "Docker"}})
```
