"""Load the bundled destination guide into the offline demo before serving."""

from pathlib import Path

from fastapi import HTTPException

from app.core.config import settings


def main():
    if not settings.LOCAL_DEMO:
        raise SystemExit("Run with LUMINA_MODE=demo to seed the offline knowledge base.")

    from app.api.upload import index_upload

    guide = Path(__file__).resolve().parents[1] / "demo_docs" / "destination-guide.csv"
    try:
        result = index_upload(guide.name, guide.read_bytes(), public=True)
    except HTTPException as error:
        if error.status_code != 409:
            raise
        print(f"{guide.name} already exists.")
    else:
        print(f"Indexed {result.chunks} public excerpts from {guide.name}.")


if __name__ == "__main__":
    main()
