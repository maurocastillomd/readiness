// What /verify runs in this repo. The runner is verify.mjs.
// No keys are passed on, so nothing is posted to Slack and no AI call is made.
const quiet = 'env -u ANTHROPIC_API_KEY -u SLACK_WEBHOOK_URL .venv/bin/python';
export default {
  setup: [{ missing: '.venv', run: "python3 -m venv .venv && .venv/bin/pip install -q -e '.[dev]'" }],
  checks: [
    { name: 'tests', run: `${quiet} -m pytest -q` },
    { name: 'morning brief prints', run: `${quiet} scripts/run_brief.py` },
    { name: 'weekly report builds', run: `${quiet} scripts/run_report.py --out {out}/report` },
  ],
  app: {
    // The weekly report is this repo's only screen, so that is what opens at phone width.
    run: `${quiet} scripts/run_report.py --out {out}/report && mv {out}/report/*.html {out}/report/index.html && python3 -m http.server {port} --bind 127.0.0.1 --directory {out}/report`,
    pages: ['/'],
    tapPages: 1,
    ignore: [/favicon/],
  },
};
