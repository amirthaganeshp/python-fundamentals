# 4.1 · Databases: Python `sqlite3`, MySQL & MongoDB

When your app outgrows plain `.txt` files, use a **Database** so thousands of users can search, filter, and save safely at once:

```mermaid
flowchart LR
  APP["Your Python App"] --> SQL["SQL Databases (Strict Tables: Rows & Columns)\n• sqlite3 (Built-in single file!)\n• MySQL (Shared multi-user server)"]
  APP --> NOSQL["NoSQL Database (JSON Folder Cabinet)\n• MongoDB (Flexible documents inside Collections)"]
```

---

## 1. Built-In SQL: `sqlite3` (Zero Setup!)
Think of **SQLite** as a neat Excel spreadsheet inside a single file (`app.db`) built right into Python!
```python
import sqlite3

with sqlite3.connect(":memory:") as conn:
    conn.execute("CREATE TABLE scores (player TEXT, points INT)")
    # Always pass values as (?, ?) — never glue strings together (stops SQL injection!)
    conn.execute("INSERT INTO scores VALUES (?, ?)", ("Maya", 120))
    rows = conn.execute("SELECT player, points FROM scores").fetchall()
```

---

## 2. Production SQL Server: MySQL (`mysql-connector-python`)
Same SQL table idea as SQLite, built for large websites & teams (uses **`%s`** placeholders):
```python
# pip install mysql-connector-python
import mysql.connector

conn = mysql.connector.connect(host="localhost", user="app", password="...", database="shop")
cur = conn.cursor(dictionary=True)
cur.execute("SELECT name, price FROM items WHERE price < %s", (50,))
```

---

## 3. Flexible JSON Documents: MongoDB (`pymongo`)
Instead of rigid spreadsheet columns, **MongoDB** drops flexible **Python dictionaries / JSON objects** directly into **Collections**:
```python
# pip install pymongo
from pymongo import MongoClient

players = MongoClient("mongodb://localhost:27017")["game"]["players"]
players.insert_one({"name": "Maya", "badges": ["speed", "star"], "level": 4})
top = list(players.find({"level": {"$gte": 3}}, {"_id": 0, "name": 1}))
```
