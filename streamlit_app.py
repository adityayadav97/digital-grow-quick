"""
Digital Grow Quick — Streamlit wrapper.

Serves the static marketing website (index.html / privacy.html) inside
Streamlit Community Cloud so it can be deployed with a free public URL.

The HTML/CSS/JS are inlined into a single document and rendered full-page.
"""
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

BASE = Path(__file__).parent

st.set_page_config(
    page_title="Digital Grow Quick | Digital Marketing Agency",
    page_icon="💜",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Strip default Streamlit chrome so the site fills the screen.
st.markdown(
    """
    <style>
      #MainMenu, header, footer {visibility: hidden;}
      .block-container {padding: 0 !important; max-width: 100% !important;}
      [data-testid="stAppViewContainer"] {padding: 0 !important;}
      [data-testid="stHeader"] {height: 0;}
      iframe {border: none !important;}
    </style>
    """,
    unsafe_allow_html=True,
)


def load_page(filename: str) -> str:
    """Read an HTML file and inline its linked CSS and JS so it is self-contained."""
    html = (BASE / filename).read_text(encoding="utf-8")
    css = (BASE / "css" / "styles.css").read_text(encoding="utf-8")
    js = (BASE / "js" / "main.js").read_text(encoding="utf-8")

    html = html.replace(
        '<link rel="stylesheet" href="css/styles.css" />',
        f"<style>{css}</style>",
    )
    html = html.replace(
        '<script src="js/main.js"></script>',
        f"<script>{js}</script>",
    )
    # Keep cross-page links working inside the single-page Streamlit app.
    html = html.replace('href="privacy.html"', 'href="?page=privacy"')
    html = html.replace('href="index.html"', 'href="?page=home"')
    html = html.replace('href="index.html#', 'href="#')
    return html


page = st.query_params.get("page", "home")
filename = "privacy.html" if page == "privacy" else "index.html"

components.html(load_page(filename), height=1000, scrolling=True)
