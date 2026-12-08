# Patch Test Generator

A static patch-test table generator for the Westchester and Midtown clinics.
See [USAGE_GUIDE.md](USAGE_GUIDE.md) for clinic selection, sessions, and exports.

Serve the directory locally, for example with `python -m http.server 8000`,
and open `http://localhost:8000`. Serving the directory is required for
handout PDF fetching. PNG and PDF handout features load libraries from a CDN.
