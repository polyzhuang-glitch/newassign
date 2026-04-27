# Job Assignment Program

This app assigns daily jobs to workers using the job history already built into the project.

## Run

```bash
./run.sh
```

## What It Does

- Select or bulk import workers for today
- Mark absent workers with statuses
- Select or bulk import today's jobs and quantities
- Import yesterday's assignments to improve rotation
- Auto-assign jobs based on worker history and job difficulty
- Export finished assignments as CSV or copy them as TSV for Excel

## Paste Formats

Workers:

```text
ALI, A
NOVOGREBELSKY	MATEREAL/UTILITY
ROMANOV,A
```

Jobs:

```text
18-62-8360	D-4 DRYER	2
18-62-9002	BRAKE VALVE	3
```

Yesterday:

```text
ALI, A	18-62-8360
ROMANOV,A	18-62-9002
```

You can paste rows directly from Excel as long as the worker name is in the first column.
