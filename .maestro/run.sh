#!/bin/sh
# Runs the Maestro flows of the end-to-end tests (B27) on the running emulator.
# Requires: debug app installed, Metro started, and the API started with
# `npm run e2e:server` in coach-backend (port 3000).
# Usage: .maestro/run.sh [flow.yaml ...]   (all flows by default)
set -e
cd "$(dirname "$0")/.."
FIXTURES=../coach-backend/.e2e/fixtures.json
[ -f "$FIXTURES" ] || { echo "Start the API with: (cd ../coach-backend && npm run e2e:server)"; exit 1; }
read_fixture() { node -e "const f=require('$FIXTURES'); console.log($1)"; }
export MAESTRO_CLI_NO_ANALYTICS=1 MAESTRO_CLI_ANALYSIS_NOTIFICATION_DISABLED=true
FLOWS="${*:-.maestro/flows}"
maestro test \
  -e COACH_EMAIL="$(read_fixture f.coachEmail)" \
  -e OTP="$(read_fixture 'f.otp.slice(0, 6)')" \
  -e SCHOOL_NAME="$(read_fixture f.schoolName)" \
  -e ADMIN_EMAIL="$(read_fixture f.adminEmail)" \
  -e ADMIN_CODE="$(read_fixture f.otp)" \
  -e SCHOOL_LINK="coachdigital://e2e/school?data=$(read_fixture 'encodeURIComponent(f.qr)')" \
  --test-output-dir .maestro/out \
  $FLOWS
