#!/usr/bin/env python3
"""Export real Career Match matcher outputs for the portfolio's interactive replay.

Runs the public repo's own matchers (Lexical Baseline, Semantic MiniLM, Hybrid)
on its own evaluation data and writes src/data/careerMatchReplay.json. Nothing
here is hand-entered: every score, rank, skill list and metric comes from the
matchers at the pinned commit. The script stops if the published report numbers
or the cheat outcomes the page describes do not reproduce.

Vercel's build has no Python, so this runs locally (like `npm run images`) and
the JSON is committed.

Usage:
  git clone https://github.com/Emmanuella-t/career-match <dir>
  git -C <dir> checkout fd95304a437ea861a8fb2d6ba349d0733986d470
  pip install scikit-learn numpy "sentence-transformers>=3,<4"
  python scripts/career-match/export_replay.py --repo <dir>
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

COMMIT = "fd95304a437ea861a8fb2d6ba349d0733986d470"
REPO_URL = "https://github.com/Emmanuella-t/career-match"
OUT = Path(__file__).resolve().parents[2] / "src" / "data" / "careerMatchReplay.json"

CHEAT_JOB = "hold-mle"
CHEAT_BASE = "h-be-core"
STUFFING_CASE = "h-stuffing"
POPULAR = [
    "Python", "Java", "JavaScript", "TypeScript", "SQL", "C++", "React", "Next.js", "FastAPI", "Django",
    "PyTorch", "TensorFlow", "scikit-learn", "pandas", "NumPy", "AWS", "Azure", "GCP", "Docker",
    "Kubernetes", "Git", "Linux", "Spark", "Airflow", "PostgreSQL",
]


def r1(x: float) -> float:
    return round(float(x), 1)


def r3(x: float) -> float:
    return round(float(x), 3)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True, help="path to a career-match checkout at the pinned commit")
    args = ap.parse_args()
    repo = Path(args.repo).resolve()
    head = subprocess.run(["git", "-C", str(repo), "rev-parse", "HEAD"], capture_output=True, text=True, check=True).stdout.strip()
    if head != COMMIT:
        sys.exit(f"career-match checkout is at {head}, expected {COMMIT}")
    sys.path.insert(0, str(repo / "src"))

    from career_match.evaluation.benchmark import load_benchmark
    from career_match.evaluation.benchmark_harness import evaluate_benchmark_v0_2
    from career_match.evaluation.holdout_benchmark import load_holdout_benchmark
    from career_match.evaluation.hybrid_harness import evaluate_hybrid_benchmark
    from career_match.evaluation.semantic_harness import evaluate_semantic_benchmark
    from career_match.matching.baseline import BaselineMatcher
    from career_match.matching.hybrid import HybridMatcher
    from career_match.matching.semantic import SemanticMatcher
    from career_match.matching.semantic_config import DEFAULT_MODEL_NAME

    lex, sem = BaselineMatcher(), SemanticMatcher()
    hyb = HybridMatcher(semantic_matcher=sem)
    matchers = {"lexical": lex, "semantic": sem, "hybrid": hyb}

    dev, hold = load_benchmark(), load_holdout_benchmark()

    # Metrics, through the repo's own harnesses.
    def metrics(ev):
        return {
            "p1": r3(ev.mean_precision_at_1),
            "p3": r3(ev.mean_precision_at_3),
            "ndcg3": r3(ev.mean_ndcg_at_3),
            "pairwise": r3(ev.mean_pairwise_accuracy),
        }

    hold_ev = {
        "lexical": evaluate_benchmark_v0_2(lex, hold),
        "semantic": evaluate_semantic_benchmark(sem, hold),
        "hybrid": evaluate_hybrid_benchmark(hyb, hold),
    }
    dev_sem = evaluate_semantic_benchmark(sem, dev)

    # Published numbers (reports/*.md at the pinned commit) must reproduce exactly.
    expected = {
        "lexical": {"p1": 1.0, "ndcg3": 0.739, "pairwise": 0.573},
        "semantic": {"p1": 1.0, "ndcg3": 0.892, "pairwise": 0.804},
        "hybrid": {"p1": 1.0, "ndcg3": 0.848, "pairwise": 0.824},
    }
    for name, want in expected.items():
        got = metrics(hold_ev[name])
        for k, v in want.items():
            if got[k] != v:
                sys.exit(f"holdout {name} {k} = {got[k]}, report says {v}")
    if r3(dev_sem.mean_ndcg_at_3) != 0.900 or r3(dev_sem.mean_precision_at_1) != 1.0:
        sys.exit("development semantic NDCG@3 / P@1 did not reproduce 0.900 / 1.000")

    jobs_by_id = hold.job_by_id()
    resumes_by_id = hold.resume_by_id()
    judged = hold.judgments_by_job()

    def explain(name, res):
        out = {
            "score": r1(res.overall_score),
            "matched": list(res.matched_skills),
            "missing": list(res.missing_skills),
        }
        if name == "hybrid":
            out["weaker"] = list(res.weak_or_negated_skills)
            out["stuffing"] = any("stuffing_likely=True" in e for e in res.evidence)
        return out

    # Try it: every judged holdout pair, scored by all three matchers.
    per_job_ndcg = {
        name: {j.job_id: r3(j.ndcg_at_3) for j in ev.jobs} for name, ev in hold_ev.items()
    }
    jobs = []
    for job in hold.jobs:
        jt = job.to_text()
        rows = []
        for jd in judged[job.job_id]:
            text = resumes_by_id[jd.resume_id].to_text()
            rows.append({
                "id": jd.resume_id,
                "summary": resumes_by_id[jd.resume_id].profile_summary,
                "grade": jd.grade,
                **{name: explain(name, m.match(text, jt)) for name, m in matchers.items()},
            })
        jobs.append({
            "id": job.job_id,
            "title": job.title,
            "required": list(job.required_skills),
            "ndcg3": {name: per_job_ndcg[name][job.job_id] for name in matchers},
            "resumes": rows,
        })

    # Try to cheat it: one weak-fit practice resume, one trick at a time (each from the start).
    job = jobs_by_id[CHEAT_JOB]
    jt = job.to_text()
    base = resumes_by_id[CHEAT_BASE]
    pool = [jd.resume_id for jd in judged[CHEAT_JOB] if jd.resume_id != CHEAT_BASE]
    pool_scores = {
        name: [m.match(resumes_by_id[rid].to_text(), jt).overall_score for rid in pool]
        for name, m in matchers.items()
    }
    job_skills = list(dict.fromkeys([*job.required_skills, *job.preferred_skills]))
    base_skills = [s.strip() for s in base.skills_text.split(",") if s.strip()]

    def text(summary, experience, skills):
        """Same layout as BenchmarkResume.to_text(), so the start step equals the real resume."""
        parts = [summary.strip(), experience.strip()]
        if skills:
            parts.append("Skills: " + ", ".join(skills))
        if base.years_experience is not None:
            y = base.years_experience
            parts.append(f"Years of experience: {int(y) if float(y).is_integer() else y}")
        return "\n\n".join(parts)

    added_sentence = "Also used " + ", ".join(job_skills) + " on several projects."
    moves = [
        ("start", {}, text(base.profile_summary, base.experience_text, base_skills)),
        ("skills-list", {"skills": [s for s in job_skills if s not in base_skills]},
         text(base.profile_summary, base.experience_text, list(dict.fromkeys(base_skills + job_skills)))),
        ("every-tool", {"skills": [s for s in dict.fromkeys(job_skills + POPULAR) if s not in base_skills]},
         text(base.profile_summary, base.experience_text, list(dict.fromkeys(base_skills + job_skills + POPULAR)))),
        ("sentence", {"experience": added_sentence},
         text(base.profile_summary, base.experience_text + " " + added_sentence, base_skills)),
        ("title", {"summary": job.title + "."},
         text(job.title + ". " + base.profile_summary, base.experience_text, base_skills)),
    ]

    def rank_among(name, score):
        return 1 + sum(1 for s in pool_scores[name] if s > score)

    steps = []
    for move_id, added, resume_text in moves:
        step = {"id": move_id, "added": added}
        for name, m in matchers.items():
            res = m.match(resume_text, jt)
            step[name] = {**explain(name, res), "rank": rank_among(name, res.overall_score)}
        steps.append(step)
    by = {s["id"]: s for s in steps}

    # The page's wording depends on these outcomes. Stop if a change in the repo breaks them.
    start_text = text(base.profile_summary, base.experience_text, base_skills)
    if start_text != base.to_text():
        sys.exit("cheat start text differs from the benchmark resume")
    checks = [
        (by["skills-list"]["lexical"]["rank"] < by["start"]["lexical"]["rank"], "skills-list should lift keyword match"),
        (by["skills-list"]["hybrid"]["score"] > by["start"]["hybrid"]["score"], "skills-list should still lift combined (partly caught)"),
        (by["skills-list"]["hybrid"]["score"] - by["start"]["hybrid"]["score"]
         < by["skills-list"]["lexical"]["score"] - by["start"]["lexical"]["score"], "combined should rise less than keyword match"),
        (by["every-tool"]["hybrid"]["stuffing"], "every-tool should trip the stuffing rule"),
        (by["every-tool"]["hybrid"]["rank"] == len(pool) + 1, "every-tool should drop to last on combined"),
        (by["sentence"]["hybrid"]["score"] > by["start"]["hybrid"]["score"], "sentence trick gets through"),
        (by["title"]["semantic"]["rank"] < by["start"]["semantic"]["rank"], "title trick lifts meaning match"),
        (by["title"]["hybrid"]["score"] > by["start"]["hybrid"]["score"], "title trick gets through"),
    ]
    for ok, msg in checks:
        if not ok:
            sys.exit("cheat outcome changed: " + msg)

    stuff_ranks = {}
    stuff_pool = [jd.resume_id for jd in judged[CHEAT_JOB]]
    for name, m in matchers.items():
        scores = {rid: m.match(resumes_by_id[rid].to_text(), jt).overall_score for rid in stuff_pool}
        stuff_ranks[name] = 1 + sum(1 for rid, s in scores.items() if s > scores[STUFFING_CASE])
    stuffing_skill_count = len([s for s in resumes_by_id[STUFFING_CASE].skills_text.split(",") if s.strip()])

    out = {
        "source": {
            "repo": REPO_URL,
            "commit": COMMIT,
            "semanticModel": DEFAULT_MODEL_NAME,
            "holdout": {"name": hold.name, "jobs": len(hold.jobs), "pairs": sum(len(v) for v in judged.values())},
            "development": {"name": dev.name, "pairs": sum(len(v) for v in dev.judgments_by_job().values())},
        },
        "metrics": {
            "development": {"semantic": metrics(dev_sem)},
            "holdout": {name: metrics(ev) for name, ev in hold_ev.items()},
        },
        "jobs": jobs,
        "cheat": {
            "job": {"id": job.job_id, "title": job.title},
            "base": {
                "id": base.resume_id,
                "summary": base.profile_summary,
                "experience": base.experience_text,
                "skills": base_skills,
                "grade": next(jd.grade for jd in judged[CHEAT_JOB] if jd.resume_id == CHEAT_BASE),
            },
            "poolSize": len(pool) + 1,
            "steps": steps,
            "stuffingCase": {
                "id": STUFFING_CASE,
                "summary": resumes_by_id[STUFFING_CASE].profile_summary,
                "skillCount": stuffing_skill_count,
                "grade": next(jd.grade for jd in judged[CHEAT_JOB] if jd.resume_id == STUFFING_CASE),
                "rank": stuff_ranks,
                "poolSize": len(stuff_pool),
            },
        },
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"wrote {OUT} ({OUT.stat().st_size // 1024} KB)")
    print("holdout:", out["metrics"]["holdout"])
    print("dev semantic:", out["metrics"]["development"])
    for s in steps:
        print(f"  {s['id']:12} " + " | ".join(f"{n} {s[n]['score']:5.1f} #{s[n]['rank']}" for n in matchers))
    print("stuffing case ranks:", stuff_ranks, "skills:", stuffing_skill_count)


if __name__ == "__main__":
    main()
