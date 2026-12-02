"""Build the paper catalog and summaries from reviewed catalog_seed.json entries.

Add a complete reviewed row to catalog_seed.json for each PDF placed in new_papers,
then run this script. Existing numeric IDs remain stable.
"""

import hashlib
import json
import logging
import re
from pathlib import Path

from pypdf import PdfReader

logging.getLogger("pypdf").setLevel(logging.ERROR)
ROOT = Path(__file__).resolve().parent
PAPERS = ROOT / "papers"
NEW = ROOT / "new_papers"
SUMMARIES = ROOT / "summaries"
SEED = ROOT / "catalog_seed.json"
DETAILS = ROOT / "summary_details.json"
FIELDS = ("original_name", "title", "authors", "year", "source", "main_topic", "keyword", "argomento", "metodologia", "risultati", "criticita")
TOPICS = {"prompt sensitivity", "training", "internal states", "other"}


def extract_abstract(reader, title):
    first = " ".join((reader.pages[0].extract_text() or "").split())
    match = re.search(r"\bAbstract\b[.:]?\s*", first, re.I)
    if match:
        body = first[match.end():]
        end = re.search(r"\s(?:1\s*[.]?\s*I\s*N\s*T\s*R\s*O\s*D\s*U\s*C\s*T\s*I\s*O\s*N|1\s*[.]?\s*Introduction|Keywords?\s*:|Contents\s+Problem Setup)", body, re.I)
        if end:
            body = body[:end.start()]
        if title.startswith("Automatic early stopping"):
            body = body.split("q 1998 Elsevier", 1)[0]
        if title.startswith("Weird Generalization"):
            body = body.split("Finetuning data Evaluation", 1)[0]
        if title.startswith("Scaling Monosemanticity"):
            body = body.split("Eight months ago", 1)[0]
        return body[:3500].strip(), "pdf"
    # Some Nature papers and PDF exports do not label their opening synopsis.
    openings = {
        "Training large language models on narrow tasks can lead to broad misalignment": "The widespread adoption",
        "Language models transmit behavioural traits through hidden signals in data": "Large language models (LLMs) are increasingly used",
        "Proving and Improving the Platonic Representation Hypothesis with JEPAs": "Whether models trained",
        "Towards Monosemanticity: Decomposing Language Models With Dictionary Learning": "Using a sparse autoencoder",
    }
    anchor = openings.get(title)
    if anchor and anchor in first:
        body = first[first.index(anchor):]
        if title.startswith("Towards Monosemanticity"):
            body = body.split("Browse A/1 Features", 1)[0]
        else:
            body = re.split(r"\s(?:Large language models \(LLMs\) are increasingly deployed|Distillation means training|1\s*[.]?\s*Introduction)\b", body, maxsplit=1)[0]
        if title.startswith("Proving and Improving"):
            body = body.split("Good views make two JEPAs agree", 1)[0]
        return body[:3500].strip(), "pdf_opening"
    return None, "not_present"


def main():
    rows = json.loads(SEED.read_text(encoding="utf-8"))
    details = json.loads(DETAILS.read_text(encoding="utf-8"))
    SUMMARIES.mkdir(exist_ok=True)
    records = []
    hashes = {}
    for number, values in enumerate(rows, 1):
        if len(values) != len(FIELDS):
            raise ValueError(f"Row {number} has {len(values)} fields; expected {len(FIELDS)}")
        item = dict(zip(FIELDS, values))
        if item["main_topic"] not in TOPICS or not re.fullmatch(r"[a-z]+", item["keyword"]):
            raise ValueError(f"Invalid topic or one-word keyword in row {number}")
        paper_id = f"{number:03d}"
        destination = PAPERS / f"{paper_id}.pdf"
        if not destination.exists():
            source = next((p for p in (PAPERS / item["original_name"], NEW / item["original_name"]) if p.exists()), None)
            if source is None:
                raise FileNotFoundError(f"Missing PDF for {paper_id}: {item['original_name']}")
            source.rename(destination)
        digest = hashlib.sha256(destination.read_bytes()).hexdigest()
        reader = PdfReader(destination)
        abstract, abstract_source = extract_abstract(reader, item["title"])
        summary = SUMMARIES / f"{paper_id}.md"
        additions = details.get(paper_id)
        if not additions or len(additions) != 4:
            raise ValueError(f"Missing four detailed summary sections for {paper_id}")
        sections = []
        for (label, key), addition in zip((
            ("Argomento", "argomento"), ("Metodologia", "metodologia"),
            ("Risultati", "risultati"), ("Criticità", "criticita")), additions):
            lines = [item[key]] + [line.strip() for line in addition.split("|")]
            if not 4 <= len(lines) <= 6 or any(not line for line in lines):
                raise ValueError(f"{paper_id} {label}: expected 4–6 nonempty lines")
            sections.append(f"## {label}\n\n" + "  \n".join(lines))
        summary.write_text(
            f"# {paper_id} — {item['title']}\n\n" + "\n\n".join(sections) + "\n",
            encoding="utf-8",
        )
        records.append({
            "id": paper_id, "title": item["title"], "authors": item["authors"],
            "year": item["year"], "source": item["source"], "abstract": abstract,
            "abstract_source": abstract_source, "main_topic": item["main_topic"],
            "keyword": item["keyword"], "pages": len(reader.pages),
            "original_filename": item["original_name"], "filename": destination.name,
            "pdf_url": f"papers/{paper_id}.pdf", "summary_url": f"summaries/{paper_id}.md",
            "sha256": digest, "duplicate_of": hashes.get(digest),
        })
        hashes.setdefault(digest, paper_id)
    (ROOT / "papers.json").write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Cataloged {len(records)} PDFs; {sum(bool(r['duplicate_of']) for r in records)} exact duplicates")


if __name__ == "__main__":
    main()
