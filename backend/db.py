import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")


def get_connection():
    if not DATABASE_URL or DATABASE_URL == "your_neon_db_url_here":
        return None
    return psycopg2.connect(DATABASE_URL, cursor_factory=RealDictCursor)


def init_db():
    """Create the chat_messages table if it does not exist."""
    conn = get_connection()
    if not conn:
        print("DATABASE_URL not set — running without Neon DB persistence.")
        return
    try:
        with conn.cursor() as cur:
            cur.execute("""
                CREATE TABLE IF NOT EXISTS chat_messages (
                    id SERIAL PRIMARY KEY,
                    role VARCHAR(20) NOT NULL,
                    content TEXT NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            """)
        conn.commit()
        print("Neon DB connected and chat_messages table ready!")
    finally:
        conn.close()


def save_message(role: str, content: str):
    """Save a single user or assistant message to Neon DB."""
    conn = get_connection()
    if not conn:
        return
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO chat_messages (role, content) VALUES (%s, %s);",
                (role, content),
            )
        conn.commit()
    finally:
        conn.close()


def get_history(limit: int = 50):
    """Fetch recent chat history ordered oldest to newest."""
    conn = get_connection()
    if not conn:
        return []
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT id, role, content, created_at
                FROM chat_messages
                ORDER BY created_at DESC
                LIMIT %s;
                """,
                (limit,),
            )
            rows = cur.fetchall()
        return list(reversed(rows))
    finally:
        conn.close()


def clear_history():
    """Delete all saved chat messages."""
    conn = get_connection()
    if not conn:
        return
    try:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM chat_messages;")
        conn.commit()
    finally:
        conn.close()