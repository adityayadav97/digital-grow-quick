# Digital Grow Quick — Marketing Agency Website

A professional, animated digital marketing agency website for **Digital Grow Quick**.
Design language inspired by purplesketch.in (deep purple + yellow highlighter accents);
content from Digital Grow Quick.

## Live

- **GitHub Pages (static):** enabled from the `main` branch root.
- **Streamlit Community Cloud:** deploy `streamlit_app.py` at https://share.streamlit.io

## Structure

```
.
├── index.html          # Home page (all sections)
├── privacy.html        # Privacy Policy
├── css/styles.css      # Design system + animations
├── js/main.js          # Interactions (reveal, counters, FAQ, slider, forms)
├── streamlit_app.py    # Streamlit wrapper for Streamlit Cloud hosting
└── requirements.txt    # Streamlit dependency
```

## Run locally

Static site:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Streamlit:

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## Contact

DigitalGrow Quick Marketing · +91 98018 71724 · digitalgrowquick@gmail.com · India, New Delhi 110001
